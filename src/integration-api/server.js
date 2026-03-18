const express = require('express');
const axios = require('axios'); // Necesario para hablar con el servicio de IA
const app = express();
const PORT = 3000;

// Middleware para procesar JSON de Dynamics 365
app.use(express.json());

// Definimos una clave simple (En prod iría en un .env)
const API_KEY = "D365-SECURE-KEY-2026";

// Middleware de seguridad
app.use((req, res, next) => {
    const clientKey = req.headers['x-api-key'];
    if (clientKey && clientKey === API_KEY) {
        next(); // La clave es correcta, adelante
    } else {
        res.status(401).json({ error: "No autorizado. Falta x-api-key válida." });
    }
});

/**
 * RUTA BASE: Verificación de estado del Middleware
 */
app.get('/', (req, res) => {
    res.json({
        message: "D365 Middleware API is running",
        status: "Online",
        version: "1.1.0",
        features: ["AI Sentiment Analysis", "Case Routing"]
    });
});

/**
 * RUTA CRÍTICA: Procesar Caso de Dynamics 365
 * Recibe un ticket, lo analiza con IA y devuelve prioridad/sentimiento.
 */
app.post('/api/v1/process-case', async(req, res) => {
    const { caseId, description, customerId } = req.body;

    console.log(`[MIDDLEWARE] Procesando caso: ${caseId} para cliente: ${customerId}`);

    try {
        // 1. LLAMADA AL MICROSERVICIO DE IA (Docker Internal Network)
        // Usamos el nombre del servicio 'ai-service' definido en docker-compose
        const aiResponse = await axios.post('http://ai-service:3001/analyze-sentiment', {
            text: description || ""
        });

        const aiData = aiResponse.data;

        // 2. LÓGICA DE NEGOCIO (Orquestación)
        // Aquí podrías decidir si enviar un correo, crear una alerta en Teams, etc.
        const responsePayload = {
            success: true,
            caseId: caseId,
            integrationTimestamp: new Date().toISOString(),
            ai_insights: {
                sentiment: aiData.sentiment,
                priority: aiData.suggestedPriority,
                confidence: aiData.confidence
            },
            routing_instruction: aiData.suggestedPriority === 'High' ? 'ESC-TECH-LEVEL-2' : 'STD-QUEUE'
        };

        console.log(`[MIDDLEWARE] Análisis completado para ${caseId}. Sentimiento: ${aiData.sentiment}`);

        res.status(200).json(responsePayload);

    } catch (error) {
        console.error("[MIDDLEWARE-ERROR] Error al contactar con el AI Engine:", error.message);

        // Fallback: Si la IA falla, devolvemos una respuesta segura (degradación elegante)
        res.status(502).json({
            success: false,
            message: "Error en el motor de IA, usando prioridad por defecto.",
            defaultPriority: "Normal"
        });
    }
});

app.listen(PORT, () => {
    console.log(`
    =============================================
    ✅ D365 INTEGRATION MIDDLEWARE READY
    📍 Puerto: ${PORT}
    🤖 AI Link: http://ai-service:3001
    =============================================
    `);
});