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


    window.matchMedia('(min-width: 768px)').addEventListener('change', function (event) {
        if (event.matches) {
            closeMenu();
        }
    });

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
                reviewTrack.scrollTo({ left: getReviewStep() * index, behavior: 'smooth' });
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
            reviewTrack.scrollBy({ left: getReviewStep() * Number(button.dataset.dir), behavior: 'smooth' });
        });
    });
    reviewTrack.addEventListener('scroll', updateReviewDots, { passive: true });
    updateReviewDots();
}

// Практическая работа №13 — модальные окна
 document.querySelectorAll('[data-open-dialog]').forEach((button) => {
    const dialog = document.getElementById(button.dataset.openDialog);
    if (!dialog) return;
    button.addEventListener('click', () => {
        if (typeof dialog.showModal === 'function') dialog.showModal();
        else dialog.setAttribute('open', '');
    });
    dialog.addEventListener('click', (event) => {
        if (event.target === dialog) dialog.close();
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
