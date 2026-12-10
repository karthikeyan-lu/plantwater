// The page talks to the server only through these functions (easy to replace in the tests).
export type Plant = {
  id: number;
  name: string;
  intervalDays: number;
  lastWatered: string;
  due: boolean;
};

// Read the error body without assuming it is JSON: a proxy, a crash or an HTML error page
// would otherwise turn `res.json()` into a SyntaxError that hides the real status (RVW-006).
async function errorMessage(res: Response, fallback: string): Promise<string> {
  try {
    const body = JSON.parse(await res.text()) as { error?: unknown };
    if (body && typeof body.error === "string") return body.error;
  } catch {
    // body is not JSON — fall through to the status-based fallback.
  }
  return fallback;
}

export async function fetchPlants(): Promise<Plant[]> {
  const res = await fetch("/api/plants");
  if (!res.ok) throw new Error(`GET /api/plants: ${res.status}`);
  return res.json();
}

export async function addPlant(name: string, intervalDays: number): Promise<Plant> {
  const res = await fetch("/api/plants", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, intervalDays }),
  });
  if (!res.ok) throw new Error(await errorMessage(res, `POST /api/plants: ${res.status}`));
  return res.json();
}

export async function waterPlant(id: number): Promise<Plant> {
  const res = await fetch(`/api/plants/${id}/water`, { method: "POST" });
  if (!res.ok) {
    throw new Error(await errorMessage(res, `POST /api/plants/${id}/water: ${res.status}`));
  }
  return res.json();
}
