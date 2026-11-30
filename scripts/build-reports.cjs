const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
for (const year of ['2024', '2025']) {
  const source = path.join(root, 'reports', year);
  const vite = path.join(source, 'node_modules', 'vite', 'bin', 'vite.js');
  if (!fs.existsSync(vite)) {
    throw new Error(`Instala las dependencias primero: cd reports/${year} && npm ci`);
  }
  execFileSync(process.execPath, [vite, 'build'], { cwd: source, stdio: 'inherit' });
  const destination = path.join(root, 'public', 'informes', year);
  // Fixed year paths inside public/informes only; replace stale generated assets.
  fs.rmSync(destination, { recursive: true, force: true });
  fs.cpSync(path.join(source, 'dist'), destination, { recursive: true });
}
