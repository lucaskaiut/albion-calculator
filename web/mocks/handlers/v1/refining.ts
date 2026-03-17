import { json } from "../../../services/interceptors/mock";
import type { MockRouteContext } from "../router";
import { parseJsonBody } from "../../utils/body";
import { calculateRefining } from "../../../features/calculator/services/refining";
import type {
  RefiningCalculateRequest,
  RefiningCalculateResponse,
} from "../../../features/calculator/types";

export async function handleRefiningCalculate(
  ctx: MockRouteContext,
): Promise<Response> {
  const body = await parseJsonBody<RefiningCalculateRequest>(ctx.init);
  const result: RefiningCalculateResponse = calculateRefining(body);
  return json(result);
}

