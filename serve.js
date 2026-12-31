/* Lokale server.
   Gebruik:  node serve.js      (bouwt eerst, en toont de site dan op http://localhost:8768)
   Stoppen:  Ctrl+C */
const http = require('http');
const fs = require('fs');
const path = require('path');

require('./build.js');

const PORT = 8768;
const file = path.join(__dirname, 'dist', 'index.html');

http.createServer((req, res) => {
  if (!['/', '/index.html'].includes(req.url.split('?')[0])) { res.writeHead(404); return res.end('Niet gevonden'); }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(fs.readFileSync(file));
}).listen(PORT, () => console.log(`Site draait op http://localhost:${PORT}  (stoppen: Ctrl+C)`));
