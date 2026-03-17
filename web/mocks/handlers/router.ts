import { json } from "../../services/interceptors/mock";
import { handleMeta } from "./v1/meta";
import { handleRefiningCalculate } from "./v1/refining";
import { handleRadarOpportunities } from "./v1/radar";

export type MockRouteContext = {
  url: URL;
  method: string;
  init: RequestInit;
};

export async function routeMockRequest(ctx: MockRouteContext): Promise<Response> {
  const { url, method } = ctx;

  if (url.pathname === "/api/v1/meta" && method === "GET") {
    return handleMeta();
  }

  if (url.pathname === "/api/v1/refining/calculate" && method === "POST") {
    return handleRefiningCalculate(ctx);
  }

  if (url.pathname === "/api/v1/radar/opportunities" && method === "POST") {
    return handleRadarOpportunities(ctx);
  }

  return json(
    { message: "Rota não encontrada (mock).", code: "MOCK_NOT_FOUND" },
    404,
  );
}

