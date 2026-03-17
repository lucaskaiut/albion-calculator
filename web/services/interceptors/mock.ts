import { routeMockRequest } from "../../mocks/handlers/router";

type MockMode = "always" | "auto";

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shouldFailRandomly(): boolean {
  return Math.random() < 0.04;
}

function getMockMode(): MockMode {
  const mode = process.env.NEXT_PUBLIC_MOCK_MODE ?? "always";
  return mode === "auto" ? "auto" : "always";
}

export async function mockFetch(
  input: string,
  init: RequestInit,
): Promise<Response> {
  const url = input.startsWith("http") ? new URL(input) : new URL(input, "http://local.mock");
  const method = (init.method ?? "GET").toUpperCase();

  const mode = getMockMode();
  const isApi = url.pathname.startsWith("/api/");

  if (mode === "auto" && !isApi) {
    return fetch(input, init);
  }

  const latency = randomInt(100, 400);
  await sleep(latency);

  const headers = new Headers(init.headers);
  const forcedError = headers.get("x-mock-error");
  if (forcedError) {
    const status = Number(headers.get("x-mock-error-status") ?? "500");
    return json(
      { message: forcedError, code: "MOCK_FORCED_ERROR" },
      status,
    );
  }

  if (shouldFailRandomly()) {
    return json(
      {
        message: "Serviço temporariamente indisponível (mock).",
        code: "MOCK_TRANSIENT",
      },
      503,
    );
  }

  try {
    return await routeMockRequest({ url, method, init });
  } catch (err) {
    return json(
      {
        message: "Erro interno no mock router.",
        code: "MOCK_ROUTER_ERROR",
        detail: err instanceof Error ? err.message : String(err),
      },
      500,
    );
  }
}

export function json(data: unknown, status = 200, extraHeaders?: HeadersInit) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      ...(extraHeaders ?? {}),
    },
  });
}

