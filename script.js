const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', open);
  });
}

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => navLinks?.classList.remove('open'));
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

document.querySelectorAll('[data-count]').forEach((counter) => {
  const target = Number(counter.dataset.count);
  const suffix = counter.dataset.suffix || '';
  let current = 0;
  const update = () => {
    current += Math.max(1, Math.ceil(target / 35));
    counter.textContent = `${Math.min(current, target)}${suffix}`;
    if (current < target) requestAnimationFrame(update);
  };
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) { update(); observer.disconnect(); }
  });
  observer.observe(counter);
});

document.querySelectorAll('.ward').forEach((ward) => {
  ward.addEventListener('click', () => {
    document.querySelectorAll('.ward').forEach((item) => item.classList.remove('selected'));
    ward.classList.add('selected');
    const detail = document.querySelector('#ward-detail');
    if (detail) detail.textContent = `${ward.dataset.ward} serves the ${ward.dataset.area} community. Select another ward to explore the council's nine-ward footprint.`;
  });
});

const form = document.querySelector('.form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    form.reset();
    const message = form.querySelector('.form-message');
    if (message) message.textContent = 'Thank you. Your message is ready for the council communications desk.';
  });
}
