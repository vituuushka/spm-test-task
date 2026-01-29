$(document).ready(function () {
  const $mobileMenu = $('.mobile-menu');
  const $burger = $('.header__burger');
  const $mobileClose = $('.mobile-menu__close');
  const $mobileLinks = $('.mobile-menu__link');

  $burger.on('click', function () {
    $mobileMenu.addClass('active');
    $('body').addClass('no-scroll');
  });

  function closeMobileMenu() {
    $mobileMenu.removeClass('active');
    $('body').removeClass('no-scroll');
  }

  $mobileClose.on('click', closeMobileMenu);

  $mobileLinks.on('click', closeMobileMenu);

  $mobileMenu.on('click', function (e) {
    if ($(e.target).hasClass('mobile-menu')) {
      closeMobileMenu();
    }
  });

  const $popup = $('#popup');
  const $openPopupBtns = $('.js-open-popup');
  const $closePopupBtns = $('.js-close-popup');

  $openPopupBtns.on('click', function () {
    $popup.addClass('active');
    $('body').addClass('no-scroll');
  });

  function closePopup() {
    $popup.removeClass('active');
    $('body').removeClass('no-scroll');
  }

  $closePopupBtns.on('click', closePopup);

  $(document).on('keydown', function (e) {
    if (e.key === 'Escape' && $popup.hasClass('active')) {
      closePopup();
    }
    if ($popupEtiam.hasClass('active')) {
      closeEtiamPopup();
    }
  });

  const $popupEtiam = $('#popup-etiam');
  const $openEtiamPopupBtns = $('.js-open-etiam-popup');
  const $closeEtiamPopupBtns = $('.js-close-etiam-popup');

  $openEtiamPopupBtns.on('click', function () {
    $popupEtiam.addClass('active');
    $('body').addClass('no-scroll');
  });

  function closeEtiamPopup() {
    $popupEtiam.removeClass('active');
    $('body').removeClass('no-scroll');
  }

  $closeEtiamPopupBtns.on('click', closeEtiamPopup);

  $popupEtiam.find('.popup__overlay').on('click', closeEtiamPopup);

  $('a[href^="#"]').on('click', function (e) {
    const target = $(this.getAttribute('href'));
    if (target.length) {
      e.preventDefault();
      $('html, body')
        .stop()
        .animate(
          {
            scrollTop: target.offset().top - 100,
          },
          800,
        );
    }
  });


  const servicesSwiper = new Swiper('.services__slider', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    navigation: {
      nextEl: '.services__nav--next',
      prevEl: '.services__nav--prev',
    },
    breakpoints: {
      768: {
        slidesPerView: 2,
        spaceBetween: 30,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 30,
      },
    },
  });

  const teamSwiper = new Swiper('.team__slider', {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    centeredSlides: false,
    breakpoints: {
      390: {
        slidesPerView: 1.2,
        spaceBetween: 20,
        centeredSlides: false,
      },
      768: {
        slidesPerView: 2,
        spaceBetween: 30,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 30,
      },
      1200: {
        slidesPerView: 4,
        spaceBetween: 30,
      },
    },
  });

  function initMap() {
    if (typeof ymaps === 'undefined') {
      console.warn('Yandex Maps API not loaded');
      $('#map').html(
        '<div style="background: #e0e0e0; height: 100%; display: flex; align-items: center; justify-content: center; color: #666;">Карта</div>',
      );
      return;
    }

    ymaps.ready(function () {
      const map = new ymaps.Map('map', {
        center: [55.751244, 37.618423],
        zoom: 15,
        controls: ['zoomControl'],
      });

      const placemark = new ymaps.Placemark(
        [55.751244, 37.618423],
        {
          balloonContent: 'Наш офис<br>Адрес: Пушкина 37',
        },
        {
          preset: 'islands#redDotIcon',
        },
      );

      map.geoObjects.add(placemark);
    });
  }

  initMap();

  let lastScroll = 0;
  $(window).on('scroll', function () {
    const currentScroll = $(this).scrollTop();

    if (currentScroll > 100) {
      $('.header').addClass('scrolled');
    } else {
      $('.header').removeClass('scrolled');
    }

    lastScroll = currentScroll;
  });
});

document.addEventListener('DOMContentLoaded', function () {
  const forms = document.querySelectorAll('form');
  forms.forEach((form) => {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
    });
  });
});
