const items = document.querySelectorAll('.timeline-item');

window.addEventListener('scroll', () => {
  items.forEach(item => {
    const rect = item.getBoundingClientRect().top;
    if (rect < window.innerHeight - 100) {
      item.classList.add('show');
    }
  });
});

document.querySelectorAll('.navbar a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();

    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
