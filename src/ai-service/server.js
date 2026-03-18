const express = require('express');
const app = express();

// Middleware para parsear JSON
app.use(express.json());

/**
 * RUTA DE SALUD (Health Check)
 * Fundamental para que Docker y Azure sepan que el contenedor está vivo.
 */
app.get('/health', (req, res) => {
    res.status(200).json({ status: "UP", service: "D365-AI-Sentiment-Engine" });
});

/**
 * SERVICIO DE ANÁLISIS DE SENTIMIENTO (Mock AI)
 * Simula el procesamiento de lenguaje natural (NLP) para tickets de Dynamics 365.
 */
app.post('/analyze-sentiment', (req, res) => {
    try {
        const { text } = req.body;

        // Validación de entrada
        if (!text || typeof text !== 'string') {
            return res.status(400).json({
                error: "Invalid input",
                message: "Se requiere un campo 'text' válido para el análisis."
            });
        }

        let sentiment = 'Neutral';
        let priority = 'Normal';
        let confidenceScore = (Math.random() * (0.99 - 0.70) + 0.70).toFixed(2); // Score entre 0.70 y 0.99

        const content = text.toLowerCase();

        // Lógica de Clasificación (Simulando un modelo de ML)
        if (content.includes('urgente') || content.includes('error') || content.includes('fallo') || content.includes('problema')) {
            sentiment = 'Negative';
            priority = 'High';
        } else if (content.includes('gracias') || content.includes('excelente') || content.includes('buen') || content.includes('perfecto')) {
            sentiment = 'Positive';
            priority = 'Low';
        }

        console.log(`[AI-LOG] Analysis complete: [${sentiment}] Priority: [${priority}] Confidence: ${confidenceScore}`);

        // Respuesta estructurada para ser consumida por el Middleware
        res.status(200).json({
            analysisId: `AI-${Date.now()}`,
            sentiment: sentiment,
            suggestedPriority: priority,
            confidence: parseFloat(confidenceScore),
            timestamp: new Date().toISOString(),
            provider: "Internal-ML-Engine"
        });

    } catch (error) {
        console.error("[AI-ERROR]", error);
        res.status(500).json({ error: "Internal AI Engine Error" });
    }
});

// Configuración del puerto
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`
    =============================================
    🚀 AI Sentiment Service Running
    📍 Port: ${PORT}
    🛠️ Ready for D365 Integration
    =============================================
    `);
});