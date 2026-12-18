document.documentElement.classList.add('js');

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const constructionTeam = createConstructionTeam();
const artworkPath = 'assets/work/';
const projects = [
  {
    id: 'throttle', title: 'The Throttle', category: 'Brand identity', filters: ['brand', 'print'],
    description: 'A cohesive motorcycle-themed identity, built around a winged emblem and a bold orange, gold and black colour system. Explore the original logo, stationery, merchandise, outdoor advertising and promotional materials.',
    images: ['throttle-stationery', 'throttle-logo', 'throttle-signage', 'throttle-helmet', 'throttle-jacket', 'throttle-shirt', 'throttle-brochure', 'throttle-flyers', 'throttle-billboard', 'throttle-campaign', 'throttle-newspaper']
  },
  {
    id: 'mads', title: 'MADS Design Club', category: 'Brand identity', filters: ['brand', 'print'],
    description: 'A playful eye-inspired visual identity for MADS Design Club. The red and grey mark is explored through logo treatments, a wood-surface mockup and a colourful promotional graphic.',
    images: ['mads-logo', 'mads-wood', 'mads-poster']
  },
  {
    id: 'bull', title: 'Low Poly Bull', category: 'Illustration', filters: ['illustration'],
    description: 'A geometric illustration exploring the form of a bull through angular shapes, warm tones and deliberate colour variation. Two original background treatments show different approaches to the same artwork.',
    images: ['bull', 'bull-blue']
  },
  {
    id: 'campaign', title: 'The Throttle Campaign', category: 'Print & digital', filters: ['print'],
    description: 'A collection of print and promotional design applications from The Throttle visual identity, including campaign layouts, outdoor advertising and product literature.',
    images: ['throttle-campaign', 'throttle-billboard', 'throttle-brochure', 'throttle-flyers', 'throttle-newspaper']
  },
  {
    id: 'film', title: 'Film Promotional Artwork', category: 'Print & digital', filters: ['print'],
    description: 'A promotional visual from Abhishek’s original work gallery, combining photography with expressive lettering and composition.',
    images: ['film-artwork']
  },
  {
    id: 'isometric', title: 'Isometric World', category: 'Illustration', filters: ['illustration'],
    description: 'A colourful isometric scene featuring buildings, roads, seasonal elements and carefully layered geometric forms.',
    images: ['isometric']
  }
];

const gallery = [
  { id: 'lotus', title: 'Lotus Temple', category: 'Digital illustration', description: 'A stylised, luminous interpretation of the Lotus Temple in vivid cyan and magenta.', images: ['lotus', 'lotus-variant'] },
  { id: 'wildlife', title: 'Save Tiger', category: 'Poster design', description: 'Expressive wildlife-themed posters exploring colour, type and awareness messages.', images: ['tiger', 'lion', 'peacock', 'unicorn'] },
  { id: 'portrait', title: 'Portrait Manipulation', category: 'Photo manipulation', description: 'Creative image editing and compositing, exploring texture, monochrome imagery and colour.', images: ['portrait-manipulation', 'colourful-life'] },
  { id: 'wildlife-art', title: 'Wildlife Art', category: 'Digital artwork', description: 'Original stylised wildlife artwork from the MADS Design Club portfolio.', images: ['wildlife-lions', 'wildlife-tiger'] }
];

const career = [
  { date: '2018–2019', company: 'Image Creative Education', role: 'Faculty', description: 'Trained junior students in creative software including Photoshop, Illustrator, InDesign and Premiere Pro at the institution where I studied.' },
  { date: '2019–2020', company: 'Ad2pro Media Solutions', role: 'Junior Designer', description: 'Created magazine advertisements for US and UK clients and progressed into creative design work for Living Magazine.' },
  { date: '2021–2022', company: 'Transact Campus India', role: 'Senior Designer', description: 'Designed marketing materials for universities and supported social media content for US and UK clients, including LinkedIn and Instagram.' },
  { date: '2022–Present', company: 'Expleo Technologies', role: 'Business Associate', description: 'Created marketing materials and client proposals as a contracted employee through KRG Technologies, including booklet PDFs and professional PowerPoint presentations.' }
];

const revealObserver = 'IntersectionObserver' in window && !reducedMotion.matches
  ? new IntersectionObserver(entries => {
      entries.filter(entry => entry.isIntersecting).forEach((entry, index) => {
        revealObserver.unobserve(entry.target);
        const isCard = entry.target.matches('.project-card, .gallery-card, .expertise');
        constructionTeam.build(entry.target, {
          delay: (index % 3) * 135,
          duration: isCard ? 1550 : 1350,
          workers: isCard ? 4 : 3
        });
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' }) : null;

function observeReveals(root = document) {
  root.querySelectorAll('.reveal:not(.visible)').forEach(element => {
    if (revealObserver) revealObserver.observe(element);
    else element.classList.add('visible');
  });
}

function createCard(project, isGallery, index) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = `${isGallery ? 'gallery-card' : 'project-card'} reveal`;
  button.style.setProperty('--stagger', `${(index % 3) * 75}ms`);
  button.dataset.project = project.id;
  button.setAttribute('aria-label', `View ${project.title}`);

  const imageWrap = document.createElement('span');
  imageWrap.className = isGallery ? 'gallery-image' : 'project-image';
  const image = document.createElement('img');
  image.src = `${artworkPath}${project.images[0]}.webp`;
  image.alt = `${project.title} artwork`;
  image.loading = index < 3 && !isGallery ? 'eager' : 'lazy';
  image.decoding = 'async';
  imageWrap.append(image);

  const caption = document.createElement('span');
  caption.className = isGallery ? 'gallery-caption' : 'project-caption';
  if (!isGallery) {
    const category = document.createElement('span');
    category.className = 'category';
    category.textContent = project.category;
    caption.append(category);
  }
  const title = document.createElement('span');
  title.className = 'card-title';
  title.textContent = project.title;
  const arrow = document.createElement('b');
  arrow.className = isGallery ? '' : 'card-arrow';
  arrow.setAttribute('aria-hidden', 'true');
  arrow.textContent = '↗';
  caption.append(title, arrow);
  button.append(imageWrap, caption);
  button.addEventListener('click', () => openProject(project));
  return button;
}

const projectGrid = document.querySelector('#project-grid');
const galleryGrid = document.querySelector('#gallery-grid');

function renderProjects(filter = 'all') {
  for (const card of projectGrid.children) revealObserver?.unobserve(card);
  const visibleProjects = filter === 'all' ? projects : projects.filter(project => project.filters.includes(filter));
  projectGrid.replaceChildren(...visibleProjects.map((project, index) => createCard(project, false, index)));
  observeReveals(projectGrid);
}

renderProjects();
galleryGrid.replaceChildren(...gallery.map((project, index) => createCard(project, true, index)));
document.querySelectorAll('.work-filters button').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.work-filters button').forEach(item => {
      const active = item === button;
      item.classList.toggle('selected', active);
      item.setAttribute('aria-pressed', String(active));
    });
    renderProjects(button.dataset.filter);
  });
});

const dialog = document.querySelector('#project-dialog');
const dialogImage = document.querySelector('#dialog-image');
const thumbnails = document.querySelector('#dialog-thumbnails');
const dialogCounter = document.querySelector('#dialog-counter');
const controls = dialog.querySelectorAll('.slide-control');
let activeProject = null;
let activeSlide = 0;
let lastProjectTrigger = null;

function updateSlide(index) {
  if (!activeProject) return;
  const count = activeProject.images.length;
  activeSlide = (index + count) % count;
  dialogImage.src = `${artworkPath}${activeProject.images[activeSlide]}.webp`;
  dialogImage.alt = `${activeProject.title} artwork ${activeSlide + 1} of ${count}`;
  dialogImage.classList.remove('swapping');
  requestAnimationFrame(() => dialogImage.classList.add('swapping'));
  dialogCounter.textContent = `${String(activeSlide + 1).padStart(2, '0')} / ${String(count).padStart(2, '0')}`;
  thumbnails.querySelectorAll('button').forEach((button, index) => {
    button.classList.toggle('active', index === activeSlide);
    button.setAttribute('aria-pressed', String(index === activeSlide));
  });
  const activeThumbnail = thumbnails.children[activeSlide];
  if (activeThumbnail) {
    const left = activeThumbnail.offsetLeft - thumbnails.offsetLeft;
    if (left < thumbnails.scrollLeft || left + activeThumbnail.offsetWidth > thumbnails.scrollLeft + thumbnails.clientWidth) {
      thumbnails.scrollTo({ left: Math.max(0, left - 12), behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    }
  }
}

function openProject(project) {
  lastProjectTrigger = document.activeElement;
  activeProject = project;
  document.querySelector('#dialog-title').textContent = project.title;
  document.querySelector('#dialog-category').textContent = project.category;
  document.querySelector('#dialog-description').textContent = project.description;
  thumbnails.replaceChildren(...project.images.map((image, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', `View image ${index + 1}`);
    const picture = document.createElement('img');
    picture.src = `${artworkPath}${image}.webp`;
    picture.alt = '';
    button.append(picture);
    button.addEventListener('click', () => updateSlide(index));
    return button;
  }));
  controls.forEach(control => { control.hidden = project.images.length < 2; });
  thumbnails.hidden = project.images.length < 2;
  dialog.showModal();
  document.body.style.overflow = 'hidden';
  updateSlide(0);
  dialog.querySelector('.dialog-close').focus({ preventScroll: true });
}

dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.querySelector('.prev').addEventListener('click', () => updateSlide(activeSlide - 1));
dialog.querySelector('.next').addEventListener('click', () => updateSlide(activeSlide + 1));
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') { event.preventDefault(); updateSlide(activeSlide - 1); }
  if (event.key === 'ArrowRight') { event.preventDefault(); updateSlide(activeSlide + 1); }
});
dialog.addEventListener('close', () => {
  document.body.style.overflow = '';
  activeProject = null;
  lastProjectTrigger?.focus({ preventScroll: true });
});
let touchStart = 0;
dialogImage.addEventListener('touchstart', event => { touchStart = event.changedTouches[0].clientX; }, { passive: true });
dialogImage.addEventListener('touchend', event => {
  const distance = event.changedTouches[0].clientX - touchStart;
  if (Math.abs(distance) > 50) updateSlide(activeSlide + (distance < 0 ? 1 : -1));
}, { passive: true });

const timeline = document.querySelector('#timeline');
const timelineDetail = document.querySelector('#timeline-detail');
const timelineButtons = career.map((item, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'timeline-card';
  button.setAttribute('aria-controls', 'timeline-detail');
  const date = document.createElement('span'); date.className = 'date'; date.textContent = item.date;
  const company = document.createElement('span'); company.className = 'timeline-company'; company.textContent = item.company;
  const role = document.createElement('span'); role.className = 'timeline-role'; role.textContent = item.role;
  button.append(date, company, role);
  button.addEventListener('click', () => selectCareer(index));
  return button;
});
timeline.append(...timelineButtons);

function selectCareer(index) {
  timelineButtons.forEach((button, buttonIndex) => {
    button.classList.toggle('active', buttonIndex === index);
    button.setAttribute('aria-pressed', String(buttonIndex === index));
  });
  const item = career[index];
  const header = document.createElement('div');
  const title = document.createElement('h3'); title.textContent = item.company;
  const role = document.createElement('p'); role.className = 'detail-role'; role.textContent = `${item.role} · ${item.date}`;
  const description = document.createElement('p'); description.className = 'detail-description'; description.textContent = item.description;
  header.append(title, role);
  timelineDetail.replaceChildren(header, description);
  if (!reducedMotion.matches && typeof timelineDetail.animate === 'function') {
    timelineDetail.animate([{ opacity: 0.45, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], { duration: 280, easing: 'ease-out' });
  }
}
selectCareer(career.length - 1);

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-navigation');
const navLinks = Array.from(navigation.querySelectorAll('a'));
function closeMenu(returnFocus = false) {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open menu');
  if (returnFocus) menuButton.focus();
}
menuButton.addEventListener('click', () => {
  if (navigation.classList.contains('open')) return closeMenu();
  navigation.classList.add('open');
  menuButton.setAttribute('aria-expanded', 'true');
  menuButton.setAttribute('aria-label', 'Close menu');
  navLinks[0].focus();
});
navLinks.forEach(link => link.addEventListener('click', () => closeMenu()));
document.addEventListener('keydown', event => {
  if (!navigation.classList.contains('open')) return;
  if (event.key === 'Escape') closeMenu(true);
  if (event.key === 'Tab') {
    const focusable = [menuButton, ...navLinks];
    const current = focusable.indexOf(document.activeElement);
    if (!event.shiftKey && current === focusable.length - 1) { event.preventDefault(); menuButton.focus(); }
    if (event.shiftKey && current === 0) { event.preventDefault(); navLinks.at(-1).focus(); }
  }
});
document.addEventListener('click', event => {
  if (navigation.classList.contains('open') && !event.target.closest('.site-header')) closeMenu();
});
window.matchMedia('(min-width: 801px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

const progress = document.querySelector('.scroll-progress');
const sections = navLinks.map(link => document.querySelector(link.hash));
let scrollQueued = false;
function updateScroll() {
  scrollQueued = false;
  const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${pageHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / pageHeight)) : 0})`;
  const marker = window.scrollY + window.innerHeight * .33;
  let current = sections[0];
  for (const section of sections) if (section && section.offsetTop <= marker) current = section;
  if (window.scrollY >= pageHeight - 10) current = sections.at(-1);
  navLinks.forEach(link => {
    const active = link.hash === `#${current.id}`;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
function queueScroll() { if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(updateScroll); } }
window.addEventListener('scroll', queueScroll, { passive: true });
window.addEventListener('resize', queueScroll, { passive: true });
updateScroll();

const form = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const subject = `${data.get('type')} inquiry from ${data.get('name').trim()}`;
  const message = `Hi Abhishek,\n\n${data.get('message').trim()}\n\nName: ${data.get('name').trim()}\nEmail: ${data.get('email').trim()}\nOpportunity: ${data.get('type')}`;
  const url = `mailto:abhishekmohan2905@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  formStatus.textContent = 'Your inquiry is ready. Send it from your email app, or email Abhishek directly.';
  window.location.href = url;
});
document.querySelector('#year').textContent = new Date().getFullYear();

function startIntro() {
  const intro = document.querySelector('#intro');
  if (reducedMotion.matches || location.hash && location.hash !== '#home') return;
  const hero = document.querySelector('.hero');
  hero.classList.add('hero-building');
  intro.hidden = false;
  const percent = intro.querySelector('#intro-percent');
  const started = performance.now();
  constructionTeam.build(intro.querySelector('.intro-target'), {
    duration: 950, workers: 4, activate: () => {}
  });
  function tick(now) {
    const progress = Math.min(1, (now - started) / 950);
    percent.textContent = `${Math.round(progress * 100).toString().padStart(2, '0')}%`;
    if (progress < 1) return requestAnimationFrame(tick);
    intro.classList.add('leaving');
    setTimeout(() => { intro.hidden = true; }, 260);

    const stages = [
      { selector: '.hero-bg-type', delay: 100, duration: 1400, workers: 3 },
      { selector: '.hero-portrait', delay: 360, duration: 1650, workers: 4 },
      { selector: '.hero-content', delay: 620, duration: 1900, workers: 5 },
      { selector: '.hero-stats', delay: 950, duration: 1550, workers: 4 }
    ];
    let remaining = stages.length;
    for (const stage of stages) {
      const element = hero.querySelector(stage.selector);
      constructionTeam.build(element, {
        ...stage,
        activate: () => element.classList.add('hero-stage-built'),
        finish: () => {
          remaining--;
          if (remaining === 0) hero.classList.remove('hero-building');
        }
      });
    }
  }
  requestAnimationFrame(tick);
}
startIntro();
observeReveals();

const cursor = document.querySelector('.cursor');
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reducedMotion.matches) {
  let destinationX = -80, destinationY = -80, currentX = -80, currentY = -80, cursorFrame = 0;
  function moveCursor() {
    currentX += (destinationX - currentX) * .24;
    currentY += (destinationY - currentY) * .24;
    cursor.style.transform = `translate3d(${currentX}px,${currentY}px,0) translate(-50%,-50%)`;
    if (Math.abs(destinationX - currentX) + Math.abs(destinationY - currentY) > .2) cursorFrame = requestAnimationFrame(moveCursor);
    else cursorFrame = 0;
  }
  document.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    destinationX = event.clientX; destinationY = event.clientY;
    if (!cursor.classList.contains('visible')) { currentX = destinationX; currentY = destinationY; }
    cursor.classList.add('visible');
    cursor.classList.toggle('hovering', Boolean(event.target.closest('a,button,input,textarea,select')));
    if (!cursorFrame) cursorFrame = requestAnimationFrame(moveCursor);
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => cursor.classList.remove('visible'));
}

function startParticles() {
  const canvas = document.querySelector('.particles');
  const context = canvas.getContext('2d');
  if (!context || reducedMotion.matches) return;
  let width = 0, height = 0, particles = [], frame = 0, running = false, lastTime = 0;
  function resize() {
    const rect = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width; height = rect.height;
    canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    particles = Array.from({ length: width < 800 ? 18 : 36 }, () => ({ x: Math.random() * width, y: Math.random() * height, radius: .5 + Math.random() * 1.25, speed: 7 + Math.random() * 15, phase: Math.random() * Math.PI * 2, orange: Math.random() > .55 }));
  }
  function draw(now) {
    if (!running) return;
    const delta = Math.min(.05, (now - lastTime) / 1000 || .016); lastTime = now;
    context.clearRect(0, 0, width, height);
    particles.forEach(particle => {
      particle.y -= particle.speed * delta;
      particle.x += Math.sin(now / 2000 + particle.phase) * delta * 8;
      if (particle.y < -5) { particle.y = height + 5; particle.x = Math.random() * width; }
      context.globalAlpha = .25 + .45 * (Math.sin(now / 1500 + particle.phase) + 1) / 2;
      context.fillStyle = particle.orange ? '#ff6a0c' : '#c8e9f0';
      context.fillRect(particle.x, particle.y, particle.radius, particle.radius);
    });
    context.globalAlpha = 1;
    frame = requestAnimationFrame(draw);
  }
  function toggle(active) {
    if (active && !running) { running = true; lastTime = performance.now(); frame = requestAnimationFrame(draw); }
    if (!active && running) { running = false; cancelAnimationFrame(frame); }
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => toggle(entries[0].isIntersecting && !document.hidden), { threshold: .02 }).observe(canvas);
  } else toggle(true);
  document.addEventListener('visibilitychange', () => toggle(!document.hidden && canvas.getBoundingClientRect().bottom > 0));
  reducedMotion.addEventListener('change', event => { if (event.matches) toggle(false); });
}
startParticles();

// Draw a team of cursors only while a new interface element is being assembled.
// Each pointer approaches a corner, traces its portion of the frame, and clicks to reveal the content.
function createConstructionTeam() {
  const canvas = document.querySelector('.ambient-cursors');
  const context = canvas.getContext('2d');
  const jobs = new Map();
  const colors = ['#edf6fa', '#43ccd6', '#ff6507'];
  const partSelectors = [
    ['.intro-target', 'span, i'],
    ['.hero-portrait, .about-portrait', 'img'],
    ['.hero-content', '.hero-kicker, h1, .hero-role, .hero-tagline, .hero-actions .button, .decor-line'],
    ['.hero-stats', ':scope > strong, :scope > p, :scope > div'],
    ['.project-card', '.project-image, .category, .card-title, .card-arrow'],
    ['.gallery-card', '.gallery-image, .card-title, .gallery-caption b'],
    ['.section-heading', 'h2, :scope > span, .text-link'],
    ['.work-filters', 'button'],
    ['.about-main', '.about-bg-type, h2, h3, p, .button, .decor-line'],
    ['.timeline', '.timeline-card'],
    ['.timeline-detail', 'h3, .detail-role, .detail-description'],
    ['.education', ':scope > div'],
    ['.expertise', '.expertise-icon, h3, p'],
    ['.tools-strip', '.tool'],
    ['.contact-info', 'h2, h3, :scope > p, .contact-links > *'],
    ['.contact-form', 'label, input, select, textarea, button, .form-note']
  ];
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const smooth = t => t * t * (3 - 2 * t);
  const lerp = (from, to, t) => from + (to - from) * t;
  let width = 0;
  let height = 0;
  let frame = 0;
  let nextId = 0;

  function resize() {
    if (!context) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function activate(job) {
    if (job.activated) return;
    job.activated = true;
    job.activate();
  }

  function revealPart(part) {
    if (part.revealed) return;
    part.revealed = true;
    part.element.classList.add('piece-built');
  }

  function complete(job) {
    activate(job);
    job.parts.forEach(revealPart);
    if (job.parts.length) {
      setTimeout(() => {
        job.element.classList.remove('constructing-parts');
        job.parts.forEach(part => part.element.classList.remove('construction-piece', 'piece-built'));
      }, 500);
    }
    job.finish?.();
    jobs.delete(job.element);
  }

  function finishAll() {
    for (const job of jobs.values()) complete(job);
    cancelAnimationFrame(frame);
    frame = 0;
    context?.clearRect(0, 0, width, height);
  }

  function boundsFor(element) {
    const rect = element.getBoundingClientRect();
    const inset = element.closest('.intro') ? 0 : 4;
    const left = clamp(rect.left - inset, 9, width - 12);
    const right = clamp(rect.right + inset, 12, width - 9);
    const top = clamp(rect.top - inset, 7, height - 15);
    const bottom = clamp(rect.bottom + inset, 15, height - 8);
    return { left, right, top, bottom, visible: rect.bottom > 8 && rect.top < height - 8 && rect.right > 0 && rect.left < width && right - left > 4 && bottom - top > 4 };
  }

  function drawPointer(x, y, color, opacity, scale = 1) {
    context.save();
    context.translate(x, y);
    context.scale(scale, scale);
    context.globalAlpha = opacity;
    context.beginPath();
    context.moveTo(0, 0);
    context.lineTo(1, 17);
    context.lineTo(5.6, 12.5);
    context.lineTo(9.1, 20);
    context.lineTo(12, 18.6);
    context.lineTo(8.4, 11.2);
    context.lineTo(14.5, 11.2);
    context.closePath();
    context.lineJoin = 'round';
    context.lineWidth = 1.5;
    context.strokeStyle = '#08090b';
    context.fillStyle = color;
    context.stroke();
    context.fill();
    context.restore();
  }

  function drawPulse(x, y, color, progress, opacity) {
    context.save();
    context.globalAlpha = opacity * (1 - progress);
    context.strokeStyle = color;
    context.lineWidth = 1.4;
    context.beginPath();
    context.arc(x, y, 3 + progress * 17, 0, Math.PI * 2);
    context.stroke();
    context.restore();
  }

  // Follow two sides of the rectangle, so the visible line grows directly behind each cursor.
  function traceCorner(start, bend, end, progress, color, opacity) {
    const firstLength = Math.hypot(bend.x - start.x, bend.y - start.y);
    const secondLength = Math.hypot(end.x - bend.x, end.y - bend.y);
    const distance = (firstLength + secondLength) * progress;
    let position;
    context.save();
    context.globalAlpha = opacity;
    context.strokeStyle = color;
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(start.x, start.y);
    if (distance <= firstLength) {
      const t = firstLength ? distance / firstLength : 1;
      position = { x: lerp(start.x, bend.x, t), y: lerp(start.y, bend.y, t) };
    } else {
      context.lineTo(bend.x, bend.y);
      const t = secondLength ? (distance - firstLength) / secondLength : 1;
      position = { x: lerp(bend.x, end.x, t), y: lerp(bend.y, end.y, t) };
    }
    context.lineTo(position.x, position.y);
    context.stroke();
    context.restore();
    return position;
  }

  function drawInteriorGuide(box, progress, color, opacity) {
    const { left, right, top, bottom } = box;
    const centerY = (top + bottom) / 2;
    const x = lerp(left, right, progress);
    const tick = Math.min(7, (bottom - top) / 2);
    context.save();
    context.globalAlpha = opacity * .7;
    context.strokeStyle = color;
    context.lineWidth = 1;
    context.beginPath();
    // A moving ruler and a pair of registration marks form smaller interface components.
    context.moveTo(left, centerY);
    context.lineTo(x, centerY);
    context.moveTo(left, centerY - tick);
    context.lineTo(left, centerY + tick);
    context.moveTo(x, centerY - tick);
    context.lineTo(x, centerY + tick);
    if (bottom - top > 40) {
      context.moveTo(left, top + 5);
      context.lineTo(x, top + 5);
      context.moveTo(x, top + 5);
      context.lineTo(x, bottom - 5);
      context.moveTo(left, bottom - 5);
      context.lineTo(x, bottom - 5);
    }
    context.stroke();
    context.restore();
    return { x, y: centerY };
  }

  function renderInteriorWorker(job, worker, box, progress, opacity) {
    const tasks = job.assignments[worker];
    const color = colors[(job.id + worker + 2) % colors.length];
    const scale = width < 650 ? .82 : .92;
    const workProgress = clamp((progress - .24) / .65, 0, 1);

    if (!tasks.length) {
      const row = .32 + worker * .2;
      const insetX = (box.right - box.left) * .15;
      const centerY = lerp(box.top, box.bottom, Math.min(.8, row));
      const area = { left: box.left + insetX, right: box.right - insetX, top: centerY - 12, bottom: centerY + 12 };
      const position = drawInteriorGuide(area, smooth(workProgress), color, opacity);
      drawPointer(position.x, position.y, color, opacity, scale);
      return;
    }

    const index = Math.min(tasks.length - 1, Math.floor(workProgress * tasks.length));
    const phase = clamp(workProgress * tasks.length - index, 0, 1);
    tasks.slice(0, index).forEach(revealPart);
    const part = tasks[index];
    const target = boundsFor(part.element);
    if (!target.visible) {
      if (phase >= .64) revealPart(part);
      return;
    }

    const start = { x: target.left, y: (target.top + target.bottom) / 2 };
    const previous = index ? boundsFor(tasks[index - 1].element) : null;
    const origin = previous && previous.visible
      ? { x: previous.right, y: (previous.top + previous.bottom) / 2 }
      : { x: clamp(start.x + (worker % 2 ? 76 : -76), 16, width - 16), y: clamp(start.y - 38, 16, height - 18) };
    let position;
    if (phase < .35) {
      const approach = smooth(phase / .35);
      position = { x: lerp(origin.x, start.x, approach), y: lerp(origin.y, start.y, approach) };
    } else {
      const scan = smooth(clamp((phase - .35) / .52, 0, 1));
      position = drawInteriorGuide(target, scan, color, opacity);
    }
    if (phase >= .64) {
      revealPart(part);
      drawPulse(position.x, position.y, color, (phase - .64) / .36, opacity);
    }
    drawPointer(position.x, position.y, color, opacity, scale);
  }

  function renderJob(job, now) {
    const elapsed = now - job.started;
    if (elapsed < 0) return;
    const progress = clamp(elapsed / job.duration, 0, 1);
    const box = boundsFor(job.element);
    if (!box.visible || progress === 1) {
      complete(job);
      return;
    }

    const { left, top, right, bottom } = box;
    const topLeft = { x: left, y: top };
    const topRight = { x: right, y: top };
    const bottomRight = { x: right, y: bottom };
    const bottomLeft = { x: left, y: bottom };
    const arrival = .23;
    const traceEnd = .64;
    const revealAt = job.parts.length ? .34 : .58;
    const opacity = progress < .12 ? progress / .12 : progress > .84 ? (1 - progress) / .16 : 1;
    const approach = smooth(clamp(progress / arrival, 0, 1));
    const trace = smooth(clamp((progress - arrival) / (traceEnd - arrival), 0, 1));
    const departure = smooth(clamp((progress - .76) / .24, 0, 1));
    const paletteIndex = job.id % colors.length;

    if (progress >= revealAt) activate(job);
    for (let worker = 0; worker < 2; worker++) {
      const color = colors[(paletteIndex + worker) % colors.length];
      const scale = width < 650 ? .82 : .96;
      const isSecond = worker % 2 === 1;
      const start = isSecond ? bottomRight : topLeft;
      const bend = isSecond ? bottomLeft : topRight;
      const end = isSecond ? topLeft : bottomRight;
      const approachX = clamp(start.x + (isSecond ? 92 : -92) + worker * 20, 16, width - 16);
      const approachY = clamp(start.y + (isSecond ? 48 : -48) + worker * 14, 18, height - 20);
      let position;

      if (progress < arrival) {
        position = { x: lerp(approachX, start.x, approach), y: lerp(approachY, start.y, approach) };
      } else {
        position = traceCorner(start, bend, end, trace, worker === 0 ? '#43ccd6' : '#ff6507', opacity * .85);
      }

      if (progress >= revealAt && progress <= .84) {
        drawPulse(position.x, position.y, color, clamp((progress - revealAt) / .26, 0, 1), opacity);
      }
      position.x += (isSecond ? -22 : 22) * departure;
      position.y += (isSecond ? -16 : 16) * departure;
      drawPointer(position.x, position.y, color, opacity, scale);
    }
    if (progress >= .20) {
      for (let worker = 0; worker < job.assignments.length; worker++) {
        renderInteriorWorker(job, worker, box, progress, opacity);
      }
    }
  }

  function render(now) {
    frame = 0;
    if (!context) return finishAll();
    context.clearRect(0, 0, width, height);
    for (const job of jobs.values()) {
      if (!job.element.isConnected) jobs.delete(job.element);
      else renderJob(job, now);
    }
    if (jobs.size) frame = requestAnimationFrame(render);
  }

  function build(element, options = {}) {
    if (!element || jobs.has(element)) return;
    const match = partSelectors.find(([selector]) => element.matches(selector));
    const parts = match ? [...element.querySelectorAll(match[1])].map(element => ({ element, revealed: false })) : [];
    const workerCount = Math.min(width < 650 ? 4 : 6, Math.max(options.workers || 3, 2 + Math.ceil(parts.length / 3)));
    const assignments = Array.from({ length: Math.max(1, workerCount - 2) }, () => []);
    parts.forEach((part, index) => assignments[index % assignments.length].push(part));
    const show = options.activate || (() => {
      element.classList.add('visible');
      if (!parts.length) {
        element.classList.add('constructed');
        setTimeout(() => element.classList.remove('constructed'), 580);
      }
    });
    const job = {
      id: nextId++, element, activated: false,
      started: performance.now() + (options.delay || 0),
      duration: options.duration || 1000,
      parts, assignments,
      activate: show,
      finish: options.finish
    };
    if (!context || reducedMotion.matches || document.hidden) {
      complete(job);
      return;
    }
    if (parts.length) {
      element.classList.add('constructing-parts');
      parts.forEach(part => part.element.classList.add('construction-piece'));
    }
    jobs.set(element, job);
    if (!frame) frame = requestAnimationFrame(render);
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden) finishAll(); });
  reducedMotion.addEventListener('change', event => { if (event.matches) finishAll(); });
  return { build };
}
