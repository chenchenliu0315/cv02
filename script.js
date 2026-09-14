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
    <article class="project-card project-${project.color} ${index % 2 ? 'project-offset' : ''}">
      <a class="project-image" href="mailto:${data.email}?subject=${encodeURIComponent(`想了解 ${project.title} 项目`)}" aria-label="查看${project.title}项目">
        <img src="${project.image}" alt="${project.title}项目配图" loading="lazy"><span class="project-number">${project.number}</span><span class="view-project">查看项目 ↗</span>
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
  }), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
}

setContent();
renderSkills();
renderProjects();
renderNotes();
setupFilters();
setupTheme();
setupReveal();
document.getElementById('year').textContent = new Date().getFullYear();
