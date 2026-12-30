const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? '×' : '☰';
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  if (menuButton) menuButton.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('contactForm')?.addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = Object.fromEntries(new FormData(form).entries());
  const feedback = document.getElementById('formFeedback');
  if (!data.name.trim() || !data.phone.trim()) {
    feedback.textContent = 'يرجى إدخال الاسم ورقم الهاتف.';
    return;
  }
  const text = [
    'طلب جديد من موقع الشركة',
    'الاسم: ' + data.name.trim(),
    'الهاتف: ' + data.phone.trim(),
    'الصفة: ' + data.type,
    'الولاية / المنطقة: ' + data.location,
    'نوع الطلب: ' + data.subject,
    'التفاصيل: ' + data.message
  ].join('\n');
  const number = event.submitter?.dataset.wa || '249912318773';
  feedback.textContent = 'جارٍ فتح واتساب. اضغط زر الإرسال هناك لإتمام الطلب.';
  window.location.href = 'https://wa.me/' + number + '?text=' + encodeURIComponent(text);
});
