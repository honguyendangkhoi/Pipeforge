const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const rootDir = path.resolve(__dirname, '..');

test('Đủ 3 file nguồn trong thư mục src/', () => {
  for (const file of ['index.html', 'style.css', 'app.js']) {
    const filePath = path.join(rootDir, 'src', file);
    assert.equal(fs.existsSync(filePath), true, `Thiếu file src/${file}`);
  }
});

test('src/index.html có thẻ <title> và placeholder __BUILD_VERSION__', () => {
  const html = fs.readFileSync(path.join(rootDir, 'src', 'index.html'), 'utf8');
  assert.ok(html.includes('<title>'), 'Thiếu thẻ <title>');
  assert.ok(html.includes('__BUILD_VERSION__'), 'Thiếu __BUILD_VERSION__');
});
