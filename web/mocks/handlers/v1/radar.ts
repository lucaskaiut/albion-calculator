import { json } from "../../../services/interceptors/mock";
import type { MockRouteContext } from "../router";
import { parseJsonBody } from "../../utils/body";
import { findOpportunities } from "../../../features/radar/services/radar";
import type {
  RadarOpportunitiesRequest,
  RadarOpportunitiesResponse,
} from "../../../features/radar/types";

export async function handleRadarOpportunities(
  ctx: MockRouteContext,
): Promise<Response> {
  const body = await parseJsonBody<RadarOpportunitiesRequest>(ctx.init);
  const result: RadarOpportunitiesResponse = findOpportunities(body);
  return json(result);
}

