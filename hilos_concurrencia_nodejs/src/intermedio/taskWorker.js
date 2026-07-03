const { parentPort } = require("worker_threads");

function esPrimo(numero) {
  if (numero < 2) return false;

  for (let i = 2; i <= Math.sqrt(numero); i++) {
    if (numero % i === 0) return false;
  }

  return true;
}

function contarPrimos(inicio, fin) {
  let total = 0;

  for (let i = inicio; i <= fin; i++) {
    if (esPrimo(i)) total++;
  }

  return total;
}

parentPort.on("message", (tarea) => {
  try {
    const resultado = contarPrimos(tarea.inicio, tarea.fin);

    parentPort.postMessage({
      id: tarea.id,
      resultado
    });
  } catch (error) {
    parentPort.postMessage({
      id: tarea.id,
      error: error.message
    });
  }
});
