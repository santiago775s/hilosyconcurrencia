const { Worker } = require("worker_threads");
const path = require("path");

function generarDatos(cantidad) {
  const datos = [];

  for (let i = 0; i < cantidad; i++) {
    datos.push(Math.floor(Math.random() * 1000) + 1);
  }

  return datos;
}

function dividirArray(array, partes) {
  const resultado = [];
  const tamano = Math.ceil(array.length / partes);

  for (let i = 0; i < array.length; i += tamano) {
    resultado.push(array.slice(i, i + tamano));
  }

  return resultado;
}

function ejecutarWorker(datos) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(path.join(__dirname, "mapWorker.js"));

    worker.postMessage(datos);

    worker.on("message", (resultado) => {
      resolve(resultado);
      worker.terminate();
    });

    worker.on("error", reject);
  });
}

function reduce(resultadosParciales) {
  const resultadoFinal = {
    pares: { cantidad: 0, suma: 0 },
    impares: { cantidad: 0, suma: 0 }
  };

  for (const parcial of resultadosParciales) {
    for (const categoria of Object.keys(parcial)) {
      resultadoFinal[categoria].cantidad += parcial[categoria].cantidad;
      resultadoFinal[categoria].suma += parcial[categoria].suma;
    }
  }

  return resultadoFinal;
}

async function main() {
  console.log("Pipeline MapReduce iniciado");

  const datos = generarDatos(1000000);
  const partes = dividirArray(datos, 4);

  console.log("Datos generados:", datos.length);
  console.log("Procesando con 4 Workers...");

  const resultadosParciales = await Promise.all(
    partes.map(parte => ejecutarWorker(parte))
  );

  const resultadoFinal = reduce(resultadosParciales);

  console.log("\nResultado final:");
  console.log("Pares:", resultadoFinal.pares);
  console.log("Impares:", resultadoFinal.impares);
}

main();
