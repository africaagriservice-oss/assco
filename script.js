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
  feedback.textContent = 'تم التحقق من البيانات في هذه النسخة التجريبية. يلزم ربط النموذج بخادم الشركة لتسليم الطلب فعلياً.';
  form.reset();
});
