// 脚本区：管理探索状态、地图卡片和详情弹窗。
const cards = portfolioData.explorationCards;
const cardGrid = document.getElementById('atlas-grid-map');
const cardDialog = document.querySelector('.atlas-card-dialog');
const resumeDialog = document.getElementById('atlas-resume-dialog');
const projectGrid = cardDialog.querySelector('.atlas-dialog-project-grid');
const exploredCards = new Set();
const cardButtons = [];
let activeCardIndex = 0;
let resumeHasBeenShown = false;

// 探索进度
function updateProgress() {
  const total = cards.length;
  const explored = exploredCards.size;
  const progressBar = document.querySelector('.atlas-progress-track');
  document.querySelector('.atlas-progress-current').textContent = String(explored);
  document.querySelector('.atlas-progress-fill').style.transform = `scaleX(${explored / total})`;
  progressBar.setAttribute('aria-valuenow', String(explored));
  progressBar.setAttribute('aria-valuetext', `${explored} / ${total}`);
  document.querySelector('.atlas-explored-summary b').textContent = String(explored);
}

function markExplored(index) {
  if (exploredCards.has(index)) return;

  exploredCards.add(index);
  const button = cardButtons[index];
  button.classList.add('is-explored');
  button.querySelector('.atlas-card-state').textContent = '✓ 已探索';
  button.setAttribute('aria-label', `${button.querySelector('.atlas-card-level').textContent} ${cards[index].title}，已探索`);
  updateProgress();
}

function openCard(index) {
  const card = cards[index];
  activeCardIndex = index;
  cardDialog.querySelector('.atlas-dialog-level').textContent = `LV.${String(index + 1).padStart(2, '0')}`;
  cardDialog.querySelector('.atlas-dialog-icon').textContent = card.icon;
  cardDialog.querySelector('#atlas-dialog-title').textContent = card.title;
  cardDialog.querySelector('.atlas-dialog-summary').textContent = card.summary;
  cardDialog.querySelector('.atlas-dialog-detail').textContent = card.detail;

  const tags = cardDialog.querySelector('.atlas-dialog-tags');
  tags.replaceChildren();
  card.tags.forEach((tag) => {
    const tagElement = document.createElement('span');
    tagElement.textContent = tag;
    tags.appendChild(tagElement);
  });

  const contactLink = cardDialog.querySelector('.atlas-dialog-contact');
  contactLink.hidden = !card.contact;
  if (card.contact) {
    contactLink.href = `mailto:${portfolioData.email.replace(/ /g, '%20')}`;
  }
  if (!cardDialog.open) cardDialog.showModal();
}

// 作品网格
function createProjectCard(project) {
  const projectCard = document.createElement('article');
  projectCard.className = 'atlas-dialog-project-card';

  const image = document.createElement('img');
  image.src = project.image;
  image.alt = project.title;
  image.loading = 'lazy';

  const copy = document.createElement('div');
  copy.className = 'atlas-dialog-project-copy';

  const meta = document.createElement('p');
  meta.className = 'atlas-dialog-project-meta';
  meta.textContent = `${project.type} · ${project.year}`;

  const title = document.createElement('h4');
  title.textContent = project.title;

  const description = document.createElement('p');
  description.className = 'atlas-dialog-project-description';
  description.textContent = project.description;

  copy.append(meta, title, description);
  projectCard.append(image, copy);
  projectGrid.appendChild(projectCard);
}

function createCard(card, index) {
  const button = document.createElement('button');
  button.className = 'atlas-map-card';
  button.type = 'button';
  button.setAttribute('aria-haspopup', 'dialog');
  button.setAttribute('aria-controls', 'atlas-card-dialog');
  button.setAttribute('aria-label', `LV.${String(index + 1).padStart(2, '0')} ${card.title}，${card.summary} 点击进入`);
  button.innerHTML = `
    <span class="atlas-card-top">
      <span class="atlas-card-icon" aria-hidden="true"></span>
      <span class="atlas-card-level"></span>
    </span>
    <span class="atlas-card-title"></span>
    <span class="atlas-card-summary"></span>
    <span class="atlas-card-bottom">
      <span class="atlas-card-action">点击进入 <b aria-hidden="true">→</b></span>
      <span class="atlas-card-state">未探索</span>
    </span>
  `;
  button.querySelector('.atlas-card-icon').textContent = card.icon;
  button.querySelector('.atlas-card-level').textContent = `LV.${String(index + 1).padStart(2, '0')}`;
  button.querySelector('.atlas-card-title').textContent = card.title;
  button.querySelector('.atlas-card-summary').textContent = card.summary;
  button.addEventListener('click', () => openCard(index));
  cardButtons.push(button);
  cardGrid.appendChild(button);
}

function setupTypewriter() {
  const typewriter = document.querySelector('.atlas-typewriter');
  const phrases = [
    '欢迎来到晨晨的 Y2K 梦境地图！',
    '准备好开启一场灵感漫游了吗？',
    '点击卡片，解锁我的创作故事。'
  ];

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let phraseIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  function typeNextCharacter() {
    const phrase = phrases[phraseIndex];
    characterIndex += deleting ? -1 : 1;
    typewriter.textContent = phrase.slice(0, characterIndex);

    let delay = deleting ? 48 : 92;
    if (!deleting && characterIndex === phrase.length) {
      deleting = true;
      delay = 1500;
    } else if (deleting && characterIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 420;
    }

    window.setTimeout(typeNextCharacter, delay);
  }

  typewriter.textContent = '';
  typeNextCharacter();
}

// 双语简历：按资料生成可访问的简历纸张。
function createResumeSheet(version) {
  const sheet = document.createElement('article');
  sheet.className = 'atlas-resume-sheet';
  sheet.lang = version.language === '繁體中文版' ? 'zh-Hant' : 'en';

  const heading = document.createElement('header');
  heading.className = 'atlas-resume-sheet-heading';
  const name = document.createElement('h3');
  name.textContent = version.name;
  const resumeLanguage = document.createElement('span');
  resumeLanguage.className = 'atlas-resume-language';
  resumeLanguage.textContent = version.language;
  const contact = document.createElement('p');
  contact.textContent = `${portfolioData.resume.location}  |  ${portfolioData.resume.phone}  |  ${portfolioData.email}`;
  heading.append(name, resumeLanguage, contact);
  sheet.appendChild(heading);

  const profile = document.createElement('section');
  profile.className = 'atlas-resume-profile';
  const profileTitle = document.createElement('h4');
  profileTitle.textContent = version.language === '繁體中文版' ? '專業概覽' : 'PROFESSIONAL PROFILE';
  const profileText = document.createElement('p');
  profileText.textContent = version.profile;
  profile.append(profileTitle, profileText);
  sheet.appendChild(profile);

  version.sections.forEach((sectionData) => {
    const section = document.createElement('section');
    section.className = 'atlas-resume-section';
    const sectionTitle = document.createElement('h4');
    sectionTitle.textContent = sectionData.title;
    section.appendChild(sectionTitle);

    sectionData.entries.forEach((entryData) => {
      const entry = document.createElement('div');
      entry.className = 'atlas-resume-entry';
      if (entryData.title || entryData.date) {
        const entryHeading = document.createElement('div');
        entryHeading.className = 'atlas-resume-entry-heading';
        if (entryData.title) {
          const entryTitle = document.createElement('strong');
          entryTitle.textContent = entryData.title;
          entryHeading.appendChild(entryTitle);
        }
        if (entryData.date) {
          const date = document.createElement('time');
          date.textContent = entryData.date;
          entryHeading.appendChild(date);
        }
        entry.appendChild(entryHeading);
      }
      if (entryData.detail) {
        const detail = document.createElement('p');
        detail.className = 'atlas-resume-detail';
        detail.textContent = entryData.detail;
        entry.appendChild(detail);
      }
      if (entryData.bullets) {
        const bullets = document.createElement('ul');
        entryData.bullets.forEach((bulletText) => {
          const bullet = document.createElement('li');
          bullet.textContent = bulletText;
          bullets.appendChild(bullet);
        });
        entry.appendChild(bullets);
      }
      if (entryData.link) {
        const projectLink = document.createElement('a');
        projectLink.href = entryData.link;
        projectLink.target = '_blank';
        projectLink.rel = 'noopener noreferrer';
        projectLink.textContent = version.language === '繁體中文版' ? '展覽鏈接 ↗' : 'Curatorial portfolio ↗';
        entry.appendChild(projectLink);
      }
      section.appendChild(entry);
    });
    sheet.appendChild(section);
  });

  return sheet;
}

function setupResumeDialog() {
  const resumeCards = document.getElementById('atlas-resume-cards');
  portfolioData.resume.versions.forEach((version) => {
    resumeCards.appendChild(createResumeSheet(version));
  });

  const closeResume = () => resumeDialog.close();
  resumeDialog.querySelector('.atlas-resume-close').addEventListener('click', closeResume);
  resumeDialog.querySelector('.atlas-resume-dismiss').addEventListener('click', closeResume);
  resumeDialog.addEventListener('click', (event) => {
    if (event.target !== resumeDialog) return;

    const bounds = resumeDialog.getBoundingClientRect();
    const clickedOutside = event.clientX < bounds.left || event.clientX > bounds.right
      || event.clientY < bounds.top || event.clientY > bounds.bottom;
    if (clickedOutside) closeResume();
  });
  cardDialog.addEventListener('close', () => {
    markExplored(activeCardIndex);
    if (exploredCards.size !== cards.length || resumeHasBeenShown) return;

    resumeHasBeenShown = true;
    window.setTimeout(() => {
      if (!cardDialog.open && !resumeDialog.open) resumeDialog.showModal();
    }, 120);
  });
}

function setupCardDialog() {
  cardDialog.querySelector('.atlas-dialog-close').addEventListener('click', () => cardDialog.close());
  cardDialog.addEventListener('click', (event) => {
    if (event.target !== cardDialog) return;

    const bounds = cardDialog.getBoundingClientRect();
    const clickedOutside = event.clientX < bounds.left || event.clientX > bounds.right
      || event.clientY < bounds.top || event.clientY > bounds.bottom;
    if (clickedOutside) cardDialog.close();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && cardDialog.open) {
      event.preventDefault();
      cardDialog.close();
    }
  });
  cardDialog.querySelector('.atlas-dialog-return').addEventListener('click', () => {
    cardDialog.close();
    cardButtons[activeCardIndex].focus({ preventScroll: true });
    document.getElementById('map').scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    });
  });
  cardDialog.querySelector('.atlas-dialog-next').addEventListener('click', () => {
    markExplored(activeCardIndex);
    openCard((activeCardIndex + 1) % cards.length);
  });

  document.querySelectorAll('[data-card-target]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const index = Number(link.dataset.cardTarget);
      document.getElementById('map').scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
      });
      openCard(index);
    });
  });
}

// 页面初始化
document.getElementById('atlas-year').textContent = new Date().getFullYear();
portfolioData.projects.forEach(createProjectCard);
cards.forEach(createCard);
setupTypewriter();
setupCardDialog();
setupResumeDialog();
