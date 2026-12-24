const input = document.querySelector<HTMLInputElement>('#demo-search')!;
const none = document.querySelector<HTMLElement>('#demo-none')!;
const mail = [...document.querySelectorAll<HTMLElement>('#demo-mail li')].map((row) => ({
  row,
  texts: [...row.querySelectorAll<HTMLElement>('[data-text]')].map((el) => ({ el, text: el.textContent ?? '' })),
}));

// Accents are ignored one character at a time, so positions still match the original text
const plain = (s: string) => [...s].map((c) => c.normalize('NFD')[0].toLowerCase()).join('');

function highlight(el: HTMLElement, text: string, query: string) {
  const at = query ? plain(text).indexOf(query) : -1;
  if (at < 0) return void (el.textContent = text);
  const mark = document.createElement('mark');
  mark.textContent = text.slice(at, at + query.length);
  el.replaceChildren(text.slice(0, at), mark, text.slice(at + query.length));
}

function search() {
  const query = plain(input.value.trim());
  let shown = 0;
  for (const { row, texts } of mail) {
    const hit = shown < 4 && texts.some(({ text }) => plain(text).includes(query));
    row.hidden = !hit;
    if (!hit) continue;
    shown++;
    for (const { el, text } of texts) highlight(el, text, query);
  }
  none.hidden = shown > 0;
}
input.addEventListener('input', search);
// The browser may bring back what was typed before a reload
if (input.value) search();
