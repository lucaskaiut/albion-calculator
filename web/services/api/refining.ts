import { apiFetch } from "../http";
import type {
  RefiningCalculateRequest,
  RefiningCalculateResponse,
} from "../../features/calculator/types";

export async function postRefiningCalculate(
  body: RefiningCalculateRequest,
  init?: { next?: RequestInit["next"] },
) {
  return apiFetch<RefiningCalculateResponse>("/api/v1/refining/calculate", {
    method: "POST",
    body,
    cache: "no-store",
    next: init?.next,
  });
}

