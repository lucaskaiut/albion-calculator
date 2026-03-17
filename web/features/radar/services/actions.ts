"use server";

import { postRadarOpportunities } from "../../../services/api/radar";
import type {
  RadarOpportunitiesRequest,
  RadarOpportunitiesResponse,
} from "../types";

export async function radarOpportunitiesAction(
  input: RadarOpportunitiesRequest,
): Promise<RadarOpportunitiesResponse> {
  return postRadarOpportunities(input);
}

