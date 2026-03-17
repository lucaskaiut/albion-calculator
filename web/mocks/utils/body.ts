export async function parseJsonBody<T>(init: RequestInit): Promise<T> {
  const raw = init.body;
  if (!raw) {
    throw new Error("Body ausente.");
  }

  if (typeof raw === "string") {
    return JSON.parse(raw) as T;
  }

  if (raw instanceof Uint8Array) {
    const text = new TextDecoder().decode(raw);
    return JSON.parse(text) as T;
  }

  if (raw instanceof ArrayBuffer) {
    const text = new TextDecoder().decode(new Uint8Array(raw));
    return JSON.parse(text) as T;
  }

  if (raw instanceof Blob) {
    const text = await raw.text();
    return JSON.parse(text) as T;
  }

  throw new Error("Tipo de body não suportado no mock.");
}

