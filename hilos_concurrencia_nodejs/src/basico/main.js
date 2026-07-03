const { Worker } = require("worker_threads");
const path = require("path");

console.log("Hilo principal iniciado");
console.log("Calculando números primos en un Worker...");

const worker = new Worker(path.join(__dirname, "primeWorker.js"), {
  workerData: {
    limite: 100000
  }
});

let contador = 0;

const intervalo = setInterval(() => {
  contador++;
  console.log(`El hilo principal sigue funcionando... ${contador}`);
}, 500);

worker.on("message", (resultado) => {
  clearInterval(intervalo);

  console.log("\nResultado del Worker:");
  console.log(`Cantidad de primos encontrados: ${resultado.total}`);
  console.log(`Primeros 20 primos: ${resultado.primos.slice(0, 20).join(", ")}`);
});

worker.on("error", (error) => {
  clearInterval(intervalo);
  console.error("Error en el Worker:", error);
});

worker.on("exit", (codigo) => {
  if (codigo !== 0) {
    console.error(`El Worker terminó con código ${codigo}`);
  }
});
