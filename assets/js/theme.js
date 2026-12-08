(() => {
  'use strict';

  const STORAGE_KEY = 'chipbyte-theme';
  let transitionTimer = null;

  function getPreferredTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (_) {
      // ігноруємо недоступність localStorage
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function getTransitionDurationMs() {
    const raw = getComputedStyle(document.documentElement)
      .getPropertyValue('--theme-transition-duration')
      .trim();
    if (!raw) return 250;
    if (raw.endsWith('ms')) return parseFloat(raw) || 0;
    if (raw.endsWith('s')) return (parseFloat(raw) || 0) * 1000;
    return parseFloat(raw) || 250;
  }

  function applyTheme(theme, animate = false) {
    const isDark = theme === 'dark';
    const root = document.documentElement;

    if (animate) {
      const durationMs = getTransitionDurationMs();
      if (durationMs > 0) {
        root.classList.add('theme-transitioning');
        clearTimeout(transitionTimer);
        transitionTimer = setTimeout(() => {
          root.classList.remove('theme-transitioning');
        }, durationMs + 40);
      }
    }

    root.classList.toggle('dark', isDark);

    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute(
        'aria-label',
        isDark ? 'Увімкнути світлу тему' : 'Увімкнути темну тему'
      );
      const sunIcon = btn.querySelector('[data-icon="sun"]');
      const moonIcon = btn.querySelector('[data-icon="moon"]');
      if (sunIcon) sunIcon.classList.toggle('hidden', !isDark);
      if (moonIcon) moonIcon.classList.toggle('hidden', isDark);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(getPreferredTheme(), false);

    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextTheme = document.documentElement.classList.contains('dark')
          ? 'light'
          : 'dark';
        try {
          localStorage.setItem(STORAGE_KEY, nextTheme);
        } catch (_) {
          // ігноруємо помилку запису
        }
        applyTheme(nextTheme, true);
      });
    });
  });
})();
