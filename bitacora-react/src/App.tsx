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

  //uso useState para saber el estado de los inputs km inicial, km final y litros:
  const [initKmInput, setInitKmInput] = useState(  
    trip.initKm?.toString() || "0", //trip.initKm es el km inicial del viaje, lo convierto a string para mostrarlo en el input, si no hay km inicial, muestro "0"
  ); //el signo ? sirve para evitar errores si el valor es nullo
  const [kmInput, setKmInput] = useState("");
  const [litersInput, setLitersInput] = useState(""); 


  //uso useEffect para guardar el viaje en localstorage cada vez que cargo una nueva carga o cambio el km inicial
  useEffect(() => {
    localStorage.setItem("bitacora_viaje", JSON.stringify(trip)); 
    setResults(calculateStatics(trip)); //cada vez que se actualiza el viaje, calculo las estadisticas(calculations.ts) y actualizo los resultados
  }, [trip]);

  const addLoad = (e: React.FormEvent<HTMLFormElement>) => { //addload es una funcion que se ejecuta cuando se envia un formulario
    //no deja que la pagina se recargue cuando se envia el formulario, para que no se pierda el estado del viaje
    e.preventDefault(); //se previene el comportamiento por defecto del formulario.

    const newLoad: Load = { //en newload guardo la nueva carga
      km: Number(kmInput), //en km guardo el valor del input de km, convertido a numero
      liters: Number(litersInput), //en liters guardo el valor del input de litros, convertido a numero
    };

    setTrip((prev) => ({ //una vez que tengo la carga nueva actualizo el estado del viaje con setTrip
      ...prev, //
      loads: [...prev.loads, newLoad],
    }));

    setKmInput(""); //vacio los inputs de km
    setLitersInput(""); //vacio los inputs de litros
  };

  const resetTrip = () => { // para el boton limpiar
    setTrip({ initKm: 0, loads: [] }); //se vuelven los valores a los iniciales, km inicial 0 y cargas vacias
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
            value={initKmInput} //le asigno el valor de kminicial
            onChange={(e) => { //cuando el valor del input cambia, se actualiza
              const valor = Number(e.target.value); //convierto el valor del input a numero
              setInitKmInput(e.target.value); //ese valor lo asigno al estado del input de km inicial
              setTrip((prev) => ({ ...prev, initKm: valor })); //actualizo el estado del viaje
            }}
          />

          <input
            type="number"
            placeholder="Km Finales"
            className="p-3 border rounded-lg"
            value={kmInput} //le asigno el valor del input de km final
            onChange={(e) => setKmInput(e.target.value)} //cuando el valor del input cambia, se actualiza el estado del input de km final
          />

          <input
            type="number"
            placeholder="Litros cargados"
            className="p-3 border rounded-lg"
            value={litersInput} //le asigno el valor del input de litros
            onChange={(e) => setLitersInput(e.target.value)} //cuando el valor del input cambia, se actualiza el estado del input de litros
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
            {trip.loads.map((load, index) => ( //recorro las cargas del viaje, mapeo cada carga y muestro su km y litros en una lista
            //map es una funcion para arreglos, recorre cada elemento y devuelve un nuevo arreglo con el resultado de la operacion 
            // que se le indica, en este caso devuelve una lista de elementos li con el km y litros de cada carga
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
