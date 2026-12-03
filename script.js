const data = portfolioData;

function setContent() {
  document.querySelectorAll('[data-content]').forEach((element) => {
    const key = element.dataset.content;
    if (key === 'email') {
      element.textContent = data.email;
      element.href = `mailto:${data.email}`;
    } else if (key === 'resumeLink') {
      element.href = data.resumeLink;
    } else if (data[key]) {
      element.textContent = data[key];
    }
  });
}

function renderSkills() {
  document.getElementById('skill-list').innerHTML = data.skills.map((skill) => `
    <div class="skill-item"><span class="skill-number">${skill.level}</span><div><strong>${skill.name}</strong><span>${skill.detail}</span></div><span class="skill-arrow">↗</span></div>
  `).join('');
}

function renderProjects(filter = 'all') {
  const projects = filter === 'all' ? data.projects : data.projects.filter((project) => project.type === filter);
  document.getElementById('project-grid').innerHTML = projects.map((project, index) => `
    <article class="project-card reveal project-${project.color} ${index % 2 ? 'project-offset' : ''}">
      <a class="project-image" href="${project.color === 'orange' ? 'city.html' : `mailto:${data.email}?subject=${encodeURIComponent(`想了解 ${project.title} 项目`)}`}" aria-label="查看${project.title}项目">
        <img src="${project.image}" alt="${project.title}项目配图"><span class="project-number">${project.number}</span><span class="view-project">查看项目 ↗</span>
      </a>
      <div class="project-info"><div><p class="project-type">${project.type} · ${project.year}</p><h3>${project.title}</h3><p>${project.description}</p></div><span class="project-tag">${project.type}</span></div>
    </article>
  `).join('');
}

function renderNotes() {
  document.getElementById('notes-grid').innerHTML = data.notes.map((note) => `
    <a class="note-card note-${note.color}" href="mailto:${data.email}?subject=${encodeURIComponent(note.title)}"><div class="note-top"><span>${note.category}</span><span>${note.date}</span></div><h3>${note.title}</h3><span class="note-read">阅读这篇 <b>↗</b></span></a>
  `).join('');
}

function setupFilters() {
  const counts = { all: data.projects.length };
  data.projects.forEach((project) => { counts[project.type] = (counts[project.type] || 0) + 1; });
  document.querySelectorAll('[data-count]').forEach((element) => { element.textContent = `(${counts[element.dataset.count] || 0})`; });
  document.querySelectorAll('.filter-button').forEach((button) => button.addEventListener('click', () => {
    document.querySelectorAll('.filter-button').forEach((item) => item.classList.remove('is-active'));
    button.classList.add('is-active');
    renderProjects(button.dataset.filter);
  }));
}

function setupTheme() {
  const toggle = document.querySelector('.theme-toggle');
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'dark') document.body.classList.add('dark-mode');
  toggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('portfolio-theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
  });
}

function setupReveal() {
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.2 });
  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
}

function setupCoin() {
  const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  const isMobile = window.innerWidth <= 760;
  if (isReduced || isTouch || isMobile) return;

  const coin = document.createElement('div');
  coin.className = 'pointer-coin';
  coin.setAttribute('aria-hidden', 'true');
  document.body.appendChild(coin);

  const scatteredCoins = document.createElement('div');
  scatteredCoins.className = 'scattered-coins';
  scatteredCoins.setAttribute('aria-hidden', 'true');
  [
    ['coin-pink', '12%', '19%', '26px'],
    ['coin-purple', '87%', '28%', '38px'],
    ['coin-gold', '8%', '58%', '30px'],
    ['coin-blue', '92%', '64%', '24px'],
    ['coin-coral', '18%', '86%', '42px'],
    ['coin-lilac', '78%', '88%', '28px']
  ].forEach(([color, left, top, size], index) => {
    const scatteredCoin = document.createElement('span');
    scatteredCoin.className = `scattered-coin ${color}`;
    scatteredCoin.style.setProperty('--coin-left', left);
    scatteredCoin.style.setProperty('--coin-top', top);
    scatteredCoin.style.setProperty('--coin-size', size);
    scatteredCoin.style.setProperty('--coin-delay', `${index * -0.7}s`);
    scatteredCoins.appendChild(scatteredCoin);
  });
  document.body.appendChild(scatteredCoins);

  let targetX = -60;
  let targetY = -60;
  let currentX = targetX;
  let currentY = targetY;
  let frame = null;
  const render = () => {
    currentX += (targetX - currentX) * 0.14;
    currentY += (targetY - currentY) * 0.14;
    coin.style.setProperty('--coin-x', `${currentX}px`);
    coin.style.setProperty('--coin-y', `${currentY}px`);
    frame = requestAnimationFrame(render);
  };
  const setTarget = (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    coin.classList.add('is-visible');
  };
  const setInteractive = (event) => {
    const target = event.target.closest('a, button, summary, .project-card, .note-card');
    if (target) {
      coin.classList.add('is-target');
      coin.classList.toggle('is-card-target', Boolean(target.closest('.project-card, .note-card')));
    }
  };
  const clearInteractive = (event) => {
    if (!event.relatedTarget || !event.relatedTarget.closest?.('a, button, summary, .project-card, .note-card')) coin.classList.remove('is-target', 'is-card-target');
  };
  document.addEventListener('mousemove', setTarget, { passive: true });
  document.addEventListener('mouseover', setInteractive);
  document.addEventListener('mouseout', clearInteractive);
  document.addEventListener('mousedown', (event) => {
    if (event.target.closest('a, button, summary, .project-card, .note-card')) {
      coin.classList.remove('is-clicked');
      void coin.offsetWidth;
      coin.classList.add('is-clicked');
    }
  });
  document.documentElement.addEventListener('mouseleave', () => coin.classList.remove('is-visible'));
  document.documentElement.addEventListener('mouseenter', () => coin.classList.add('is-visible'));
  frame = requestAnimationFrame(render);
  window.addEventListener('beforeunload', () => cancelAnimationFrame(frame), { once: true });
}

function setupAccordion() {
  document.querySelectorAll('.faq-item').forEach((item) => item.addEventListener('toggle', () => {
    if (!item.open) return;
    document.querySelectorAll('.faq-item').forEach((other) => { if (other !== item) other.open = false; });
  }));
}

function setupDrawer() {
  const toggle = document.querySelector('.menu-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  const backdrop = document.querySelector('.menu-backdrop');
  const close = () => { drawer.classList.remove('is-open'); backdrop.classList.remove('is-visible'); toggle.setAttribute('aria-expanded', 'false'); drawer.setAttribute('aria-hidden', 'true'); setTimeout(() => { backdrop.hidden = true; }, 250); };
  const open = () => { backdrop.hidden = false; requestAnimationFrame(() => { drawer.classList.add('is-open'); backdrop.classList.add('is-visible'); }); toggle.setAttribute('aria-expanded', 'true'); drawer.setAttribute('aria-hidden', 'false'); };
  toggle.addEventListener('click', () => drawer.classList.contains('is-open') ? close() : open());
  backdrop.addEventListener('click', close);
  document.querySelector('.drawer-close').addEventListener('click', close);
  drawer.querySelectorAll('a').forEach((link) => link.addEventListener('click', close));
}

function setupContactModal() {
  const modal = document.querySelector('.contact-modal');
  const close = () => { modal.classList.remove('is-visible'); setTimeout(() => { modal.hidden = true; }, 250); };
  document.querySelectorAll('.text-link, .photo-label').forEach((trigger) => {
    if (trigger.tagName === 'A' && trigger.getAttribute('href')?.startsWith('#')) return;
    trigger.addEventListener('click', (event) => { if (trigger.classList.contains('text-link')) event.preventDefault(); modal.hidden = false; requestAnimationFrame(() => modal.classList.add('is-visible')); });
  });
  document.querySelector('.modal-close').addEventListener('click', close);
  modal.addEventListener('click', (event) => { if (event.target === modal) close(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && !modal.hidden) close(); });
}

setContent();
renderSkills();
renderProjects();
renderNotes();
setupFilters();
setupTheme();
setupReveal();
setupAccordion();
setupDrawer();
setupContactModal();
setupCoin();
document.getElementById('year').textContent = new Date().getFullYear();
