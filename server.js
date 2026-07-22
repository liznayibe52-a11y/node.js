const http = require('http');

// Puerto del servidor
const PORT = 3000;

// Datos simulados
const usuariosSimulados = [
  { id: 1, nombre: "Ana Gómez", rol: "Administrador", estado: "Activo" },
  { id: 2, nombre: "Carlos Pérez", rol: "Cliente", estado: "Inactivo" },
  { id: 3, nombre: "Maria Solano", rol: "Cliente", estado: "Activo" }
];

// Crear servidor
const server = http.createServer((req, res) => {

  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');

  if (req.url === '/api/usuarios' && req.method === 'GET') {

    res.writeHead(200);

    res.end(JSON.stringify({
      ok: true,
      mensaje: "Lista de usuarios obtenida exitosamente",
      data: usuariosSimulados
    }));

  } else if (req.url === '/api/estado' && req.method === 'GET') {

    res.writeHead(200);

    res.end(JSON.stringify({
      ok: true,
      servicio: "Backend ADSO Server",
      estado: "En línea",
      timestamp: new Date()
    }));

  } else {

    res.writeHead(404);

    res.end(JSON.stringify({
      ok: false,
      error: "Recurso no encontrado (404)"
    }));

  }

});

// Iniciar servidor
server.listen(PORT, () => {
  console.log("=================================");
  console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
  console.log(`📌 Ruta de prueba 1: http://localhost:${PORT}/api/usuarios`);
  console.log(`📌 Ruta de prueba 2: http://localhost:${PORT}/api/estado`);
  console.log("=================================");
});