import 'server-only';
import { exec as runtimeExec } from '@swytchcode/runtime';
import {
  SwytchcodeExecutionOptions,
  SwytchcodeResult,
  SwytchcodeErrorResult,
} from './types';

// Mock registry for deterministic demo / fallback data
type MockHandler<T = unknown> = (input: Record<string, unknown>) => T | Promise<T>;
const mockHandlers = new Map<string, MockHandler<unknown>>();

/**
 * Register a mock data handler for a canonical Swytchcode tool ID.
 * Useful for deterministic hackathon demo paths or fallback states.
 */
export function registerMockHandler<T = unknown>(
  toolId: string,
  handler: MockHandler<T>
): void {
  mockHandlers.set(toolId, handler as MockHandler<unknown>);
}

/**
 * Server-side wrapper for executing Swytchcode tools.
 * 
 * Flow:
 * Next.js UI -> Server Logic -> executeSwytchcodeTool() -> Swytchcode CLI / Runtime -> External API
 * 
 * @param toolId Canonical Swytchcode tool ID (e.g. "stripe.create_payment")
 * @param input Structured input arguments for the tool
 * @param options Execution configuration (timeout, mock mode, dryRun)
 */
export async function executeSwytchcodeTool<T = unknown>(
  toolId: string,
  input: Record<string, unknown> = {},
  options: SwytchcodeExecutionOptions = {}
): Promise<SwytchcodeResult<T>> {
  const startTime = Date.now();
  const timeoutMs = options.timeoutMs ?? 15000;
  const isGlobalMock = process.env.SWYTCHCODE_MOCK_MODE === 'true';
  const shouldMock = options.mock ?? isGlobalMock;

  // 1. Check for mock execution path
  if (shouldMock) {
    const handler = mockHandlers.get(toolId);
    if (handler) {
      try {
        const mockData = (await handler(input)) as T;
        return {
          success: true,
          toolId,
          data: mockData,
          executionTimeMs: Date.now() - startTime,
          isMocked: true,
        };
      } catch (mockErr) {
        return {
          success: false,
          toolId,
          error: mockErr instanceof Error ? mockErr.message : String(mockErr),
          category: 'internal',
          retryable: false,
        };
      }
    }
  }

  // 2. Timeout promise setup
  let timeoutTimer: NodeJS.Timeout | null = null;
  const timeoutPromise = new Promise<SwytchcodeErrorResult>((resolve) => {
    timeoutTimer = setTimeout(() => {
      resolve({
        success: false,
        toolId,
        error: `Swytchcode tool execution timed out after ${timeoutMs}ms`,
        category: 'timeout',
        retryable: true,
      });
    }, timeoutMs);
  });

  // 3. Execution promise setup
  const executionPromise = (async (): Promise<SwytchcodeResult<T>> => {
    try {
      // Execute via official Swytchcode runtime
      const rawResult = await runtimeExec(toolId, input, {
        dryRun: options.dryRun,
        debug: options.verbose,
        env: options.env,
        timeoutMs,
      });

      const executionTimeMs = Date.now() - startTime;

      return {
        success: true,
        toolId,
        data: rawResult as T,
        executionTimeMs,
        isMocked: false,
      };
    } catch (err: unknown) {
      // Parse structured Swytchcode runtime error if available
      let errorMsg = 'Unknown Swytchcode execution error';
      let category: SwytchcodeErrorResult['category'] = 'unknown';
      let retryable = false;

      if (err instanceof Error) {
        errorMsg = err.message;
        
        // Attempt to parse JSON error emitted on stderr by Swytchcode CLI
        try {
          const parsed = JSON.parse(err.message);
          if (parsed && typeof parsed === 'object') {
            if (parsed.error) errorMsg = String(parsed.error);
            if (parsed.category) category = parsed.category;
            if (typeof parsed.retryable === 'boolean') retryable = parsed.retryable;
          }
        } catch {
          // Message was plain string, check for common substrings
          const lower = errorMsg.toLowerCase();
          if (lower.includes('auth') || lower.includes('unauthorized')) category = 'auth';
          else if (lower.includes('network') || lower.includes('fetch')) category = 'network';
          else if (lower.includes('timeout')) category = 'timeout';
        }
      } else if (typeof err === 'string') {
        errorMsg = err;
      }

      return {
        success: false,
        toolId,
        error: errorMsg,
        category,
        retryable,
        rawError: err,
      };
    }
  })();

  // 4. Race execution against timeout
  try {
    const result = await Promise.race([executionPromise, timeoutPromise]);
    return result;
  } finally {
    if (timeoutTimer) clearTimeout(timeoutTimer);
  }
}
