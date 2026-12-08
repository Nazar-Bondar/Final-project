(() => {
  'use strict';

  const DATA_URL = 'data/data.json';

  function escapeHtml(value) {
    return String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function renderStars(rating) {
    const safeRating = Math.max(1, Math.min(5, Number(rating) || 5));
    let html = '';
    for (let i = 1; i <= 5; i++) {
      const iconId = i <= safeRating ? '#icon-star' : '#icon-star-outline';
      html += `<svg class="icon-svg inline-block w-[1em] h-[1em] fill-current shrink-0 align-middle" aria-hidden="true"><use href="${iconId}"></use></svg>`;
    }
    return html;
  }

  function buildServiceCard(service) {
    const iconHtml = service.icon
      ? `<div class="w-12 h-12 rounded-[10px] bg-surface-mint/70 dark:bg-emerald-950/60 flex items-center justify-center p-2 mb-4">
          <img src="${escapeHtml(service.icon)}" alt="" width="36" height="36" class="w-9 h-9 object-contain" loading="lazy" aria-hidden="true">
        </div>`
      : '';

    return `
      <article class="service-card bg-surface-default dark:bg-slate-900 border border-border-subtle dark:border-slate-800 rounded-[12px] p-6 flex flex-col shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md hover:border-border-accent">
        ${iconHtml}
        <h3 class="card-title font-heading text-[22px] leading-[1.3] font-semibold mb-2 text-ink-primary dark:text-slate-100">${escapeHtml(service.title)}</h3>
        <p class="card-desc text-[14px] text-ink-secondary dark:text-slate-300 leading-[1.45] mb-4 flex-grow">${escapeHtml(service.description)}</p>
        <div class="card-meta flex gap-2 mb-3">
          <span class="badge-tag inline-block bg-surface-card dark:bg-slate-800 text-ink-primary dark:text-slate-200 px-2 py-1 rounded-[4px] text-[12px] font-semibold">${escapeHtml(service.badge)}</span>
        </div>
        <a href="contacts.html#booking" class="btn btn-card inline-flex items-center justify-center gap-2 min-h-[44px] px-[18px] py-[10px] rounded-[8px] text-[14px] font-semibold cursor-pointer border border-transparent transition-colors duration-150 w-full bg-primary text-white mt-4 hover:bg-primary-hover">
          Записатись на діагностику
          <svg class="icon-svg icon-inline inline-block w-[1em] h-[1em] fill-current shrink-0 align-middle ml-[2px]" aria-hidden="true"><use href="#icon-arrow-right"></use></svg>
        </a>
      </article>
    `;
  }

  function buildCaseCard(item) {
    return `
      <article class="case-card group bg-surface-default dark:bg-slate-900 rounded-[16px] overflow-hidden border border-border-subtle dark:border-slate-800 shadow-[0_4px_12px_rgba(15,23,42,0.05)] flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_24px_rgba(15,23,42,0.1)]">
        <a
          href="${escapeHtml(item.image)}"
          data-fancybox="repair-gallery"
          data-caption="${escapeHtml(item.caption)}"
          class="case-image-link relative block h-[210px] overflow-hidden cursor-zoom-in"
        >
          <img
            src="${escapeHtml(item.image)}"
            alt="${escapeHtml(item.alt)}"
            width="400"
            height="210"
            loading="lazy"
            decoding="async"
            class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          >
          <span class="case-zoom-badge absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-slate-900/85 hover:bg-primary text-white text-[0.8rem] font-medium px-3 py-1.5 rounded-full backdrop-blur-sm transition-colors duration-200">
            <svg class="icon-svg inline-block w-[1em] h-[1em] fill-current shrink-0 align-middle" aria-hidden="true"><use href="#icon-zoom"></use></svg>
            Збільшити
          </span>
        </a>
        <div class="case-info p-5 flex flex-col flex-grow gap-2.5">
          <h3 class="card-title font-heading text-[22px] leading-[1.3] font-semibold mb-2 text-ink-primary dark:text-slate-100">${escapeHtml(item.title)}</h3>
          <p class="card-desc text-[14px] text-ink-secondary dark:text-slate-300 leading-[1.45] mb-4 flex-grow">${escapeHtml(item.description)}</p>
          <span class="badge-tag inline-block bg-surface-card dark:bg-slate-800 text-ink-primary dark:text-slate-200 px-2 py-1 rounded-[4px] text-[12px] font-semibold mt-auto self-start">${escapeHtml(item.badge)}</span>
        </div>
      </article>
    `;
  }

  function buildTestimonialSlide(review) {
    return `
      <div class="swiper-slide !h-auto !flex">
        <article class="testimonial-card w-full bg-surface-default dark:bg-slate-900 border border-transparent dark:border-slate-800 p-6 rounded-[12px] shadow-sm flex flex-col justify-between gap-3">
          <div class="rating inline-flex items-center gap-0.5 text-feedback-warning text-[16px]" aria-label="Оцінка ${escapeHtml(review.rating)} з 5">
            ${renderStars(review.rating)}
          </div>
          <p class="testimonial-text italic text-ink-secondary dark:text-slate-300 flex-grow">${escapeHtml(review.text)}</p>
          <strong class="testimonial-author font-bold text-ink-primary dark:text-slate-100">${escapeHtml(review.author)}</strong>
        </article>
      </div>
    `;
  }

  async function loadSiteData() {
    const servicesGrid = document.querySelector('.services-grid');
    const casesGrid = document.querySelector('.cases-grid');
    const testimonialsWrapper = document.querySelector('.testimonials-swiper .swiper-wrapper');

    if (!servicesGrid && !casesGrid && !testimonialsWrapper) return;

    try {
      const response = await fetch(DATA_URL, { cache: 'no-cache' });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();

      if (servicesGrid && Array.isArray(data.services)) {
        servicesGrid.innerHTML = data.services.map(buildServiceCard).join('');
      }

      if (casesGrid && Array.isArray(data.cases)) {
        casesGrid.innerHTML = data.cases.map(buildCaseCard).join('');
        document.dispatchEvent(new CustomEvent('cases:loaded'));
      }

      if (testimonialsWrapper && Array.isArray(data.testimonials)) {
        testimonialsWrapper.innerHTML = data.testimonials.map(buildTestimonialSlide).join('');
        document.dispatchEvent(new CustomEvent('testimonials:loaded'));
      }
    } catch (err) {
      console.warn('Не вдалося завантажити data/data.json:', err);
      const fallback = '<p class="col-span-full text-sm text-ink-secondary dark:text-slate-300">Не вдалося завантажити data/data.json. Відкрийте проєкт через Live Server або локальний вебсервер.</p>';
      if (servicesGrid && !servicesGrid.children.length) servicesGrid.innerHTML = fallback;
      if (casesGrid && !casesGrid.children.length) casesGrid.innerHTML = fallback;
    }
  }

  document.addEventListener('DOMContentLoaded', loadSiteData);
})();
