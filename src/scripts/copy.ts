for (const button of document.querySelectorAll<HTMLButtonElement>('[data-copy]')) {
  const label = button.textContent;
  let back: number | undefined;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy!);
      button.textContent = button.dataset.done!;
    } catch {
      button.textContent = button.dataset.failed!;
    }
    clearTimeout(back);
    back = window.setTimeout(() => (button.textContent = label), 1600);
  });
}
