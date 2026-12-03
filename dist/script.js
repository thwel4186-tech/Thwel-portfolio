document.documentElement.classList.add('js');

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const mobileLayout = window.matchMedia('(max-width: 700px)');
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');
const navLinks = [...navigation.querySelectorAll('a')];
const indicator = document.querySelector('.nav-indicator');
const themeButton = document.querySelector('.theme-toggle');
const themeMeta = document.querySelector('meta[name="theme-color"]');

function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  navigation.classList.remove('is-open');
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  navigation.classList.toggle('is-open', open);
});
navigation.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('click', event => { if (!event.target.closest('.site-header')) closeMenu(); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});
mobileLayout.addEventListener('change', closeMenu);

function syncThemeButton() {
  const dark = document.documentElement.dataset.theme === 'dark';
  themeButton.setAttribute('aria-pressed', String(dark));
  themeButton.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  themeMeta.content = dark ? '#191c18' : '#FAF9F6';
}
syncThemeButton();
themeButton.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('kst-theme', theme); } catch { /* Theme still works when storage is unavailable. */ }
  syncThemeButton();
});

function moveIndicator(link) {
  if (!link || mobileLayout.matches) { indicator.style.opacity = '0'; return; }
  indicator.style.width = link.offsetWidth + 'px';
  indicator.style.transform = 'translateX(' + link.offsetLeft + 'px)';
  indicator.style.opacity = '1';
}
function selectNav(id) {
  let current;
  navLinks.forEach(link => {
    if (link.hash === '#' + id) { link.setAttribute('aria-current', 'location'); current = link; }
    else link.removeAttribute('aria-current');
  });
  moveIndicator(current);
}
navLinks.forEach(link => link.addEventListener('click', () => selectNav(link.hash.slice(1))));
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) selectNav(entry.target.id); });
  }, { rootMargin: '-15% 0px -60% 0px', threshold: 0 });
  document.querySelectorAll('main > section[id]').forEach(section => sectionObserver.observe(section));
}
window.addEventListener('resize', () => moveIndicator(navigation.querySelector('[aria-current]')), { passive: true });
document.fonts?.ready.then(() => moveIndicator(navigation.querySelector('[aria-current]')));

// Project filtering changes real content, announces the result, and animates layout.
const filterButtons = [...document.querySelectorAll('.filter-button')];
const projectGrid = document.querySelector('.project-grid');
const projectShells = [...document.querySelectorAll('.project-shell')];
const filterStatus = document.querySelector('#filter-status');
let filterVersion = 0;
filterButtons.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  const version = ++filterVersion;
  filterButtons.forEach(item => {
    const selected = item === button;
    item.classList.toggle('is-selected', selected);
    item.setAttribute('aria-pressed', String(selected));
  });
  const visibleAfter = projectShells.filter(card => filter === 'all' || card.dataset.category === filter);
  const commit = () => {
    if (version !== filterVersion) return;
    const oldHeight = projectGrid.getBoundingClientRect().height;
    projectGrid.dataset.filter = filter;
    projectShells.forEach(card => { card.hidden = !visibleAfter.includes(card); });
    filterStatus.textContent = 'Showing ' + visibleAfter.length + (visibleAfter.length === 1 ? ' project.' : ' projects.');
    if (window.gsap && !reducedMotion.matches) {
      gsap.set(projectShells, { clearProps: 'opacity,transform' });
      const newHeight = projectGrid.getBoundingClientRect().height;
      gsap.fromTo(projectGrid, { height: oldHeight }, {
        height: newHeight, duration: .35, ease: 'power2.out',
        onComplete: () => { projectGrid.style.height = ''; window.ScrollTrigger?.refresh(); }
      });
      gsap.fromTo(visibleAfter, { opacity: 0, y: 12 }, {
        opacity: 1, y: 0, duration: .38, stagger: .055, ease: 'power2.out',
        clearProps: 'opacity,transform', onComplete: () => projectGrid.removeAttribute('aria-busy')
      });
    } else {
      projectGrid.style.height = '';
      projectGrid.removeAttribute('aria-busy');
    }
  };
  projectGrid.setAttribute('aria-busy', 'true');
  if (window.gsap && !reducedMotion.matches) {
    gsap.killTweensOf([projectGrid, ...projectShells]);
    const outgoing = projectShells.filter(card => !card.hidden);
    gsap.to(outgoing, { opacity: 0, y: 6, duration: .16, ease: 'power1.out', onComplete: commit });
  } else commit();
}));

const projects = {
  agency: {
    title: 'Myanmar GSS agency website', badge: 'Professional work project',
    description: 'An agency website that brings Myanmar GSS’s information together in a clear, approachable web presence.',
    contribution: 'Built the agency website as part of my junior web developer role, using HTML, CSS, Bootstrap, and JavaScript for the web interface, with MySQL for its database.',
    stack: ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'MySQL'],
    access: 'A public demo and source repository are not provided here. The portfolio preview is an illustrative composition, not a screenshot of the live company website.'
  },
  admin: {
    title: 'Myanmar GSS admin panel', badge: 'Private internal project',
    description: 'An internal administration panel for Myanmar GSS, bringing frontend interfaces and PHP-backed functionality together.',
    contribution: 'Built the admin panel using HTML, CSS, Bootstrap, JavaScript, PHP, and MySQL as part of my professional work.',
    stack: ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'PHP', 'MySQL'],
    access: 'This is internal company work. Confidential screens, live access, and source code are not shared. The visual preview is illustrative.'
  },
  fleet: {
    title: 'GSS Fleet Management System', badge: 'Private internal project',
    description: 'Ongoing design maintenance and interface updates for an internal fleet management system.',
    contribution: 'Maintained the system’s design and delivered interface updates as part of my current junior web developer role.',
    stack: [],
    access: 'An internal professional work project. Its technology stack has not been specified, so no technologies are attributed here.'
  }
};
const dialog = document.querySelector('#project-dialog');
let projectTrigger;
let returnToProject = true;
if (typeof dialog.showModal === 'function') {
  document.documentElement.classList.add('js-dialogs');
  document.querySelectorAll('.project-open').forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    const project = projects[link.dataset.project];
    if (!project) return;
    projectTrigger = link;
    returnToProject = true;
    document.querySelector('#dialog-title').textContent = project.title;
    document.querySelector('#dialog-badge').textContent = project.badge;
    document.querySelector('#dialog-description').textContent = project.description;
    document.querySelector('#dialog-contribution').textContent = project.contribution;
    document.querySelector('#dialog-access').textContent = project.access;
    const tags = document.querySelector('#dialog-tags');
    tags.replaceChildren(...project.stack.map(name => {
      const tag = document.createElement('li');
      tag.textContent = name;
      return tag;
    }));
    tags.hidden = project.stack.length === 0;
    document.querySelector('#dialog-stack-heading').hidden = project.stack.length === 0;
    dialog.showModal();
    document.body.classList.add('dialog-is-open');
  }));
  document.querySelectorAll('.dialog-close').forEach(button => button.addEventListener('click', () => dialog.close()));
  // Keep Tab within the dialog even in embedded browsers with different native focus behavior.
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const controls = [...dialog.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled])')]
      .filter(control => control.getClientRects().length > 0);
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('dialog-is-open');
    if (returnToProject) projectTrigger?.focus({ preventScroll: true });
  });
  document.querySelector('.dialog-contact').addEventListener('click', () => {
    returnToProject = false;
    dialog.close();
    const title = document.querySelector('#contact-title');
    title.setAttribute('tabindex', '-1');
    title.focus({ preventScroll: true });
  });
}

// Draft creation stays local. The visitor explicitly opens their own email app.
const form = document.querySelector('#contact-form');
const submitButton = form.querySelector('[type=submit]');
const result = document.querySelector('.draft-result');
const draftLink = document.querySelector('#draft-link');
const nameField = form.elements.name;
const messageField = form.elements.message;
form.addEventListener('input', event => {
  event.target.setCustomValidity?.('');
  result.hidden = true;
});
form.addEventListener('change', () => { result.hidden = true; });
form.addEventListener('submit', event => {
  event.preventDefault();
  nameField.setCustomValidity(nameField.value.trim() ? '' : 'Please enter your name.');
  messageField.setCustomValidity(messageField.value.trim() ? '' : 'Please enter a message.');
  if (!form.reportValidity()) return;
  submitButton.disabled = true;
  submitButton.setAttribute('aria-busy', 'true');
  submitButton.querySelector('.submit-label').textContent = 'Preparing…';
  requestAnimationFrame(() => {
    try {
      const name = nameField.value.trim();
      const email = form.elements.email.value.trim();
      const topic = form.elements.topic.value;
      const message = messageField.value.trim();
      const body = 'Hi Khin Soe Thwel,\n\n' + message + '\n\n' + name + '\nReply to: ' + email;
      draftLink.href = 'mailto:thwel4186@gmail.com?subject=' + encodeURIComponent(topic + ' — ' + name) + '&body=' + encodeURIComponent(body);
      result.hidden = false;
    } finally {
      submitButton.disabled = false;
      submitButton.removeAttribute('aria-busy');
      submitButton.querySelector('.submit-label').textContent = 'Prepare email draft';
    }
  });
});

// Animation is progressive enhancement: content and controls work without GSAP.
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  media.add({
    motion: '(prefers-reduced-motion: no-preference)',
    desktop: '(min-width: 701px)',
    finePointer: '(hover: hover) and (pointer: fine)'
  }, context => {
    const { motion, desktop, finePointer } = context.conditions;
    if (!motion) return;
    const entrance = gsap.timeline({ defaults: { ease: 'power3.out' } });
    const enter = (selector, settings, position) => {
      const targets = gsap.utils.toArray(selector);
      if (targets.length) entrance.from(targets, settings, position);
    };
    enter('.hero-portrait', { opacity: 0, y: 20, scale: .96, duration: .9 }, .05);
    enter('.hero-copy .introduction', { opacity: 0, y: 16, duration: .65 }, .05);
    enter('.headline-line', { opacity: 0, y: 30, duration: .85, stagger: .1 }, .13);
    enter('.hero-copy .bio, .hero-actions', { opacity: 0, y: 18, duration: .75, stagger: .1 }, .35);
    enter('.hero-visual', { opacity: 0, y: 22, scale: .96, duration: 1.05 }, .15);
    gsap.utils.toArray('.reveal').forEach(element => {
      gsap.from(element, {
        opacity: 0, y: 24, duration: .8, ease: 'power3.out',
        scrollTrigger: { trigger: element, start: 'top 94%', once: true }
      });
    });
    if (desktop) {
      gsap.to('.sculpture-wrap', {
        y: -32, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 }
      });
    }
    if (!(desktop && finePointer)) return;
    const controller = new AbortController();
    const signal = controller.signal;
    const light = document.querySelector('.cursor-light');
    let ambientFrame = 0;
    let mouseX = 0;
    let mouseY = 0;
    window.addEventListener('pointermove', event => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (!ambientFrame) ambientFrame = requestAnimationFrame(() => {
        light.style.transform = 'translate3d(' + (mouseX - 300) + 'px,' + (mouseY - 300) + 'px,0)';
        light.style.opacity = '1';
        ambientFrame = 0;
      });
    }, { passive: true, signal });
    document.addEventListener('pointerleave', () => { light.style.opacity = '0'; }, { signal });
    document.querySelectorAll('.magnetic').forEach(button => {
      const moveX = gsap.quickTo(button, 'x', { duration: .35, ease: 'power2.out' });
      const moveY = gsap.quickTo(button, 'y', { duration: .35, ease: 'power2.out' });
      button.addEventListener('pointermove', event => {
        const box = button.getBoundingClientRect();
        moveX((event.clientX - box.left - box.width / 2) * .12);
        moveY((event.clientY - box.top - box.height / 2) * .16);
      }, { passive: true, signal });
      button.addEventListener('pointerleave', () => { moveX(0); moveY(0); }, { signal });
      button.addEventListener('blur', () => { moveX(0); moveY(0); }, { signal });
    });
    document.querySelectorAll('.tilt-card').forEach(card => {
      card.addEventListener('pointermove', event => {
        const box = card.getBoundingClientRect();
        card.style.setProperty('--tilt-x', ((.5 - (event.clientY - box.top) / box.height) * 5).toFixed(2) + 'deg');
        card.style.setProperty('--tilt-y', (((event.clientX - box.left) / box.width - .5) * 5).toFixed(2) + 'deg');
      }, { passive: true, signal });
      card.addEventListener('pointerleave', () => {
        card.style.removeProperty('--tilt-x');
        card.style.removeProperty('--tilt-y');
      }, { signal });
    });
    return () => {
      controller.abort();
      cancelAnimationFrame(ambientFrame);
      light.style.opacity = '0';
      document.querySelectorAll('.tilt-card').forEach(card => {
        card.style.removeProperty('--tilt-x');
        card.style.removeProperty('--tilt-y');
      });
    };
  });
}
