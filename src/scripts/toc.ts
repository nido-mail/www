// Marks in the index the section being read
const links = document.querySelectorAll<HTMLAnchorElement>('#toc a');
const sections = [...document.querySelectorAll<HTMLElement>('#guide > section')];

function update() {
  const top = (section: HTMLElement) => section.getBoundingClientRect().top;
  const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  // The last sections are too short to reach the top, so at the end the one asked for wins
  const now = atEnd
    ? (sections.find((s) => `#${s.id}` === location.hash && top(s) > 0) ?? sections.at(-1))
    : (sections.findLast((s) => top(s) < innerHeight * 0.4) ?? sections[0]);
  for (const link of links) {
    if (link.hash === `#${now?.id}`) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
}
addEventListener('scroll', update, { passive: true });
addEventListener('hashchange', update);
update();
