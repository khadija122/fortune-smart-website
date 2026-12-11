document.getElementById('year').textContent = new Date().getFullYear();
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 10);
});
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
hamburger.addEventListener('click', () => nav.classList.toggle('open'));
document.querySelectorAll('.nav-link, .footer-links a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});
const sections = ['home','about','services','products','contact'];
window.addEventListener('scroll', () => {
  let current = 'home';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= 120) current = id;
  });
  document.querySelectorAll('.nav-link').forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
});
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
const form = document.getElementById('enquiryForm');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  let valid = true;
  const check = (id, ok, msg) => {
    const input = document.getElementById(id);
    const err = input.closest('.field').querySelector('.error');
    err.textContent = ok ? '' : msg;
    if (!ok) valid = false;
  };
  check('fullName', document.getElementById('fullName').value.trim() !== '', 'Please enter your full name.');
  check('companyName', document.getElementById('companyName').value.trim() !== '', 'Please enter your company name.');
  const email = document.getElementById('email').value.trim();
  check('email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), 'Please enter a valid email address, e.g. name@company.co.uk.');
  const phone = document.getElementById('phone').value.trim();
  check('phone', !phone || phone.replace(/[\s+()-]/g,'').length >= 7, 'Please enter a valid phone number, or leave this blank.');
  check('enquiryType', document.getElementById('enquiryType').value !== '', 'Please choose an enquiry type.');
  check('message', document.getElementById('message').value.trim().length >= 20, 'Please tell us a little more (at least 20 characters).');
  const agree = document.getElementById('agree');
  const agreeErr = agree.closest('.field').querySelector('.error');
  if (!agree.checked) { agreeErr.textContent = 'Please confirm you agree to us using your details to respond.'; valid = false; } else agreeErr.textContent = '';
  if (!valid) return;
  const btn = document.getElementById('submitBtn');
  const msgBox = document.getElementById('formMsg');
  btn.textContent = 'Sending…'; btn.disabled = true;
  try { throw new Error('Email service not connected yet'); } catch (err) {
    msgBox.textContent = 'Sorry, something went wrong and your enquiry was not sent. Please try again.';
    msgBox.className = 'error-msg';
    btn.textContent = 'Send Enquiry'; btn.disabled = false;
  }
});