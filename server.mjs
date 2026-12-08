import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { handler } from './dist/server/entry.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDir = path.join(__dirname, 'dist', 'client');
const uploadsDir = path.join(__dirname, 'public', 'uploads');

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

function tryServeStatic(reqPath, res) {
  const safePath = path.posix.normalize(reqPath).replace(/^(\.\.(\/|\\|$))+/, '');
  const candidates = [
    path.join(clientDir, safePath),
    path.join(uploadsDir, safePath.replace(/^\/uploads\/?/, '')),
  ];

  for (const fullPath of candidates) {
    if (
      (fullPath.startsWith(clientDir) || fullPath.startsWith(uploadsDir)) &&
      fs.existsSync(fullPath) &&
      fs.statSync(fullPath).isFile()
    ) {
      const ext = path.extname(fullPath).toLowerCase();
      res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
      fs.createReadStream(fullPath).pipe(res);
      return true;
    }
  }
  return false;
}

const port = Number(process.env.PORT || 4321);
const host = process.env.HOST || '127.0.0.1';

const server = http.createServer(async (req, res) => {
  try {
    const reqUrl = new URL(req.url || '/', `http://${req.headers.host || '127.0.0.1'}`);
    if (req.method === 'GET' || req.method === 'HEAD') {
      if (tryServeStatic(reqUrl.pathname, res)) {
        return;
      }
    }
    await handler(req, res);
  } catch (err) {
    console.error(err);
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Internal Server Error');
    }
  }
});

server.listen(port, host, () => {
  console.log(`SeminarKu Astro server listening on http://${host}:${port}`);
});
