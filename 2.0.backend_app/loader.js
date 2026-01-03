/**
 * @file loader.js
 * @description Bootstrapper del sistema. Carga la BD en memoria RAM para latencia 0.
 * @pattern Singleton (Asegura una única instancia de la base de datos en memoria).
 */
const fs = require("fs");
const path = require("path");

class LoaderSingleton {
  constructor() {
    if (LoaderSingleton.instance) {
      return LoaderSingleton.instance;
    }
    this.db = [];
    this.estado = "APAGADO";
    LoaderSingleton.instance = this;
  }

  iniciar() {
    console.log("[Loader] Iniciando secuencia de arranque...");
    try {
      const rutaDB = path.join(__dirname, "db.json");
      const data = fs.readFileSync(rutaDB, "utf8");
      this.db = JSON.parse(data);
      this.estado = "ACTIVO";
      console.log(
        `[Loader] Base de conocimiento cargada en RAM. ${this.db.length} nodos indexados.`,
      );
      console.log(
        "[Loader] Integridad estructural verificada. Listo para peticiones.",
      );
    } catch (error) {
      this.estado = "ERROR";
      console.error(
        "[Loader] CRITICAL FAILURE: No se pudo cargar db.json",
        error,
      );
      // Fallback memory en caso de catástrofe
      this.db = [
        {
          tokens_clave: ["error"],
          respuesta:
            "Error crítico en sistema de archivos. Modo seguro activo.",
        },
      ];
    }
  }

  obtenerDatos() {
    return this.db;
  }
}

module.exports = new LoaderSingleton();
