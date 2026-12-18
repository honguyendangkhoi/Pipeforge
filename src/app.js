const themeToggle = document.getElementById('themeToggle');
const pingBtn = document.getElementById('pingBtn');
const toast = document.getElementById('toast');

let clickCount = 0;

themeToggle.addEventListener('click', () => {
  const isLight = document.body.classList.toggle('light');
  themeToggle.textContent = isLight ? '🌙 Tối' : '☀️ Sáng';
});

pingBtn.addEventListener('click', () => {
  clickCount += 1;
  const now = new Date().toLocaleTimeString('vi-VN');
  toast.textContent = `✅ Web chạy mượt! Đã bấm test ${clickCount} lần (lúc ${now})`;
});