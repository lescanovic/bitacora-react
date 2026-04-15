export interface Load { //datos de cada carga
  km: number; //km al momento de cargar de tipo number
  liters: number; //litros de tipo number
}

export interface Trip { //interface para viaje
  initKm: number | null; //km inicial ppuede ser null o number
  loads: Load[]; //loads es un arreglo de objetos load, quiere decir que cada viaje puede tener varias cargas de combustible
                //por eso es un arreglo, cada carga tiene su km y litros correspondientes
}

export interface CalcResult { //resultado del calculo
  totalDistance: number; //la distancia final debe ser numerica
  totalLiters: number; //el total de litros tambien debe ser numerico
  averageConsumption: number; //el consumo promedio se calcula dividiendo la distancia total entre los litros totales, y tambien debe ser numerico
}