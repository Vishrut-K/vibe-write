# Swytchcode Integration Layer — Vibe Wright

Swytchcode is a **CORE technology** of the Vibe Wright project. All external API integrations, tool calls, and automated service interactions must follow a **Swytchcode-first strategy**.

---

## 1. Architecture Flow

```
Next.js Client Component (UI)
    ↓ (Server Action / fetch to /api/...)
Next.js Route Handler / Server Action (Server-Side Logic)
    ↓
lib/swytchcode/client.ts (executeSwytchcodeTool)
    ↓
@swytchcode/runtime & Swytchcode CLI
    ↓
Swytchcode Integration / Tool
    ↓
External Service (Stripe, Twilio, SendGrid, GitHub, etc.)
```

### Key Principles
* **Server-Only Execution**: API credentials and tool executions must never run in client-side browser code.
* **No Direct HTTP Calls**: Avoid arbitrary `fetch()` calls when a Swytchcode integration exists.
* **Deterministic & Resilient**: Use built-in timeout handling, error boundary results, and demo fallbacks.

---

## 2. Tool Discovery & Management Workflow

When a new problem statement is released, follow this exact workflow to find and enable integrations:

### Step 1: Search Integrations
Find available remote integrations matching your required capability:
```bash
npx swytchcode search "<intent or service>"
# or semantic discovery:
npx swytchcode discover "<natural language intent>"
```

### Step 2: Fetch Integration Bundle
Fetch the integration bundle from the remote registry:
```bash
npx swytchcode get <project_name>
```

### Step 3: Enable Tool in `tooling.json`
Add the specific canonical method or workflow to your project configuration:
```bash
npx swytchcode add method <canonical_id>
# or for workflows:
npx swytchcode add workflow <canonical_id>
```

### Step 4: Inspect Tool Contract / Schema
Inspect required & optional parameters before writing code:
```bash
npx swytchcode info <canonical_id>
```

---

## 3. Server-Side Execution Usage

In your Next.js Route Handlers (`app/api/.../route.ts`) or Server Actions:

```typescript
import { executeSwytchcodeTool } from '@/lib/swytchcode/client';

export async function POST(request: Request) {
  const body = await request.json();

  // Execute tool via Swytchcode server wrapper
  const result = await executeSwytchcodeTool<{ payment_id: string }>(
    'stripe.create_payment',
    {
      amount: body.amount,
      currency: 'usd',
    },
    {
      timeoutMs: 10000, // Optional timeout override
    }
  );

  if (!result.success) {
    console.error(`Tool execution failed [${result.category}]:`, result.error);
    return Response.json(
      { error: result.error, category: result.category },
      { status: result.category === 'auth' ? 401 : 500 }
    );
  }

  return Response.json({ success: true, data: result.data });
}
```

---

## 4. Authentication & Credentials Security

* **Managed Auth**: For integrations with `swytchcode auth connect <provider>`, connect via CLI. Credentials are encrypted locally.
* **Environment Variables**: For API key header auth, set keys in `.env.local`:
  ```env
  SWYTCHCODE_TOKEN=your_token_here
  <SERVICE>_API_KEY=your_api_key_here
  ```
* **NEVER Commit Credentials**: Keep `.env*` files in `.gitignore`. Never hardcode secrets in source code.

---

## 5. Demo Reliability & Fallback Mocking

During competition live presentations, external APIs may time out or fail. You can register deterministic mock handlers:

```typescript
import { registerMockHandler } from '@/lib/swytchcode/client';

// Register mock data for offline/demo reliability
registerMockHandler('stripe.create_payment', (input) => ({
  payment_id: 'mock_pay_123456789',
  status: 'succeeded',
  amount: input.amount,
}));
```

To enable mock mode globally during demos, set in `.env.local`:
```env
SWYTCHCODE_MOCK_MODE=true
```
Or pass `{ mock: true }` per individual `executeSwytchcodeTool` call.
