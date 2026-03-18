# 🚀 D365 CS Smart-Middleware Engine

![Dynamics 365](https://img.shields.io/badge/Dynamics%20365-Customer%20Service-blue?style=for-the-badge&logo=microsoft-dynamics-365)
![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED?style=for-the-badge&logo=docker)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=nodedotjs)
![AI/ML](https://img.shields.io/badge/AI-Sentiment%20Analysis-FF6F00?style=for-the-badge&logo=openai)

Este repositorio contiene un **Motor de Integración Inteligente (Middleware)** diseñado para extender las capacidades nativas de **Microsoft Dynamics 365 Customer Service** mediante una arquitectura desacoplada de microservicios y procesamiento de IA.

---

## 🎯 Objetivo del Proyecto
Demostrar la implementación de soluciones de grado empresarial, moviendo la lógica pesada fuera del CRM (desacoplamiento de Plugins C#) hacia un ecosistema escalable en Node.js que integra **Inteligencia Artificial** para la toma de decisiones automatizada.

## 🏗️ Arquitectura del Sistema
El sistema opera bajo un modelo de **Microservicios Orquestados** mediante Docker:

*   **Middleware API (Port 3000):** El orquestador central que recibe eventos de D365.
*   **AI Engine (Port 3001):** Microservicio dedicado al análisis de sentimiento y prioridad (NLP).
*   **Legacy ERP Mock (Port 8081):** Simulador de sistema externo para validación de clientes VIP.

---

## 🛠️ Stack Tecnológico
*   **Core:** Node.js + Express.
*   **IA:** Motor de Simulación NLP (Sentiment Analysis Engine).
*   **Infraestructura:** Docker & Docker Compose (Containerization).
*   **Calidad:** ESLint, SonarLint ready, y arquitectura orientada a servicios (SOA).

---

## 📁 Estructura del Repositorio
```text
d365-cs-middleware-engine/
├── src/
│   ├── integration-api/      # Orquestador (Middleware)
│   ├── ai-service/           # Microservicio de IA
│   ├── external-system-mock/ # Simulador de ERP Externo
│   └── web-resources/        # Scripts para formularios D365
├── infra/                    # Dockerfiles y Docker-Compose
├── tests/                    # Pruebas de integración
└── README.md

🚀 Despliegue Rápido (Docker)
Para levantar todo el ecosistema en tu máquina local:
# 1. Entrar a la carpeta de infraestructura
cd infra

# 2. Construir y levantar todos los servicios
docker-compose up --build

🧪 Pruebas de Integración (CURL)
Una vez que los contenedores estén corriendo, abre una terminal de PowerShell y ejecuta el siguiente comando para probar el flujo completo:

curl.exe -X POST http://localhost:3000/api/v1/process-case `
-H "Content-Type: application/json" `
-d '{\"caseId\": \"CAS-555\", \"description\": \"Error critico urgente en mi cuenta\", \"customerId\": \"YONTI-001\"}'

## 🧪 Pruebas de Integración (CURL con Seguridad)

El middleware está protegido. Para realizar pruebas, se debe incluir la `x-api-key` en el header:

```powershell
curl.exe -X POST http://localhost:3000/api/v1/process-case `
-H "Content-Type: application/json" `
-H "x-api-key: D365-SECURE-KEY-2026" `
-d '{\"caseId\": \"CAS-555\", \"description\": \"Error critico urgente\", \"customerId\": \"YONTI-001\"}'

🧐 Resultado esperado:
El sistema procesará la descripción con IA y devolverá una instrucción de enrutamiento:

{
  "success": true,
  "caseId": "CAS-555",
  "ai_insights": {
    "sentiment": "Negative",
    "priority": "High",
    "confidence": 0.85
  },
  "routing_instruction": "ESC-TECH-LEVEL-2"
}

🛠️ Troubleshooting & Notas Técnicas
Conflictos de Puertos: Si los puertos 3000, 3001 u 8081 están ocupados (por Laragon o Apache), el contenedor fallará. Asegúrate de liberarlos antes de iniciar.

Desacoplamiento: Esta arquitectura permite actualizar el modelo de IA o el ERP sin tocar una sola línea de código dentro de Dynamics 365, reduciendo el riesgo de tiempo de inactividad del CRM.

Seguridad: El archivo .env está excluido vía .gitignore. En producción, se recomienda el uso de Azure Key Vault.

Desarrollado por Yonti - Senior Backend & Solutions Architect