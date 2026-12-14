// Importamos la librería Express
const express = require('express');
const morgan = require('morgan'); // ¡NUEVO! Librería de logging
// Importamos nuestras funciones de la calculadora
const { sumar, restar, multiplicar, dividir } = require('./calculadora');

// Creamos la aplicación de Express
const app = express();
// Definimos el puerto. Render nos lo dará en una variable de entorno,
// si no, usamos el 3000 para local.
const PORT = process.env.PORT || 3000;

// --- MIDDLEWARES ---
// Usamos 'morgan' con el formato 'combined' (estándar Apache).
// Esto registrará automáticamente: IP, fecha, método, URL, estado, user-agent.
app.use(morgan('combined'));

// --- RUTAS DE MONITORIZACIÓN (Criterio e) ---
app.get('/health', (req, res) => {
  res.json({
    status: 'UP',
    timestamp: new Date(),
    uptime: process.uptime() // Segundos que lleva encendido el servidor
  });
});

// Definimos una ruta "Home" (/)
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
      <head>
        <meta charset="UTF-8" />
        <title>Calculadora CI/CD</title>
        <style>
          body { font-family: system-ui, sans-serif; max-width: 640px; margin: 3rem auto; padding: 0 1rem; line-height: 1.6; color: #1f2937; }
          h1 { color: #0f172a; }
          ul { padding-left: 1.25rem; }
          code { background: #f3f4f6; padding: 0.15rem 0.35rem; border-radius: 4px; }
        </style>
      </head>
      <body>
        <h1>¡Bienvenido a la Calculadora CI/CD!</h1>
        <p>Desplegado automáticamente con GitHub Actions, GitHub Packages y Render.</p>
        <h2>Rutas disponibles</h2>
        <ul>
          <li><a href="/sumar?a=5&b=3"><code>/sumar?a=5&b=3</code></a></li>
          <li><a href="/restar?a=10&b=4"><code>/restar?a=10&b=4</code></a></li>
          <li><a href="/multiplicar?a=6&b=7"><code>/multiplicar?a=6&b=7</code></a></li>
          <li><a href="/dividir?a=20&b=4"><code>/dividir?a=20&b=4</code></a></li>
          <li><a href="/health"><code>/health</code></a></li>
        </ul>
      </body>
    </html>
  `);
});

// Definimos una ruta para sumar
app.get('/sumar', (req, res) => {
  // Obtenemos 'a' y 'b' de la URL (query parameters)
  const a = parseFloat(req.query.a);
  const b = parseFloat(req.query.b);
  
  if (isNaN(a) || isNaN(b)) {
    return res.status(400).send('Error: "a" y "b" deben ser números.');
  }

  const resultado = sumar(a, b);
  res.send(`El resultado de sumar ${a} + ${b} es ${resultado}`);
});

// Definimos una ruta para restar
app.get('/restar', (req, res) => {
  const a = parseFloat(req.query.a);
  const b = parseFloat(req.query.b);

  if (isNaN(a) || isNaN(b)) {
    return res.status(400).send('Error: "a" y "b" deben ser números.');
  }
  
  const resultado = restar(a, b);
  res.send(`El resultado de restar ${a} - ${b} es ${resultado}`);
});

// Definimos una ruta para multiplicar
app.get('/multiplicar', (req, res) => {
  const a = parseFloat(req.query.a);
  const b = parseFloat(req.query.b);

  if (isNaN(a) || isNaN(b)) {
    return res.status(400).send('Error: "a" y "b" deben ser números.');
  }
  
  const resultado = multiplicar(a, b);
  res.send(`El resultado de multipliar ${a} * ${b} es ${resultado}`);
});

// Definimos una ruta para dividir
app.get('/dividir', (req, res) => {
  const a = parseFloat(req.query.a);
  const b = parseFloat(req.query.b);

  if (isNaN(a) || isNaN(b)) {
    return res.status(400).send('Error: "a" y "b" deben ser números.');
  }
  
  const resultado = dividir(a, b);
  res.send(`El resultado de dividir ${a} / ${b} es ${resultado}`);
});

// Definimos una ruta "mensaje" (/)
app.get('/mensaje', (req, res) => {
  res.send('Este es un mensaje de prueba 2.');
});

// Ponemos el servidor a "escuchar" en el puerto definido
app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});