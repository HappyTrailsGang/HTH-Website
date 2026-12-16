import { access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import express from 'express';

const publicDirectory = fileURLToPath(new URL('./dist/', import.meta.url));

try {
  await access(new URL('./dist/index.html', import.meta.url));
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
  console.error('Run npm run build before starting Express.');
  process.exit(1);
}

const app = express();
const port = Number(process.env.PORT ?? 3000);

app.disable('x-powered-by');
app.use(express.static(publicDirectory));

const server = app.listen(port, '127.0.0.1');
server.once('listening', () => {
  console.log(`Happy Trails Hiking is available at http://127.0.0.1:${server.address().port}`);
});
