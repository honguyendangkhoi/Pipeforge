const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');
const outDir = path.join(__dirname, 'public');

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

// Lấy mã commit từ biến môi trường có sẵn của GitLab CI
const version = process.env.CI_COMMIT_SHORT_SHA || 'local-dev';
const buildTime = new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC';

for (const file of fs.readdirSync(srcDir)) {
  let content = fs.readFileSync(path.join(srcDir, file), 'utf8');
  if (file === 'index.html') {
    content = content
      .replace(/__BUILD_VERSION__/g, version)
      .replace(/__BUILD_TIME__/g, buildTime);
  }
  fs.writeFileSync(path.join(outDir, file), content);
}

console.log(`✅ Build xong ra thư mục public/ | Version: ${version} | Time: ${buildTime}`);