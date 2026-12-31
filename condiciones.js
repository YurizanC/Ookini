// datos de a condición

const cupoCata = 8;
const inscritos = 5;

//condicional de cata abierta o llena
// si el número de cupos es mayor que el número de inscritos devuelve "Hay cupos, abrir reversa".
// si no devuelve "Cata llena, ofrecer lista de espera"

if (cupoCata > inscritos) {
  console.log("Hay cupos, abrir reserva");
} else {
  console.log("Cata llena, ofrecer lista de espera")
}

//operadores de comparación
8 > 5   //true
3 < 10  //true
8 >= 8  //true
4 <= 9  //true
5 === 5 //true
5 !== 3 //true

// revisa el código para predecir el resultado

const tazaReservasHoy = 47;
const maxTazasDia = 50;

if(tazaReservasHoy >= maxTazasDia) {
  console.log("Cerrar reservas del día")
} else {
  console.log("Aún hay disponibilidad")
}

// un pedazo de código que corre, pero está mal
const cantidadTazas = 0;
if(cantidadTazas > 2) {
  console.log("Solo puedes reservar máximo 2 tazas")
} else {
  console.log("Reserva confirmada")
}