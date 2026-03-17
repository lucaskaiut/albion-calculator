"use server";

import { postRefiningCalculate } from "../../../services/api/refining";
import type {
  RefiningCalculateRequest,
  RefiningCalculateResponse,
} from "../types";

export async function calculateRefiningAction(
  input: RefiningCalculateRequest,
): Promise<RefiningCalculateResponse> {
  return postRefiningCalculate(input);
}

