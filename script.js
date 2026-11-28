(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  menuButton?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  }));

  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  }), { threshold: 0.12 });
  document.querySelectorAll('.reveal, .timeline-item, .capability-card').forEach(item => {
    item.classList.add('reveal');
    revealObserver.observe(item);
  });

  const scene = document.querySelector('.hero-visual');
  const orbitalScene = document.querySelector('#orbitalScene');
  if (scene && orbitalScene && matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    scene.addEventListener('pointermove', event => {
      const box = scene.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      orbitalScene.style.transform = `rotateY(${x * 7}deg) rotateX(${y * -6}deg)`;
    });
    scene.addEventListener('pointerleave', () => orbitalScene.style.transform = '');
  }

  // Keep all reveal effects visible when IntersectionObserver is unavailable.
  if (!('IntersectionObserver' in window)) document.querySelectorAll('.reveal').forEach(item => item.classList.add('is-visible'));
})();
