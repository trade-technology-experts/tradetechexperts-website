'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const port = Number(process.env.PORT) || 3000;
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8'
};

function readOptional(file) {
  try {
    return fs.readFileSync(file);
  } catch {
    return null;
  }
}

// Literal paths so the published bundle includes the page, not only package.json.
const indexHtml =
  readOptional(path.join(__dirname, 'public', 'index.html')) ||
  readOptional(path.join(__dirname, 'index.html')) ||
  readOptional(path.join(__dirname, 'dist', 'index.html'));

const favicon =
  readOptional(path.join(__dirname, 'public', 'favicon.ico')) ||
  readOptional(path.join(__dirname, 'favicon.ico')) ||
  readOptional(path.join(__dirname, 'dist', 'favicon.ico'));

function contentRoot() {
  const candidates = [
    path.join(__dirname, 'public'),
    path.join(__dirname, 'dist'),
    __dirname,
    path.join(process.cwd(), 'public'),
    path.join(process.cwd(), 'dist'),
    process.cwd()
  ];
  for (const dir of candidates) {
    if (fs.existsSync(path.join(dir, 'index.html'))) return dir;
  }
  return path.join(__dirname, 'public');
}

const root = contentRoot();

function send(res, status, type, body) {
  if (res.headersSent || res.writableEnded) return;
  res.writeHead(status, { 'Content-Type': type });
  res.end(body);
}

function isUnsafePath(value) {
  return typeof value !== 'string' || value.length === 0 || value.length > 512 || value.includes('\0');
}

const server = http.createServer((req, res) => {
  let pathname;
  try {
    const url = new URL(req.url || '/', 'http://127.0.0.1');
    pathname = decodeURIComponent(url.pathname);
  } catch {
    send(res, 400, 'text/plain; charset=utf-8', 'Bad request');
    return;
  }

  let rel = pathname.replace(/^\/+/, '');
  if (rel === '' || rel.endsWith('/')) rel += 'index.html';
  if (isUnsafePath(rel)) {
    send(res, 400, 'text/plain; charset=utf-8', 'Bad request');
    return;
  }

  if (rel === 'index.html' && indexHtml) {
    send(res, 200, 'text/html; charset=utf-8', indexHtml);
    return;
  }
  if (rel === 'favicon.ico' && favicon) {
    send(res, 200, 'image/x-icon', favicon);
    return;
  }

  let file;
  try {
    file = path.resolve(root, rel);
    if (file.includes('\0')) {
      send(res, 400, 'text/plain; charset=utf-8', 'Bad request');
      return;
    }
    if (file !== root && !file.startsWith(root + path.sep)) {
      send(res, 403, 'text/plain; charset=utf-8', 'Forbidden');
      return;
    }
    const data = fs.readFileSync(file);
    const type = types[path.extname(file).toLowerCase()] || 'application/octet-stream';
    send(res, 200, type, data);
  } catch (err) {
    const missing = err && (err.code === 'ENOENT' || err.code === 'EISDIR' || err.code === 'ENOTDIR');
    send(res, missing ? 404 : 400, 'text/plain; charset=utf-8', missing ? 'Not found' : 'Bad request');
  }
});

process.on('uncaughtException', (err) => {
  console.error(err && err.code ? err.code : 'uncaughtException');
});
process.on('unhandledRejection', (err) => {
  console.error(err && err.code ? err.code : 'unhandledRejection');
});

server.listen(port, '0.0.0.0', () => {
  console.log(`listening on ${port}`);
});
