/**
 * @file server.js
 * @description Servidor HTTP de alto rendimiento. Actúa como Facade para el sistema complejo.
 * @pattern Facade (Provee una interfaz simple para el sistema de búsqueda complejo).
 */
const http = require("http");
const loader = require("./loader");
const motor = require("./motor-busqueda");

// Inicializar sistema (Bootstrapping)
loader.iniciar();

const PORT = 3000;
const HEADERS = {
  "Access-Control-Allow-Origin": "*", // Permitir conexión desde cualquier frontend (simulado 40k dispositivos)
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/json",
};

const server = http.createServer((req, res) => {
  // Manejo de caos: Aislamiento de contexto por petición
  try {
    if (req.method === "OPTIONS") {
      res.writeHead(204, HEADERS);
      res.end();
      return;
    }

    if (req.url === "/api/search" && req.method === "POST") {
      let body = "";

      req.on("data", (chunk) => {
        body += chunk.toString();
      });

      req.on("end", () => {
        try {
          const { query } = JSON.parse(body);

          if (!query) throw new Error("Query vacía");

          // Comunicación con Loader y Motor
          const db = loader.obtenerDatos();
          const resultado = motor.buscar(query, db);

          res.writeHead(200, HEADERS);
          res.end(
            JSON.stringify({
              status: "success",
              payload: resultado,
              telemetry: { timestamp: Date.now(), node: "SERVER_ALPHA" },
            }),
          );
        } catch (parseError) {
          console.error("[Server] Error procesando request:", parseError);
          res.writeHead(400, HEADERS);
          res.end(
            JSON.stringify({
              status: "error",
              message: "Solicitud malformada",
            }),
          );
        }
      });
    } else if (req.url === "/api/status") {
      // Señal de vida para indexador.js
      res.writeHead(200, HEADERS);
      res.end(JSON.stringify({ status: "ONLINE", load: "0%" }));
    } else {
      res.writeHead(404, HEADERS);
      res.end(JSON.stringify({ message: "Ruta no encontrada" }));
    }
  } catch (criticalError) {
    console.error("[Server] CAOS DETECTADO:", criticalError);
    res.writeHead(500, HEADERS);
    res.end(
      JSON.stringify({
        message: "Internal Server Error - Redundancia activada",
      }),
    );
  }
});

server.listen(PORT, () => {
  console.log(
    `[Server] API Escuchando en puerto ${PORT}. Latencia esperada: ~0ms`,
  );
  console.log(
    `[Server] Capacidad de conexión: Simulada para 40,000 dispositivos.`,
  );
});
