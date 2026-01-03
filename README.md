# 🌌 NEXUS CORE: Asistente Digital Holodinámico

![Status](https://img.shields.io/badge/STATUS-OPERATIONAL-green?style=for-the-badge)
![Architecture](https://img.shields.io/badge/ARCHITECTURE-MODULAR%20%2F%20DAG-blue?style=for-the-badge)
![Performance](https://img.shields.io/badge/LATENCY-~0ms-bc13fe?style=for-the-badge)

> **"Precisión de reloj suizo, velocidad de la luz."**

Nexus Core es un asistente digital de arquitectura modular avanzada, diseñado bajo principios estrictos de **aislamiento**, **determinismo** y **redundancia**. Implementa un motor de búsqueda vectorial propio basado en el algoritmo de "Texto Líquido" y coincidencia matemática (Índice de Jaccard), operando sobre una estructura de Grafo Acíclico Dirigido (DAG).

La interfaz presenta un diseño **Holodinámico** futurista, desacoplada totalmente del núcleo lógico mediante una arquitectura de microservicios simulada.

---

## 📐 Arquitectura de Software

El sistema sigue una **Arquitectura Hexagonal (Ports & Adapters)** simplificada, garantizando la separación de responsabilidades (SoC).

### 🏛️ Patrones de Diseño Implementados

El código ha sido forjado utilizando patrones de diseño clásicos para resolver problemas arquitectónicos específicos:

| Componente         | Archivo             | Patrón        | Justificación Técnica                                                                                                              |
| :----------------- | :------------------ | :------------ | :--------------------------------------------------------------------------------------------------------------------------------- |
| **Loader**         | `loader.js`         | **Singleton** | Garantiza una **única instancia** de la base de conocimiento en memoria RAM para asegurar integridad de datos y acceso global.     |
| **Motor**          | `motor-busqueda.js` | **Strategy**  | Permite intercambiar algoritmos de normalización o búsqueda (ej. Jaccard vs Coseno) en tiempo de ejecución sin alterar el cliente. |
| **API Gateway**    | `server.js`         | **Facade**    | Provee una interfaz simplificada y segura para el frontend, ocultando la complejidad del subsistema de backend.                    |
| **Controlador UI** | `main.js`           | **Mediator**  | Centraliza la comunicación compleja entre los módulos visuales (Chat, Telemetría, Logs) evitando el acoplamiento directo.          |
| **Bootstrapper**   | `indexador.js`      | **Module**    | Encapsula la lógica de inicialización y verificación de estado, protegiendo el scope global.                                       |

---

## 🧠 Algoritmo: "Texto Líquido"

El motor de búsqueda no realiza consultas literales simples. Ejecuta un pipeline de procesamiento de lenguaje natural (NLP) optimizado para latencia cero:

1. **Entrada:** Captura del lenguaje natural.
2. **Normalización Agresiva:** Eliminación de acentos, caracteres especiales y saneamiento `(Regex)`.
3. **Lematización & Stemming:** Reducción de palabras a su raíz léxica (Simulado).
4. **Lógica Difusa (Fuzzy):** Tolerancia a errores tipográficos leves.
5. **Filtrado (Colado):** Eliminación de _Stop Words_ (artículos, preposiciones) para obtener densidad semántica.
6. **Cálculo Vectorial:** Aplicación del **Índice de Jaccard** sobre los conjuntos de tokens.

$$J(A,B) = \frac{|A \cap B|}{|A \cup B|}$$

---

## 📂 Estructura del Proyecto

```text
/asistente_digital_app
│
├── 📂 1.0.frontend_app/           # [CAPA DE PRESENTACIÓN]
│   ├── server-ui.js               # Servidor Estático (Evita bloqueos CORS)
│   ├── index.html                 # Estructura Semántica (Sin lógica)
│   ├── indexador.js               # Bootstrapper (Module Pattern)
│   ├── main.js                    # Controlador UI (Mediator Pattern)
│   └── 📂 estilos/                # Arquitectura CSS Atómica
│       ├── navbar.css
│       ├── div.izquierdo.css
│       ├── div.centro.css
│       └── div.derecho.css
│
└── 📂 2.0.backend_app/            # [CAPA DE LÓGICA Y DATOS]
    ├── server.js                  # API Gateway (Facade Pattern)
    ├── loader.js                  # Gestor de Memoria (Singleton Pattern)
    ├── motor-busqueda.js          # Algoritmo (Strategy Pattern)
    └── db.json                    # Base de Datos Vectorial (Estructura DAG)
```
