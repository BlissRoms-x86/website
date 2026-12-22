type ApiErrorKind = "http" | "invalid-response";

type ApiErrorOptions = {
  kind: ApiErrorKind;
  status?: number;
  cause?: unknown;
};

export class ApiError extends Error {
  readonly kind: ApiErrorKind;
  readonly status?: number;

  constructor(message: string, { kind, status, cause }: ApiErrorOptions) {
    super(message, { cause });
    this.name = "ApiError";
    this.kind = kind;
    this.status = status;
  }
}

export function shouldRetryApiRequest(failureCount: number, error: Error): boolean {
  if (failureCount >= 1) return false;
  if (error instanceof ApiError) {
    // Do not retry invalid payloads, client errors or our API's 503 backoff.
    return error.kind === "http" && [500, 502, 504].includes(error.status ?? 0);
  }
  return (
    error instanceof TypeError || error.name === "NetworkError" || error.name === "TimeoutError"
  );
}
