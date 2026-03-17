export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type ApiRequestInit = Omit<RequestInit, "method" | "body"> & {
  method?: HttpMethod;
  body?: unknown;
  next?: RequestInit["next"];
};

export class HttpError extends Error {
  readonly status: number;
  readonly data?: unknown;

  constructor(message: string, status: number, data?: unknown) {
    super(message);
    this.name = "HttpError";
    this.status = status;
    this.data = data;
  }
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    Object.prototype.toString.call(value) === "[object Object]"
  );
}

function toHeaders(init?: HeadersInit): Headers {
  if (!init) return new Headers();
  return init instanceof Headers ? new Headers(init) : new Headers(init);
}

export async function apiFetch<T>(
  input: string,
  init: ApiRequestInit = {},
): Promise<T> {
  const { method = "GET", body, headers, ...rest } = init;
  const resolvedHeaders = toHeaders(headers);

  if (body !== undefined) {
    if (!resolvedHeaders.has("content-type")) {
      resolvedHeaders.set("content-type", "application/json");
    }
  }

  const requestInit: RequestInit = {
    ...rest,
    method,
    headers: resolvedHeaders,
    body:
      body === undefined
        ? undefined
        : typeof body === "string"
          ? body
          : isPlainObject(body) || Array.isArray(body)
            ? JSON.stringify(body)
            : (body as BodyInit),
  };

  const { mockFetch } = await import("./interceptors/mock");
  const response = await mockFetch(input, requestInit);

  const contentType = response.headers.get("content-type") ?? "";
  const isJson = contentType.includes("application/json");

  const data = isJson ? await response.json().catch(() => undefined) : undefined;

  if (!response.ok) {
    const message =
      (data as { message?: string } | undefined)?.message ??
      response.statusText ??
      "Request failed";
    throw new HttpError(message, response.status, data);
  }

  return data as T;
}

