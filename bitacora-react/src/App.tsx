
import './App.css'

function App() {
  const datos = [
  { kmInicio: 10000, kmFin: 10200, litros: 20 },
  { kmInicio: 10200, kmFin: 10400, litros: 30 }
];
  return (
    <div className="bg-linear-to-br from-blue-900 to-blue-700 min-h-screen flex items-center justify-center font-sans">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-2xl">

        <h1 className="text-2xl font-bold text-blue-900 mb-6 text-center">
          Calculo de Consumo 🚗💰⛽
        </h1>

        <form className="flex flex-col gap-4">

          <input type="number" placeholder="Km Iniciales" className="p-3 border rounded-lg" />

          <input type="number" placeholder="Km Finales" className="p-3 border rounded-lg" />

          <input type="number" placeholder="Litros cargados" className="p-3 border rounded-lg" />

          <button className="bg-blue-800 text-white py-3 rounded-lg">
            Calcular
          </button>

        </form>

        <div className="mt-6 text-center text-lg font-semibold">
          {/* resultado */}
        </div>

        <div className="mt-8">
          <h2 className="text-lg font-semibold text-blue-900 mb-3">
            Registro de Consumo:
          </h2>

        <ul className="space-y-2">
         {datos.map((item, index) => (
          <li key={index}>
              {item.kmInicio} → {item.kmFin} | {item.litros}L
          </li>
       ))}
  </ul>
          </div>

        </div>
    </div>
  );
}
export default App
