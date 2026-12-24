// Which step of the tour crosses the middle of the screen decides the picture beside it
const steps = [...document.querySelectorAll('[data-step]')];
const views = document.querySelectorAll<HTMLElement>('[data-view]');
const tour = new IntersectionObserver(
  (entries) => {
    const now = entries.find((e) => e.isIntersecting);
    if (now) views.forEach((view, i) => (view.dataset.on = String(i === steps.indexOf(now.target))));
  },
  { rootMargin: '-55% 0px -45% 0px' },
);
steps.forEach((step) => tour.observe(step));

// data-scrub="from to": --p goes from 0 to 1 while the element's top travels between those two
// heights of the screen. What is already higher than "from" on arrival starts from where it is.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const scrubs = [...document.querySelectorAll<HTMLElement>('[data-scrub]')].map((el) => {
    const [from, to] = el.dataset.scrub!.split(' ').map(Number);
    return { el, from, to };
  });
  let queued = false;
  const update = () => {
    queued = false;
    const places = scrubs.map(({ el }) => el.getBoundingClientRect().top);
    scrubs.forEach(({ el, from, to }, i) => {
      const start = Math.min(from * innerHeight, places[i] + scrollY);
      const p = (start - places[i]) / (start - to * innerHeight);
      el.style.setProperty('--p', Math.min(Math.max(p, 0), 1).toFixed(4));
    });
  };
  const queue = () => {
    if (!queued) requestAnimationFrame(update);
    queued = true;
  };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  // Fonts and late layout can move things without a scroll
  new ResizeObserver(queue).observe(document.body);
  update();
}
