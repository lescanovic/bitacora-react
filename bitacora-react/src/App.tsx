import "./App.css";
import type { Trip } from "./models/types";
import { calculateStatics } from "./utils/calculations";
function App() {
  const exampleTrip: Trip = {
    initKm: 10000,
    loads: [
      { km: 10400, liters: 30 },
      { km: 10850, liters: 35 },
    ],
  };

  const results = calculateStatics(exampleTrip);
  return (
    <div className="bg-linear-to-br from-blue-900 to-blue-700 min-h-screen flex items-center justify-center font-sans">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-2xl">
        <h1 className="text-2xl font-bold text-blue-900 mb-6 text-center">
          Calculo de Consumo 🚗💰⛽
        </h1>
        <label className="w-full flex flex-row align-center justify-start mb-1">
        Movil Inicia con:
        <span className="px-4 font-bold">
          {exampleTrip.initKm?.toFixed(2)} km
        </span>
      </label>
        <form className="flex flex-col gap-4">
          <input
            type="number"
            placeholder="Km Iniciales"
            className="p-3 border rounded-lg"
          />

          <input
            type="number"
            placeholder="Km Finales"
            className="p-3 border rounded-lg"
          />

          <input
            type="number"
            placeholder="Litros cargados"
            className="p-3 border rounded-lg"
          />

          <button className="bg-blue-800 text-white py-3 rounded-lg">
            Calcular
          </button>
        </form>

        <div className="mt-6 text-center text-lg font-semibold">
        {results && (
    <div className="mt-4 p-4 bg-green-100 text-green-700 rounded-lg text-sm">
    <p>Distancia: {results.totalDistance} km</p>
    <p>Promedio: {results.averageConsumption.toFixed(2)} L/100km</p>
  </div>
)}
        </div>

        <div className="mt-8">
          <h2 className="text-lg font-semibold text-blue-900 mb-3">
            Registro de Consumo:
          </h2>

          <ul>
            {exampleTrip.loads.map((load, index) => (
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
