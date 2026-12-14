import dayIcon from './images/OnDayMode.png';
import nightIcon from './images/OnNightMode.png';

// Day/night theme. The choice lives in localStorage, which Electron keeps on disk,
// so it survives closing and reopening the app.
const STORAGE_KEY = 'theme';

export const getTheme = () => (localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light');

const applyTheme = (theme) => {
  document.documentElement.dataset.theme = theme;
};

// Navbar button: OnDayMode.png while in day mode, OnNightMode.png while in night mode
export const themeToggleData = () => {
  const dark = getTheme() === 'dark';
  return { themeIcon: dark ? nightIcon : dayIcon, themeNext: dark ? 'day' : 'night' };
};

const updateToggleButton = (button) => {
  const { themeIcon, themeNext } = themeToggleData();
  button.querySelector('img').src = themeIcon;
  button.title = `Switch to ${themeNext} mode`;
  button.setAttribute('aria-label', button.title);
};

export const initTheme = () => applyTheme(getTheme());

// The navbar is redrawn on every route change, so this runs after each render
export const attachThemeToggle = () => {
  const button = document.getElementById('themeToggle');
  if (!button) return;
  button.addEventListener('click', () => {
    const next = getTheme() === 'dark' ? 'light' : 'dark';
    localStorage.setItem(STORAGE_KEY, next);
    applyTheme(next);
    updateToggleButton(button);
  });
};
