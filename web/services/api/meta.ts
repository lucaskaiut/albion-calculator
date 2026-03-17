import { apiFetch } from "../http";
import type { MetaSnapshot } from "../../mocks/data/meta";

export async function getMeta(init?: { next?: RequestInit["next"] }) {
  return apiFetch<MetaSnapshot>("/api/v1/meta", {
    method: "GET",
    cache: "force-cache",
    next: init?.next ?? { revalidate: 60 },
  });
}

