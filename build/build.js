const fs = require('node:fs');
const path = require('node:path');

const rootDir = path.resolve(__dirname, '..');
const srcDir = path.join(rootDir, 'src');
const outDir = path.join(rootDir, 'dist');

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

const version = process.env.CI_COMMIT_SHORT_SHA || 'local-dev';
const buildTime = new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC';

for (const file of fs.readdirSync(srcDir)) {
  const srcPath = path.join(srcDir, file);
  if (fs.statSync(srcPath).isDirectory()) continue;

  let content = fs.readFileSync(srcPath, 'utf8');
  if (file === 'index.html') {
    content = content
      .replace(/__BUILD_VERSION__/g, version)
      .replace(/__BUILD_TIME__/g, buildTime);
  }
  fs.writeFileSync(path.join(outDir, file), content, 'utf8');
}

console.log(`Build xong -> dist/ | Version: ${version} | Time: ${buildTime}`);
