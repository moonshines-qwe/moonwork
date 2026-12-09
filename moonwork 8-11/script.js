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
