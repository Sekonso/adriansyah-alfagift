export interface ValidationErrorDetail {
  type: string;
  loc: string[];
  msg: string;
  input: unknown;
  ctx?: {
    error?: unknown;
    expected?: string;
    [key: string]: unknown;
  };
}

export interface ValidationErrorResponse {
  detail: ValidationErrorDetail[];
}
