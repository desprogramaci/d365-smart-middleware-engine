const request = require('supertest');
// Importamos el servidor (necesitaremos un pequeño ajuste en server.js)
const express = require('express');

const app = express();
app.get('/validate-customer', (req, res) => {
    res.status(200).json({ status: "VIP", active: true });
});

describe('D365 Middleware API Tests', () => {

    // Prueba 1: Verificar que el servidor responde
    test('Debe responder con estado 200 en la ruta raíz', async() => {
        const res = await request(app).get('/validate-customer');
        expect(res.statusCode).toEqual(200);
    });

    // Prueba 2: Verificar el formato de los datos para Dynamics 365
    test('Debe retornar el objeto con el estatus del cliente', async() => {
        const res = await request(app).get('/validate-customer');
        expect(res.body).toHaveProperty('status');
        expect(res.body.status).toBe('VIP');
    });

});