import { split } from './match';

const input = document.querySelector<HTMLInputElement>('#demo-search')!;
const none = document.querySelector<HTMLElement>('#demo-none')!;
const mail = [...document.querySelectorAll<HTMLElement>('#demo-mail li')].map((row) => ({
  row,
  texts: [...row.querySelectorAll<HTMLElement>('[data-text]')].map((el) => ({ el, text: el.textContent ?? '' })),
}));

function search() {
  let shown = 0;
  for (const { row, texts } of mail) {
    const parts = texts.map(({ text }) => split(text, input.value));
    const hit = shown < 4 && parts.some(Boolean);
    row.hidden = !hit;
    if (!hit) continue;
    shown++;
    texts.forEach(({ el, text }, i) => {
      const [before, match, after] = parts[i] ?? [text, '', ''];
      if (!match) return void (el.textContent = text);
      const mark = document.createElement('mark');
      mark.textContent = match;
      el.replaceChildren(before, mark, after);
    });
  }
  none.hidden = shown > 0;
}
input.addEventListener('input', search);
// The browser may bring back what was typed before a reload
if (input.value) search();
