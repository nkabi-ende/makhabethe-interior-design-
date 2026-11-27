const projects = [
  ['ribbed-media-wall', 'Backlit TV wall and console', 'media', 'Fitted TV wall with dark ribbed panels and gloss floating cabinetry'],
  ['navy-kitchen', 'Navy and timber kitchen', 'kitchen', 'Navy cupboards and a white waterfall island with slatted timber facing'],
  ['stone-media-wall', 'Stone-look TV feature wall', 'media', 'Stone-look TV panel with backlighting, open shelves and floating drawers'],
  ['stone-media-wall-detail', 'TV feature wall · alternate view', 'media', 'Alternate view of the stone-look panel and full-width floating drawers'],
  ['media-wall-build', 'TV feature wall · assembly', 'media', 'Cabinetry and wall panel during assembly'],
  ['media-wall-fitting', 'TV feature wall · installation', 'media', 'Wide view of the fitted TV wall during installation'],
  ['timber-island', 'Timber island kitchen', 'kitchen', 'White island with timber slats and three pendant lights'],
  ['graphite-and-stone', 'Graphite and stone', 'kitchen', 'Graphite cabinetry with a white island and glass pendants'],
  ['fitted-wardrobe', 'Fitted wardrobe', 'storage', 'Full-height grey fitted wardrobe with open shelving'],
  ['sage-and-brass', 'Sage and brass', 'kitchen', 'Sage green kitchen cabinets with brass handles'],
  ['white-and-walnut', 'White and walnut', 'kitchen', 'White gloss kitchen with timber accents and dark hardware'],
  ['soft-grey', 'Soft grey kitchen', 'kitchen', 'Grey cabinetry, stone-look splashback and mint appliances'],
  ['charcoal-cabinetry', 'Charcoal cabinetry', 'kitchen', 'Charcoal fitted cupboards with black handles and white worktops'],
];
const gallery = document.querySelector('#gallery');
const dialog = document.querySelector('#project');
const projectImage = dialog.querySelector('img');
const projectTitle = dialog.querySelector('h3');
let visibleProjects = projects;
let activeIndex = 0;

function showProject(index) {
  activeIndex = (index + visibleProjects.length) % visibleProjects.length;
  const [file, title, , description] = visibleProjects[activeIndex];
  projectImage.src = 'media/' + file + '.webp';
  projectImage.alt = description;
  projectTitle.textContent = title;
}

const tiles = projects.map(project => {
  const [file, title, , description] = project;
  const tile = document.createElement('button');
  tile.type = 'button';
  tile.className = 'tile';
  const frame = document.createElement('div');
  const image = new Image();
  image.src = 'media/' + file + '.webp';
  image.alt = description;
  image.loading = 'lazy';
  const caption = document.createElement('span');
  caption.textContent = title;
  frame.append(image);
  tile.append(frame, caption);
  tile.addEventListener('click', () => {
    showProject(visibleProjects.indexOf(project));
    dialog.showModal();
  });
  gallery.append(tile);
  return tile;
});

const filters = [...document.querySelectorAll('[data-filter]')];
filters.forEach(button => button.addEventListener('click', () => {
  const category = button.dataset.filter;
  filters.forEach(filter => filter.setAttribute('aria-pressed', String(filter === button)));
  visibleProjects = projects.filter((project, index) => {
    const match = category === 'all' || category === project[2];
    tiles[index].hidden = !match;
    return match;
  });
  document.querySelector('#gallery-status').textContent = visibleProjects.length + ' project photos shown';
  dialog.querySelectorAll('.prev, .next').forEach(control => {
    control.disabled = visibleProjects.length < 2;
  });
}));
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.querySelector('.prev').addEventListener('click', () => showProject(activeIndex - 1));
dialog.querySelector('.next').addEventListener('click', () => showProject(activeIndex + 1));
dialog.addEventListener('click', event => {
  if (event.target === dialog) {
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  }
});
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showProject(activeIndex - 1);
  if (event.key === 'ArrowRight') showProject(activeIndex + 1);
});

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let showcaseMotion;

function syncShowcaseMotion() {
  showcaseMotion?.destroy();
  showcaseMotion = undefined;
  if (!reducedMotion.matches && typeof window.Rellax === 'function') {
    showcaseMotion = new window.Rellax('.showcase-parallax', { speed: -1.25, center: true });
  }
}
syncShowcaseMotion();
reducedMotion.addEventListener('change', syncShowcaseMotion);

const featureSwitch = document.querySelector('.feature-switch');
const featureButtons = [...featureSwitch.querySelectorAll('button')];
const featureImage = document.querySelector('#featured-image');
const featureCaption = document.querySelector('#featured-caption');
featureSwitch.hidden = false;
featureButtons.forEach(button => button.addEventListener('click', () => {
  if (button.getAttribute('aria-pressed') === 'true') return;
  featureButtons.forEach(control => control.setAttribute('aria-pressed', String(control === button)));
  featureImage.src = 'media/' + button.dataset.feature + '.webp';
  featureImage.alt = button.dataset.alt;
  featureImage.dataset.feature = button.dataset.feature;
  featureCaption.textContent = button.dataset.title;
}));

const serviceSelect = document.querySelector('#service');
document.querySelectorAll('.service-quote').forEach(link => link.addEventListener('click', () => {
  serviceSelect.value = link.closest('details').querySelector('summary').textContent.trim();
}));

document.querySelector('#quote').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = form.get('name').trim();
  const service = form.get('service');
  const brief = form.get('brief').trim();
  const message = 'Hi Makhabethe, I’m ' + name + '. I’d like a free quote for: ' + service +
    (brief ? '\n\nProject details: ' + brief : '');
  location.href = 'https://wa.me/27765415489?text=' + encodeURIComponent(message);
});
