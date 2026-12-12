const views = {
  cad: {
    src: 'vapor.webp',
    alt: 'Vapor-X CAD model showing the vacuum chamber above the control enclosure.'
  },
  build: {
    src: 'photos/p2-2.webp',
    alt: 'The assembled Vapor-X vacuum dryer on a worktable.'
  },
  pcb: {
    src: 'photos/p2-1.webp',
    alt: 'The custom circuit board designed for Vapor-X.'
  }
};

const stage = document.querySelector('.instrument-stage');
const photo = stage.querySelector('img');
const options = document.querySelector('.view-options');
const buttons = options.querySelectorAll('button');

for (const button of buttons) {
  button.addEventListener('click', () => {
    const mode = button.dataset.mode;
    photo.src = views[mode].src;
    photo.alt = views[mode].alt;
    stage.dataset.view = mode;
    for (const option of buttons) {
      option.setAttribute('aria-pressed', String(option === button));
    }
  });
}
options.hidden = false;
