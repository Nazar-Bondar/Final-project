document.addEventListener('DOMContentLoaded', () => {
  // 1. Ініціалізація Typed.js у Hero-секції
  const typedTarget = document.querySelector('#typed-device');
  if (typedTarget && typeof Typed !== 'undefined') {
    typedTarget.textContent = '';
    new Typed('#typed-device', {
      strings: [
        'ноутбуків',
        'відеокарт',
        'ігрових ПК',
        'комп’ютерів',
        'моніторів'
      ],
      typeSpeed: 65,
      backSpeed: 40,
      backDelay: 1800,
      startDelay: 200,
      loop: true,
      smartBackspace: false
    });
  }

  // 2. Ініціалізація Swiper.js після завантаження відгуків із data/data.json
  let swiperInitialized = false;
  const initTestimonialsSwiper = () => {
    const swiperContainer = document.querySelector('.testimonials-swiper');
    if (swiperInitialized || !swiperContainer || typeof Swiper === 'undefined') return;
    if (!swiperContainer.querySelectorAll('.swiper-slide').length) return;

    swiperInitialized = true;
    new Swiper('.testimonials-swiper', {
      slidesPerView: 1,
      spaceBetween: 24,
      initialSlide: 0,
      rewind: true,
      grabCursor: true,
      autoplay: {
        delay: 4500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true
      },
      pagination: {
        el: '.testimonials-swiper .swiper-pagination',
        clickable: true
      },
      navigation: {
        nextEl: '.testimonials-slider-wrapper .swiper-button-next',
        prevEl: '.testimonials-slider-wrapper .swiper-button-prev'
      },
      breakpoints: {
        640: { slidesPerView: 2, spaceBetween: 20 },
        1024: { slidesPerView: 3, spaceBetween: 24 }
      }
    });
  };

  initTestimonialsSwiper();
  document.addEventListener('testimonials:loaded', initTestimonialsSwiper);

  // 3. Ініціалізація Fancybox після завантаження кейсів із data/data.json
  const initFancybox = () => {
    if (typeof Fancybox === 'undefined') return;
    if (!document.querySelector('[data-fancybox="repair-gallery"]')) return;
    Fancybox.unbind('[data-fancybox="repair-gallery"]');
    Fancybox.bind('[data-fancybox="repair-gallery"]', {
      Thumbs: false,
      Toolbar: {
        display: {
          left: ['infobar'],
          middle: [],
          right: ['zoomIn', 'zoomOut', 'close']
        }
      }
    });
  };

  initFancybox();
  document.addEventListener('cases:loaded', initFancybox);

  // 4. Відео-фасад YouTube (підвантажує iframe тільки після кліку)
  document.querySelectorAll('.video-facade').forEach((btn) => {
    btn.addEventListener('click', () => {
      const videoId = btn.dataset.videoId;
      if (!videoId) return;
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1`;
      iframe.title = 'Промо-відео майстерні Chip & Byte';
      iframe.className = 'absolute inset-0 w-full h-full border-0';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      btn.replaceWith(iframe);
    });
  });
});
