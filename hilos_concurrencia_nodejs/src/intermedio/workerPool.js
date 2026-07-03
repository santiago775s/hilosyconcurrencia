const { Worker } = require("worker_threads");
const path = require("path");

class WorkerPool {
  constructor(tamano, workerPath) {
    this.tamano = tamano;
    this.workerPath = workerPath;
    this.workers = [];
    this.disponibles = [];
    this.cola = [];
    this.tareaId = 0;

    for (let i = 0; i < tamano; i++) {
      const worker = new Worker(workerPath);

      worker.on("message", (mensaje) => {
        const tareaActual = worker.tareaActual;

        if (mensaje.error) {
          tareaActual.reject(new Error(mensaje.error));
        } else {
          tareaActual.resolve(mensaje.resultado);
        }

        worker.tareaActual = null;
        this.disponibles.push(worker);
        this.ejecutarSiguiente();
      });

      worker.on("error", (error) => {
        if (worker.tareaActual) {
          worker.tareaActual.reject(error);
        }
      });

      this.workers.push(worker);
      this.disponibles.push(worker);
    }
  }

  ejecutar(datos) {
    return new Promise((resolve, reject) => {
      this.cola.push({
        id: ++this.tareaId,
        ...datos,
        resolve,
        reject
      });

      this.ejecutarSiguiente();
    });
  }

  ejecutarSiguiente() {
    if (this.cola.length === 0 || this.disponibles.length === 0) {
      return;
    }

    const worker = this.disponibles.shift();
    const tarea = this.cola.shift();

    worker.tareaActual = tarea;
    worker.postMessage({
      id: tarea.id,
      inicio: tarea.inicio,
      fin: tarea.fin
    });
  }

  async cerrar() {
    await Promise.all(this.workers.map(worker => worker.terminate()));
  }
}

module.exports = WorkerPool;
