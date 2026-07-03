const { parentPort, workerData } = require("worker_threads");

function esPrimo(numero) {
  if (numero < 2) return false;

  for (let i = 2; i <= Math.sqrt(numero); i++) {
    if (numero % i === 0) return false;
  }

  return true;
}

function calcularPrimos(limite) {
  const primos = [];

  for (let i = 2; i <= limite; i++) {
    if (esPrimo(i)) {
      primos.push(i);
    }
  }

  return primos;
}

const primos = calcularPrimos(workerData.limite);

parentPort.postMessage({
  total: primos.length,
  primos
});
