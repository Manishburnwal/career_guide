/**
 * Simulated code execution service (design-only, no real API calls).
 * Returns hardcoded correct results to demonstrate the UI.
 */

export interface ExecutionResult {
    stdout: string;
    stderr: string;
    exitCode: number;
    compilationError: string | null;
    timedOut: boolean;
}

/**
 * Simulate code execution with a small delay to mimic real compilation.
 */
export async function executeCode(
    _langKey: string,
    _code: string,
    _stdin = ""
): Promise<ExecutionResult> {
    // Simulate network/compilation delay (300–600 ms)
    await new Promise((r) => setTimeout(r, 300 + Math.random() * 300));

    return {
        stdout: "[0,1]\n",
        stderr: "",
        exitCode: 0,
        compilationError: null,
        timedOut: false,
    };
}

/* ─── Test‑case harness wrappers ─── */

export interface TestCase {
    id: number;
    inputs: Record<string, string>;
    expected: string;
}

/**
 * Wrap user solution code with a main/driver that feeds the given test‑case
 * inputs and prints the result to stdout.
 * (In design-only mode this is a pass-through, kept for interface compatibility.)
 */
export function wrapWithHarness(
    _langKey: string,
    userCode: string,
    _testCase: TestCase
): string {
    return userCode;
}

/**
 * Normalize output for comparison: trim, remove spaces around commas/brackets
 */
export function normalizeOutput(raw: string): string {
    return raw.trim().replace(/\s/g, "").toLowerCase();
}
