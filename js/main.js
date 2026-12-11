// Включаем JS-стили только после загрузки скрипта. Без JavaScript навигация остаётся доступной.
document.documentElement.classList.add('js');

// Практическая работа №7 бургер

const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');


function openMenu() {
    if (!burger || !nav) {
        return;
    }

    nav.classList.add('nav--open');
    burger.classList.add('burger--active');
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Закрыть меню');
    document.body.classList.add('no-scroll');
}


function closeMenu() {
    if (!burger || !nav) {
        return;
    }

    nav.classList.remove('nav--open');
    burger.classList.remove('burger--active');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Открыть меню');
    document.body.classList.remove('no-scroll');
}

if (burger && nav) {
    burger.addEventListener('click', function () {
        if (nav.classList.contains('nav--open')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

   
    nav.querySelectorAll('.nav__link').forEach(function (link) {
        link.addEventListener('click', closeMenu);
    });


    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeMenu();
        }
    });


    // Старые Safari используют addListener вместо addEventListener.
    if (window.matchMedia) {
        const desktopQuery = window.matchMedia('(min-width: 768px)');
        const handleDesktopChange = function (event) {
            if (event.matches) closeMenu();
        };

        if (desktopQuery.addEventListener) {
            desktopQuery.addEventListener('change', handleDesktopChange);
        } else if (desktopQuery.addListener) {
            desktopQuery.addListener(handleDesktopChange);
        }
    }

    let startX = 0;

    nav.addEventListener('touchstart', function (event) {
        startX = event.touches[0].clientX;
    }, { passive: true });

    nav.addEventListener('touchend', function (event) {
        const endX = event.changedTouches[0].clientX;

        if (endX - startX > 80) {
            closeMenu();
        }
    }, { passive: true });
}


const toTop = document.querySelector('.to-top');

if (toTop) {
    window.addEventListener('scroll', function () {
        toTop.classList.toggle('is-visible', window.scrollY > 500);
    });

    toTop.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}


// Практическая работа №13 — слайдер отзывов
const reviewTrack = document.querySelector('.reviews__track');

if (reviewTrack) {
    const reviewCards = Array.from(reviewTrack.querySelectorAll('.review'));
    const reviewDots = document.querySelector('.reviews__dots');

    function getReviewStep() {
        const firstCard = reviewCards[0];
        return firstCard ? firstCard.getBoundingClientRect().width + 16 : 0;
    }

    if (reviewDots) {
        reviewCards.forEach((card, index) => {
            const dot = document.createElement('button');
            dot.className = 'reviews__dot';
            dot.type = 'button';
            dot.setAttribute('aria-label', 'Показать отзыв ' + (index + 1));
            dot.addEventListener('click', () => {
                scrollElementBy(reviewTrack, getReviewStep() * index - reviewTrack.scrollLeft);
            });
            reviewDots.appendChild(dot);
        });
    }

    function updateReviewDots() {
        if (!reviewDots) return;
        const activeIndex = Math.round(reviewTrack.scrollLeft / getReviewStep());
        reviewDots.querySelectorAll('button').forEach((dot, index) => {
            dot.setAttribute('aria-current', index === activeIndex ? 'true' : 'false');
        });
    }

    document.querySelectorAll('.slider-btn').forEach((button) => {
        button.addEventListener('click', () => {
            scrollElementBy(reviewTrack, getReviewStep() * Number(button.dataset.dir));
        });
    });
    reviewTrack.addEventListener('scroll', updateReviewDots, { passive: true });
    updateReviewDots();
}

// Общие функции для браузеров без полной поддержки <dialog> и плавной прокрутки.
function openDialog(dialog) {
    if (!dialog) return;

    if (typeof dialog.showModal === 'function') {
        dialog.showModal();
    } else {
        dialog.setAttribute('open', '');
        dialog.classList.add('dialog--fallback');
    }
}

function closeDialog(dialog) {
    if (!dialog) return;

    if (typeof dialog.close === 'function' && !dialog.classList.contains('dialog--fallback')) {
        dialog.close();
    } else {
        dialog.removeAttribute('open');
        dialog.classList.remove('dialog--fallback');
    }
}

function scrollElementBy(element, distance) {
    if (!element) return;

    // Проверяем поддержку smooth-параметра, иначе используем обычную прокрутку.
    if (typeof element.scrollBy === 'function' && 'scrollBehavior' in document.documentElement.style) {
        element.scrollBy({ left: distance, behavior: 'smooth' });
    } else {
        element.scrollLeft += distance;
    }
}

// Практическая работа №13 — модальные окна
 document.querySelectorAll('[data-open-dialog]').forEach((button) => {
    const dialog = document.getElementById(button.dataset.openDialog);
    if (!dialog) return;
    button.addEventListener('click', () => {
        openDialog(dialog);
    });
    dialog.addEventListener('click', (event) => {
        if (event.target === dialog) closeDialog(dialog);
    });
});

// Практическая работа №14 — форма обратной связи
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    const message = contactForm.querySelector('#contact-message');
    const counter = contactForm.querySelector('#message-counter');

    if (message && counter) {
        message.addEventListener('input', () => {
            counter.textContent = message.value.length + ' / 300';
        });
    }

    const phone = contactForm.querySelector('#contact-phone');
    if (phone) {
        phone.addEventListener('focus', () => {
            if (!phone.value) phone.value = '+7 ';
        });
    }

    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();
        contactForm.classList.add('form--checked');

        if (!contactForm.checkValidity()) {
            contactForm.querySelector(':invalid').focus();
            return;
        }

        contactForm.querySelector('.form__success').hidden = false;
        contactForm.reset();
        if (counter) counter.textContent = '0 / 300';
        contactForm.classList.remove('form--checked');
    });
}


// Практическая работа №13 — модальное окно карточки товара в каталоге
const productDialog = document.querySelector('#product-dialog');

if (productDialog) {
    const dialogImage = productDialog.querySelector('.product-dialog__image');
    const dialogCategory = productDialog.querySelector('.product-dialog__category');
    const dialogTitle = productDialog.querySelector('.product-dialog__title');
    const dialogDescription = productDialog.querySelector('.product-dialog__description');
    const dialogPrice = productDialog.querySelector('.product-dialog__price');
    const closeProductDialog = productDialog.querySelector('.product-dialog__close');

    document.querySelectorAll('[data-product-modal]').forEach((button) => {
        button.addEventListener('click', () => {
            const card = button.closest('.product');
            const image = button.querySelector('img');

            if (!card || !image) return;

            const category = card.querySelector('.product__category');
            const title = card.querySelector('.product__title');
            const price = card.querySelector('.product__price');

            dialogImage.src = image.currentSrc || image.src;
            dialogImage.alt = image.alt;
            dialogCategory.textContent = category ? category.textContent : '';
            dialogTitle.textContent = title ? title.textContent : image.alt;
            dialogDescription.textContent = 'Фотография и информация об объявлении Kutte.';
            dialogPrice.textContent = price ? price.textContent : '';

            openDialog(productDialog);
        });
    });

    if (closeProductDialog) {
        closeProductDialog.addEventListener('click', () => {
            closeDialog(productDialog);
        });
    }

    productDialog.addEventListener('click', (event) => {
        if (event.target === productDialog) {
            closeDialog(productDialog);
        }
    });
}



// Запасное поведение для атрибута name у <details> в старых браузерах.
const namedDetails = document.querySelectorAll('details[name]');
namedDetails.forEach((item) => {
    item.addEventListener('toggle', () => {
        if (!item.open) return;
        namedDetails.forEach((otherItem) => {
            if (otherItem !== item && otherItem.getAttribute('name') === item.getAttribute('name')) {
                otherItem.open = false;
            }
        });
    });
});


// ПР16 — выбор качества видео после добавления файлов 480p и 720p.
const responsiveVideo = document.querySelector('[data-responsive-video]');
if (responsiveVideo && window.matchMedia) {
    const mobileVideoQuery = window.matchMedia('(max-width: 767px)');
    const updateVideoSource = function () {
        const nextSource = mobileVideoQuery.matches
            ? responsiveVideo.dataset.mobileSrc
            : responsiveVideo.dataset.desktopSrc;
        if (!nextSource || responsiveVideo.dataset.currentSrc === nextSource) return;
        responsiveVideo.src = nextSource;
        responsiveVideo.dataset.currentSrc = nextSource;
        responsiveVideo.load();
    };
    updateVideoSource();
    if (mobileVideoQuery.addEventListener) {
        mobileVideoQuery.addEventListener('change', updateVideoSource);
    } else if (mobileVideoQuery.addListener) {
        mobileVideoQuery.addListener(updateVideoSource);
    }
}

// ПР16 — лёгкая YouTube-вставка: iframe создаётся только после нажатия.
document.querySelectorAll('[data-youtube-id]').forEach(function (button) {
    button.addEventListener('click', function () {
        const videoId = button.dataset.youtubeId;
        if (!videoId || videoId === 'VIDEO_ID') return;
        const frame = document.createElement('iframe');
        frame.className = 'embed';
        frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(videoId) + '?autoplay=1';
        frame.title = button.dataset.youtubeTitle || 'Видео Kutte';
        frame.loading = 'lazy';
        frame.allow = 'accelerometer; encrypted-media; gyroscope; picture-in-picture';
        frame.allowFullscreen = true;
        button.replaceWith(frame);
    });
});
