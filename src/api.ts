// The page talks to the server only through these functions (easy to replace in the tests).
export type Plant = {
  id: number;
  name: string;
  intervalDays: number;
  lastWatered: string;
  due: boolean;
};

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
  if (!res.ok) throw new Error((await res.json()).error ?? `POST /api/plants: ${res.status}`);
  return res.json();
}

export async function waterPlant(id: number): Promise<Plant> {
  const res = await fetch(`/api/plants/${id}/water`, { method: "POST" });
  if (!res.ok) {
    throw new Error((await res.json()).error ?? `POST /api/plants/${id}/water: ${res.status}`);
  }
  return res.json();
}
