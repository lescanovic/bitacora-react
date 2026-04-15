import "./App.css";
import { useState, useEffect } from "react";
import type { CalcResult, Load, Trip } from "./models/types";
import { calculateStatics } from "./utils/calculations";

function App() {
  //Variable que almacena el estado del viaje, km inicial y cargas
  const [trip, setTrip] = useState<Trip>(() => { //usestate es una funcion que nos permite manejar el estado del viaje, y se inicializa con una funcion que obtiene los datos guardados en localStorage
    const saved = localStorage.getItem("bitacora_viaje"); //dentro de saved guardo lo que tengo en localstorage con el nombre "bitacora_viaje", si no hay nada guardado, saved sera null
    return saved ? JSON.parse(saved) : { initKm: 0, loads: [] }; //si saved tiene algo, lo parseo de json (json es un formato de texto que se usa para almacenar datos), si no tiene nada, inicializo el viaje con km inicial 0 y un arreglo vacio de cargas
  });

  //variable que almacena el resultado del calculo, se inicializa con el resultado de calcular las estadisticas del viaje actual
  const [results, setResults] = useState<CalcResult | null>( //dentro de results guardo el resultado del calculo, que puede ser de tipo CalcResult o null, y se inicializa con el resultado de calcular las estadisticas del viaje actual//calculateStatics es una funcion que recibe un viaje y devuelve un objeto con la distancia total, litros totales y consumo promedio, se llama cada vez que se actualiza el viaje para mantener los resultados actualizados
  );

  
  const [initKmInput, setInitKmInput] = useState(
    trip.initKm?.toString() || "0",
  );
  const [kmInput, setKmInput] = useState("");
  const [litersInput, setLitersInput] = useState("");

  useEffect(() => {
    localStorage.setItem("bitacora_viaje", JSON.stringify(trip));
    setResults(calculateStatics(trip));
  }, [trip]);

  const addLoad = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newLoad: Load = {
      km: Number(kmInput),
      liters: Number(litersInput),
    };

    setTrip((prev) => ({
      ...prev,
      loads: [...prev.loads, newLoad],
    }));

    setKmInput("");
    setLitersInput("");
  };

  const resetTrip = () => {
    setTrip({ initKm: 0, loads: [] });
  };
  return (
    <div className="bg-linear-to-br from-blue-900 to-blue-700 min-h-screen flex items-center justify-center font-sans">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-2xl">
        <h1 className="text-2xl font-bold text-blue-900 mb-6 text-center">
          Calculo de Consumo 🚗💰⛽
        </h1>
        <label className="w-full flex flex-row align-center justify-start mb-1">
          Movil Inicia con:
          <span className="px-4 font-bold">{trip.initKm?.toFixed(2)} km</span>
        </label>
        <form className="flex flex-col gap-4" onSubmit={addLoad}>
          <input
            type="number"
            placeholder="Km Iniciales"
            className="p-3 border rounded-lg"
            value={initKmInput}
            onChange={(e) => {
              const valor = Number(e.target.value);
              setInitKmInput(e.target.value);
              setTrip((prev) => ({ ...prev, initKm: valor }));
            }}
          />

          <input
            type="number"
            placeholder="Km Finales"
            className="p-3 border rounded-lg"
            value={kmInput}
            onChange={(e) => setKmInput(e.target.value)}
          />

          <input
            type="number"
            placeholder="Litros cargados"
            className="p-3 border rounded-lg"
            value={litersInput}
            onChange={(e) => setLitersInput(e.target.value)}
          />

          <button className="bg-blue-800 text-white py-3 rounded-lg">
            Calcular
          </button>
        </form>

        <div className="mt-6 text-center text-lg font-semibold">
          {results ? (
            <div>
              <p>Distancia: {results.totalDistance} km</p>
              <p>Consumo: {results.averageConsumption.toFixed(2)} L/100km</p>
            </div>
          ) : (
            <p>Completa los datos</p>
          )}
        </div>
        <button
          onClick={resetTrip}
          className="mt-4 w-full bg-gray-300 py-2 rounded-lg hover:bg-gray-400 transition"
        >
          Limpiar
        </button>
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-blue-900 mb-3">
            Registro de Consumo:
          </h2>

          <ul>
            {trip.loads.map((load, index) => (
              <li key={index}>
                {load.km} km - {load.liters} L
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
export default App;
