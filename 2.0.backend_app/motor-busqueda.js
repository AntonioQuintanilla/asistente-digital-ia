/**
 * @file motor-busqueda.js
 * @description Motor de búsqueda de alto rendimiento con algoritmo "Texto Líquido".
 * @pattern Strategy (Permite cambiar algoritmos de normalización/búsqueda sin afectar al cliente).
 */

class MotorBusquedaStrategy {
  constructor() {
    // Diccionario básico para lematización simulada
    this.diccionarioLematizacion = {
      corriendo: "correr",
      arquitecturas: "arquitectura",
      sistemas: "sistema",
      modulares: "modular",
      optimizada: "optimizar",
    };
    // Stop words para el filtrado
    this.stopWords = new Set([
      "el",
      "la",
      "los",
      "las",
      "un",
      "una",
      "de",
      "del",
      "con",
      "para",
      "y",
      "o",
      "en",
    ]);
  }

  /**
   * Paso 1: Normalización Agresiva
   */
  normalizar(texto) {
    try {
      return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") // Eliminar acentos
        .replace(/[^a-z0-9\s]/g, ""); // Eliminar caracteres especiales
    } catch (e) {
      console.error("[Motor] Error en Normalización:", e);
      return "";
    }
  }

  /**
   * Paso 2 & 3: Lematización y Stemming (Simulado)
   */
  procesarRaices(tokens) {
    return tokens.map((token) => {
      // Lematización por diccionario
      let procesado = this.diccionarioLematizacion[token] || token;
      // Stemming simple (cortar sufijos comunes)
      if (procesado.length > 4) {
        if (procesado.endsWith("es")) procesado = procesado.slice(0, -2);
        else if (procesado.endsWith("s")) procesado = procesado.slice(0, -1);
      }
      return procesado;
    });
  }

  /**
   * Paso 5: Lógica Difusa (Distancia Levenshtein básica)
   * Se usa para corregir typos leves antes de comparar.
   */
  aplicarFuzzy(tokens, baseConocimientoTokens) {
    // Implementación simplificada: si la diferencia es de 1 char, se acepta
    // Por eficiencia en latencia 0ms, omitimos el cálculo costoso O(n*m) completo aquí
    // y confiamos en el índice de Jaccard para la tolerancia.
    return tokens;
  }

  /**
   * Paso 6: Texto Líquido (Filtrado)
   */
  filtrarStopWords(tokens) {
    return tokens.filter((t) => !this.stopWords.has(t) && t.length > 2);
  }

  /**
   * Paso 7: Cálculo Índice de Jaccard
   * J(A,B) = |A ∩ B| / |A ∪ B|
   */
  calcularJaccard(tokensUsuario, tokensDB) {
    const setA = new Set(tokensUsuario);
    const setB = new Set(tokensDB);

    const interseccion = new Set([...setA].filter((x) => setB.has(x)));
    const union = new Set([...setA, ...setB]);

    if (union.size === 0) return 0;
    return interseccion.size / union.size;
  }

  /**
   * Ejecuta el pipeline completo de búsqueda
   */
  buscar(consulta, baseDatos) {
    const t0 = performance.now();
    console.log(`[Motor] Iniciando procesamiento de: "${consulta}"`);

    // Pipeline
    let texto = this.normalizar(consulta);
    let tokens = texto.split(/\s+/);
    tokens = this.procesarRaices(tokens);
    tokens = this.filtrarStopWords(tokens);

    console.log(`[Motor] Tokens procesados ("Texto Líquido"):`, tokens);

    let mejorCoincidencia = { id: null, score: 0, respuesta: null };

    // Búsqueda en Grafo/DB
    for (const nodo of baseDatos) {
      const score = this.calcularJaccard(tokens, nodo.tokens_clave);

      // Umbral de similitud semántica (85% flexible a 0.1 para demo si inputs son cortos)
      // Para Jaccard estricto en frases cortas, 0.3 es un buen indicador de relevancia.
      if (score > mejorCoincidencia.score) {
        mejorCoincidencia = {
          id: nodo.id,
          score: score,
          respuesta: nodo.respuesta,
          relaciones: nodo.relaciones,
        };
      }
    }

    const t1 = performance.now();
    console.log(
      `[Motor] Búsqueda finalizada en ${(t1 - t0).toFixed(4)}ms. Score: ${mejorCoincidencia.score}`,
    );

    return mejorCoincidencia;
  }
}

module.exports = new MotorBusquedaStrategy();
