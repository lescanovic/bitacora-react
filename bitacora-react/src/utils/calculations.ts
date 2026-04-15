import type { Trip, CalcResult } from '../models/types'

export const calculateStatics = (trip: Trip): CalcResult | null => { //calculatestatics guarda el resultado del calculo, recibe un viaje y 
  //devuelve un objeto con distancia total litros y consumo promedio
if (
  trip.loads.length === 0 ||
  trip.initKm === null ||
  trip.initKm <= 0
) {
  return null;
}
  const totalLiters = trip.loads.reduce((acc, load) => acc + load.liters, 0) //totalLiters guarda la suma de los litros de todas las cargas

  const finalKm = trip.loads[trip.loads.length - 1].km //finalkm guarda el km de la ultima carga, se le resta 1 al largo de las cargas para obtener el indice de la ultima carga, y se accede a su km
  const totalDistance = finalKm - trip.initKm //la distancia total se calcula restando el km inicial al km final

  if (totalDistance <= 0) return null //si la distancia es meor o igual a 0, devuelve null

  const averageConsumption = (totalLiters / totalDistance) * 100 //el consumo promedio se calcula diciendo litros por distancia y multiplicando por 100 

  return { //una vez que tengo todos los datos calculados, los retorno (retornar es devolver )
    totalDistance,
    totalLiters,
    averageConsumption
  }
}