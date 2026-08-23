/**
 * Swytchcode Execution Options and Results
 * Reusable type definitions for Vibe Wright Swytchcode integration.
 */

export interface SwytchcodeExecutionOptions {
  /** Optional timeout in milliseconds for tool execution */
  timeoutMs?: number;
  /** Force mock mode for reliable hackathon demo paths */
  mock?: boolean;
  /** Enable dry-run mode (previews HTTP request without executing) */
  dryRun?: boolean;
  /** Enable verbose output logging to stderr */
  verbose?: boolean;
  /** Additional custom environment variables or overrides */
  env?: Record<string, string>;
}

export interface SwytchcodeSuccessResult<T = unknown> {
  success: true;
  toolId: string;
  data: T;
  executionTimeMs: number;
  isMocked?: boolean;
}

export interface SwytchcodeErrorResult {
  success: false;
  toolId: string;
  error: string;
  category?: 
    | 'auth' 
    | 'permission_denied' 
    | 'policy_denied' 
    | 'policy_error' 
    | 'validation' 
    | 'not_found' 
    | 'network' 
    | 'rate_limit' 
    | 'internal'
    | 'timeout'
    | 'unknown';
  retryable?: boolean;
  rawError?: unknown;
}

export type SwytchcodeResult<T = unknown> = 
  | SwytchcodeSuccessResult<T>
  | SwytchcodeErrorResult;

export interface SwytchcodeToolSchema {
  canonicalId: string;
  description?: string;
  inputs?: Record<string, unknown>;
  outputs?: Record<string, unknown>;
}
