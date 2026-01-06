// Importamos los módulos necesarios
const http = require('http');
const fs = require('fs');
const path = require('path');

// Definimos el puerto en el que correrá el servidor
const port = 3000;

// Creamos el servidor
const server = http.createServer((req, res) => {
  // Definimos la ruta del archivo solicitado
  const filePath = path.join(__dirname, req.url === '/' ? 'FNAF.html' : req.url);

  // Determinamos el tipo de contenido dependiendo de la extensión del archivo
  const extname = path.extname(filePath);
  let contentType = 'text/html'; // Por defecto, si es HTML

  // Añadimos soporte para fuentes .ttf
  switch (extname) {
    case '.js':
      contentType = 'application/javascript';
      break;
    case '.css':
      contentType = 'text/css';
      break;
    case '.ttf':
      contentType = 'font/ttf';
      break;
    case '.jpg':
    case '.jpeg':
      contentType = 'image/jpeg';
      break;
    case '.png':
      contentType = 'image/png';
      break;
    case '.gif':
      contentType = 'image/gif';
      break;
    case '.json':
      contentType = 'application/json';
      break;
    case '.txt':
      contentType = 'text/plain';
      break;
    default:
      contentType = 'text/html';
      break;
  }

  // Leemos el archivo solicitado
  fs.readFile(filePath, (err, data) => {
    if (err) {
      // Si ocurre un error (archivo no encontrado)
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Página no encontrada');
      return;
    }

    // Respondemos con el archivo correspondiente y su tipo de contenido
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
});

// El servidor escucha en el puerto especificado
server.listen(port, () => {
  console.log(`Servidor web escuchando en http://localhost:${port}`);
});
