const fs = require('fs');
const assert = require('assert');
const path = require('path');

const requiredFiles = ['index.html', 'style.css', 'app.js'];

for (const file of requiredFiles) {
  const filePath = path.join(__dirname, 'src', file);
  assert.ok(fs.existsSync(filePath), `Thiếu file bắt buộc: src/${file}`);
}

const html = fs.readFileSync(path.join(__dirname, 'src', 'index.html'), 'utf8');
assert.ok(html.includes('<title>'), 'index.html thiếu thẻ <title>');
assert.ok(html.includes('__BUILD_VERSION__'), 'index.html thiếu placeholder __BUILD_VERSION__');

console.log('✅ Tất cả unit test cơ bản đều PASS!');