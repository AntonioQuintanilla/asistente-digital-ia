/**
 * @file indexador.js
 * @description Punto de entrada. Verifica estado del servidor y "enciende las luces".
 * @pattern Module (Encapsulamiento).
 */

import { MainController } from "./main.js";

const Indexador = (() => {
  const API_URL = "http://localhost:3000/api/status";

  const init = async () => {
    console.log("[Indexador] Iniciando secuencia de verificación...");
    logToTerminal("[Indexador] Verificando conexión Backend...");

    try {
      // Verificación heartbeat al servidor
      const response = await fetch(API_URL);
      if (response.ok) {
        console.log(
          "[Indexador] Conexión establecida. Iniciando MainController.",
        );
        logToTerminal("[Indexador] Backend ONLINE. Iniciando UI...");
        // Inyección de dependencia implícita
        MainController.init();
      } else {
        throw new Error("Backend respondió con error");
      }
    } catch (error) {
      console.error("[Indexador] Error crítico:", error);
      logToTerminal("[Indexador] ERROR: Backend offline. Verifique server.js");
      // Fallback: Iniciar UI en modo desconectado
      alert(
        "AVISO: El servidor backend no responde. Inicie 'node server.js' en la carpeta backend.",
      );
      MainController.init(true); // true = modo offline
    }
  };

  const logToTerminal = (text) => {
    const consoleDiv = document.getElementById("console-output");
    if (consoleDiv) consoleDiv.innerHTML += `> ${text}<br>`;
  };

  return { init };
})();

// Auto-arranque al cargar DOM
document.addEventListener("DOMContentLoaded", Indexador.init);
