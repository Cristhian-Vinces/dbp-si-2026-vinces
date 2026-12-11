const express = require('express');
const app = express();
const PORT = 3000;

app.get('/mensaje', (req, res) => {
    res.json({
        mensaje: 'Hola desde el servidor'
    });
});


app.get('/integrantes', (req, res) => {
    res.send('Práctica realizada por Cristhian Mathius Vinces y - Asignatura: Desarrollo basado en plataformas');
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
