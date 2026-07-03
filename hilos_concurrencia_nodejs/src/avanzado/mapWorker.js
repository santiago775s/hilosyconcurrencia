const { parentPort } = require("worker_threads");

parentPort.on("message", (datos) => {
  const resultadoParcial = {};

  for (const numero of datos) {
    const categoria = numero % 2 === 0 ? "pares" : "impares";

    if (!resultadoParcial[categoria]) {
      resultadoParcial[categoria] = {
        cantidad: 0,
        suma: 0
      };
    }

    resultadoParcial[categoria].cantidad++;
    resultadoParcial[categoria].suma += numero;
  }

  parentPort.postMessage(resultadoParcial);
});
