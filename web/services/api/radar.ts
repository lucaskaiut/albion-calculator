import { apiFetch } from "../http";
import type {
  RadarOpportunitiesRequest,
  RadarOpportunitiesResponse,
} from "../../features/radar/types";

export async function postRadarOpportunities(body: RadarOpportunitiesRequest) {
  return apiFetch<RadarOpportunitiesResponse>("/api/v1/radar/opportunities", {
    method: "POST",
    body,
    cache: "no-store",
  });
}

