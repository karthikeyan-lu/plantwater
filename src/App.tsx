// The PlantWater page: the plant list with a "due" highlight, a form to add a plant,
// and a Water button per plant. It talks to the server only through src/api.ts.
import { useEffect, useState, type FormEvent } from "react";
import { addPlant, fetchPlants, waterPlant, type Plant } from "./api";

export default function App() {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [name, setName] = useState("");
  const [intervalDays, setIntervalDays] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchPlants()
      .then(setPlants)
      .catch((e: Error) => setError(e.message));
  }, []);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    try {
      const plant = await addPlant(name, Number(intervalDays));
      setPlants((list) => [...list, plant]);
      setName("");
      setIntervalDays("");
    } catch (e) {
      setError((e as Error).message);
    }
  }

  async function onWater(id: number) {
    setError("");
    try {
      const updated = await waterPlant(id);
      setPlants((list) => list.map((plant) => (plant.id === id ? updated : plant)));
    } catch (e) {
      setError((e as Error).message);
    }
  }

  return (
    <main>
      <h1>PlantWater</h1>

      <form onSubmit={onSubmit}>
        <label htmlFor="name">Plant name</label>
        <input id="name" value={name} onChange={(e) => setName(e.target.value)} />
        <label htmlFor="intervalDays">Watering interval (days)</label>
        <input
          id="intervalDays"
          type="number"
          min={1}
          value={intervalDays}
          onChange={(e) => setIntervalDays(e.target.value)}
        />
        <button type="submit">Add plant</button>
      </form>

      {error && <p role="alert">{error}</p>}

      <ul>
        {plants.map((plant) => (
          <li key={plant.id} className={plant.due ? "plant due" : "plant"}>
            <span className="plant-name">{plant.name}</span>
            {plant.due && <span className="plant-due">due today</span>}
            <button
              type="button"
              aria-label={`Water ${plant.name} (id ${plant.id})`}
              onClick={() => onWater(plant.id)}
            >
              Water
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
