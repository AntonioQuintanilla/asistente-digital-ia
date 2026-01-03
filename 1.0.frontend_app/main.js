/**
 * @file main.js
 * @description Controlador de lógica de UI y comunicación asíncrona.
 * @pattern Mediator (Centraliza la comunicación entre input, chat y servicios).
 */

export const MainController = (() => {
  // Estado interno (Aislamiento)
  const state = {
    isOffline: false,
    messageHistory: [],
  };

  // Referencias DOM (Cache para rendimiento)
  const dom = {
    input: document.getElementById("user-input"),
    btnSend: document.getElementById("btn-send"),
    chatArea: document.getElementById("chat-interface"),
    jaccardDisplay: document.getElementById("jaccard-display"),
    jaccardBar: document.getElementById("jaccard-bar"),
    consoleOutput: document.getElementById("console-output"),
    latencyMeter: document.getElementById("latency-meter"),
  };

  const init = (offlineMode = false) => {
    state.isOffline = offlineMode;
    setupEventListeners();
    console.log(
      "[Main] Controlador UI listo. Latencia de renderizado: 0ms (virtual).",
    );
  };

  const setupEventListeners = () => {
    dom.btnSend.addEventListener("click", handleUserMessage);
    dom.input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") handleUserMessage();
    });
  };

  const handleUserMessage = async () => {
    const text = dom.input.value.trim();
    if (!text) return;

    // 1. Renderizar mensaje usuario (Inmediato - Determinismo Visual)
    appendMessage(text, "user");
    dom.input.value = "";

    const startTime = performance.now();

    // 2. Comunicar con Backend (Aislamiento de fallo)
    try {
      if (state.isOffline) throw new Error("Modo Offline Activo");

      logToTerminal(`[Main] Enviando señal: "${text.substring(0, 10)}..."`);

      const response = await fetch("http://localhost:3000/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: text }),
      });

      const data = await response.json();

      if (data.status === "success") {
        const { payload } = data;
        // Renderizar respuesta
        const respuestaFinal =
          payload.respuesta ||
          "No encontré información suficiente en mi base vectorial.";
        appendMessage(respuestaFinal, "system");

        // Actualizar Telemetría
        updateTelemetry(payload.score, startTime);
      } else {
        appendMessage("Error en el procesamiento del servidor.", "system");
      }
    } catch (error) {
      console.error("[Main] Error de comunicación:", error);
      logToTerminal(`[Main] FALLO: ${error.message}`);
      appendMessage(
        "Error de conexión: Asegúrate de que server.js esté corriendo.",
        "system",
      );
    }
  };

  // Renderizado Atómico
  const appendMessage = (text, sender) => {
    const div = document.createElement("div");
    const isUser = sender === "user";

    div.className = `message p-3 rounded-lg max-w-[80%] mb-2 text-sm font-mono animate-fade-in-up ${
      isUser
        ? "ml-auto bg-[#bc13fe]/20 border-r-2 border-[#bc13fe] text-right"
        : "mr-auto bg-[#00ffff]/10 border-l-2 border-[#00ffff]"
    }`;
    div.innerText = text;
    dom.chatArea.appendChild(div);
    dom.chatArea.scrollTop = dom.chatArea.scrollHeight;
  };

  const updateTelemetry = (score, startTime) => {
    const endTime = performance.now();
    const latencia = (endTime - startTime).toFixed(2);

    // Actualizar UI derecha
    dom.jaccardDisplay.innerText = score.toFixed(2);
    dom.jaccardBar.style.width = `${score * 100}%`;
    dom.latencyMeter.innerText = `LATENCY: ${latencia}ms`;

    logToTerminal(
      `[Main] Ciclo completado en ${latencia}ms. Jaccard: ${score.toFixed(2)}`,
    );
  };

  const logToTerminal = (text) => {
    dom.consoleOutput.innerHTML += `> ${text}<br>`;
    dom.consoleOutput.scrollTop = dom.consoleOutput.scrollHeight;
  };

  return { init };
})();
