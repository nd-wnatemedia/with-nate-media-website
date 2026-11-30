'use strict';

document.body.classList.add('js-ready');
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const menuButton = document.querySelector('.menu-button');
const menu = document.getElementById('navlinks');
if (menuButton && menu) {
  menuButton.hidden = false;
  const closeMenu = () => {
    menu.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  };
  menuButton.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      closeMenu();
      menuButton.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
  });
  window.matchMedia('(min-width: 721px)').addEventListener('change', closeMenu);
}

const exampleControls = document.querySelector('.example-controls');
if (exampleControls) {
  const buttons = [...exampleControls.querySelectorAll('[data-example]')];
  const panels = [...document.querySelectorAll('[data-panel]')];
  const selectExample = selected => {
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.example === selected)));
    panels.forEach(panel => { panel.hidden = panel.dataset.panel !== selected; });
  };
  selectExample('signup');
  exampleControls.hidden = false;
  buttons.forEach(button => button.addEventListener('click', () => selectExample(button.dataset.example)));
}
