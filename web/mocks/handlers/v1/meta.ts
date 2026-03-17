import { json } from "../../../services/interceptors/mock";
import { getMetaSnapshot } from "../../data/meta";

export async function handleMeta(): Promise<Response> {
  const data = getMetaSnapshot();
  return json(data, 200, {
    "x-mock-timestamp": new Date().toISOString(),
  });
}

