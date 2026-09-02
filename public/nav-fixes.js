(() => {
  const sectionIds = ['home', 'residencial', 'interiores', 'comercial', 'sobre', 'contato'];
  let scheduled = false;

  const updateActiveItem = () => {
    scheduled = false;
    const marker = window.innerHeight * 0.45;
    let activeId = sectionIds[0];

    for (const id of sectionIds) {
      const section = document.getElementById(id);
      if (!section) continue;
      const bounds = section.getBoundingClientRect();
      if (bounds.top <= marker) activeId = id;
      if (bounds.top <= marker && bounds.bottom > marker) break;
    }

    document.querySelectorAll('.nav-shell nav a[href^="#"]').forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
    });
  };

  const scheduleUpdate = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(updateActiveItem);
  };

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('load', scheduleUpdate);
  document.addEventListener('DOMContentLoaded', scheduleUpdate);
  setTimeout(scheduleUpdate, 300);
})();
