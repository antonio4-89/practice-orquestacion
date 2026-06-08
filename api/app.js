const http = require('http');

const PORT = 3000;

const datos = {
  mensaje:      '¡Bienvenidos a su primera orquestación con Docker Compose!',
  descripcion:  'Esta respuesta viene de un contenedor Node.js corriendo junto a nginx.',
  autor:        'Luis Ángel Antonio Álvarez',
  version:      '1.0.0',
  tecnologias:  ['Docker', 'Docker Compose', 'Node.js', 'nginx'],
};

// ─── Headers comunes ───────────────────────────────────────────────────────
function setHeaders(res, status = 200) {
  res.writeHead(status, {
    'Content-Type':                'application/json',
    'Access-Control-Allow-Origin': '*',           // Permite llamadas desde el navegador
    'Access-Control-Allow-Methods':'GET, OPTIONS',
  });
}

// ─── Servidor ──────────────────────────────────────────────────────────────
const server = http.createServer((req, res) => {

  // Preflight CORS (navegadores modernos lo piden antes del GET)
  if (req.method === 'OPTIONS') {
    setHeaders(res, 204);
    res.end();
    return;
  }

  // GET /api/bienvenida — endpoint principal
  if (req.method === 'GET' && req.url === '/api/bienvenida') {
    setHeaders(res, 200);
    res.end(JSON.stringify({
      ...datos,
      timestamp: new Date().toLocaleString('es-MX', { timeZone: 'America/Mexico_City' }),
      uptime_segundos: Math.floor(process.uptime()),
    }, null, 2));
    return;
  }

  setHeaders(res, 404);
  res.end(JSON.stringify({ error: 'Ruta no encontrada' }));
});

server.listen(PORT, () => {
  console.log(` API corriendo en http://localhost:${PORT}`);
  console.log(` Endpoint disponible: GET /api/bienvenida`);
});
