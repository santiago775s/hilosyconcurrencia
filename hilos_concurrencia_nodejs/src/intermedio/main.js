const path = require("path");
const WorkerPool = require("./workerPool");

async function main() {
  const workerPath = path.join(__dirname, "taskWorker.js");
  const pool = new WorkerPool(4, workerPath);

  console.log("WorkerPool iniciado con 4 hilos");

  const tareas = [
    { inicio: 1, fin: 25000 },
    { inicio: 25001, fin: 50000 },
    { inicio: 50001, fin: 75000 },
    { inicio: 75001, fin: 100000 },
    { inicio: 100001, fin: 125000 },
    { inicio: 125001, fin: 150000 },
    { inicio: 150001, fin: 175000 },
    { inicio: 175001, fin: 200000 }
  ];

  const resultados = await Promise.all(
    tareas.map(tarea => pool.ejecutar(tarea))
  );

  const totalPrimos = resultados.reduce((suma, valor) => suma + valor, 0);

  console.log("Resultados por tarea:", resultados);
  console.log("Total de números primos encontrados:", totalPrimos);

  await pool.cerrar();
}

main();
