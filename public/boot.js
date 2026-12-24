// Runs before the first paint, so neither the theme nor the download button flickers
{
  const root = document.documentElement;
  const ua = navigator.userAgent;
  root.dataset.js = '';
  if (/Windows NT/.test(ua)) root.dataset.os = 'windows';
  else if (/Linux/.test(ua) && !/Android/.test(ua)) root.dataset.os = 'linux';
  try {
    if (localStorage.getItem('nido-mode') === 'light') root.dataset.mode = 'light';
  } catch {
    // Storage is blocked: the dark theme stays
  }
}
