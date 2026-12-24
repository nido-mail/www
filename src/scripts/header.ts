const root = document.documentElement;
const bar = document.querySelector<HTMLElement>('#bar')!;
const menu = document.querySelector<HTMLElement>('.menu')!;
const button = document.querySelector<HTMLButtonElement>('#menu-button')!;
const mode = document.querySelector<HTMLButtonElement>('#mode')!;

const isOpen = () => button.getAttribute('aria-expanded') === 'true';
let leaving: number | undefined;
function setMenu(open: boolean) {
  clearTimeout(leaving);
  button.setAttribute('aria-expanded', String(open));
}

// Hover is for a mouse only; the short wait on leaving forgives a pointer that strays
menu.addEventListener('pointerenter', (e) => {
  if (e.pointerType === 'mouse') setMenu(true);
});
menu.addEventListener('pointerleave', (e) => {
  if (e.pointerType === 'mouse' && !menu.querySelector(':focus-visible')) {
    leaving = window.setTimeout(() => setMenu(false), 180);
  }
});
// A mouse click lands on a menu that hover has just opened, so it must not close it
button.addEventListener('click', (e) => setMenu((e as PointerEvent).pointerType === 'mouse' || !isOpen()));
menu.addEventListener('focusout', (e) => {
  if (e.relatedTarget && !menu.contains(e.relatedTarget as Node)) setMenu(false);
});
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target as Node)) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && isOpen()) {
    setMenu(false);
    button.focus();
  }
});

const labelMode = () => {
  mode.ariaLabel = (root.dataset.mode === 'light' ? mode.dataset.dark : mode.dataset.light) ?? null;
};
labelMode();
mode.addEventListener('click', () => {
  root.dataset.mode = root.dataset.mode === 'light' ? 'dark' : 'light';
  labelMode();
  try {
    localStorage.setItem('nido-mode', root.dataset.mode);
  } catch {
    // Storage is blocked: the choice lasts until the page closes
  }
});

const onScroll = () => bar.toggleAttribute('data-scrolled', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true });
onScroll();
