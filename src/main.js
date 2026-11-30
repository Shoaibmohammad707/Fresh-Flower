
import './css/style.css';

//  MOBILE SIDE MENU

const menu = document.querySelector('#mobileSideMenu');
const overlay = document.querySelector('#menuOverlay');
const openBtn = document.querySelector('#mobileMenuBtn');
const closeBtn = document.querySelector('#closeMenuBtn');

function closeMenu() {
    menu?.classList.add('-translate-x-full');
    overlay?.classList.add('hidden');
}

if (openBtn) {
    openBtn.onclick = () => {
        menu?.classList.remove('-translate-x-full');
        overlay?.classList.remove('hidden');
    };
}
if (closeBtn) closeBtn.onclick = closeMenu;
if (overlay) overlay.onclick = closeMenu;

//  SCROLL TO TOP BUTTON

const scrollTopBtn = document.querySelector('#scrollTopBtn');

window.onscroll = () => {
    if (!scrollTopBtn) return;
    if (window.scrollY > 100) {
        scrollTopBtn.classList.remove('hidden');
    } else {
        scrollTopBtn.classList.add('hidden');
    }
};

if (scrollTopBtn) scrollTopBtn.onclick = () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
};
// scrol
const stickyNavLogo = document.querySelector('#stickyNavLogo');
const stickyNavInner = document.querySelector('#stickyNavInner');
const stickyNavLinks = stickyNavInner?.querySelector('ul');

function updateStickyNav() {
    const isScrolled = window.scrollY >= 130 && window.innerWidth >= 768;

    stickyNavLogo?.classList.toggle('hidden', !isScrolled);

    stickyNavInner?.classList.toggle('justify-between', isScrolled);
    stickyNavInner?.classList.toggle('justify-center', !isScrolled);

    stickyNavLinks?.classList.toggle('flex-1', isScrolled);
    stickyNavLinks?.classList.toggle('justify-end', isScrolled);
    stickyNavLinks?.classList.toggle('justify-center', !isScrolled);
}

window.addEventListener('scroll', updateStickyNav);
window.addEventListener('resize', updateStickyNav);

updateStickyNav();
// ========================================
// 4. CART SIDEBAR
// Open and Close Cart
// ========================================
const cartSidebar = document.querySelector('#cartSidebar');
const cartOverlay = document.querySelector('#cartOverlay');
const openCartBtn = document.querySelector('#openCartBtn');
const closeCartBtn = document.querySelector('#closeCartBtn');

function closeCart() {
    cartSidebar?.classList.add('translate-x-full');
    cartOverlay?.classList.add('hidden');
}

if (openCartBtn) {
    openCartBtn.onclick = () => {
        cartSidebar?.classList.remove('translate-x-full');
        cartOverlay?.classList.remove('hidden');
    };
}
if (closeCartBtn) closeCartBtn.onclick = closeCart;
if (cartOverlay) cartOverlay.onclick = closeCart;

// ========================================
// 5. HERO SLIDER
// Previous and Next Slide
// ========================================
const slides = document.querySelectorAll('.hero-slide');

const prevBtn = document.querySelector('#prevSlide');
const nextBtn = document.querySelector('#nextSlide');
const dots = document.querySelectorAll('.slide-dot');

let currentSlide = 0;


// Show Selected Hero Slide
function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.toggle('opacity-0', i !== index);
    });

    dots.forEach((dot, i) => {
        dot.classList.toggle('bg-[#ed5275]', i === index);
        dot.classList.toggle('bg-gray-400', i !== index);
    });

    animateText();
}


// Next Slide Button
if (nextBtn) {
    nextBtn.onclick = () => {
        currentSlide++;

        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }

        showSlide(currentSlide);
    };
}

// Previous Slide Button
// Previous Slide Button
if (prevBtn) {
    prevBtn.onclick = () => {
        currentSlide--;

        if (currentSlide < 0) {
            currentSlide = slides.length - 1;
        }

        showSlide(currentSlide);
    };
}
// Hero Slider Dots
dots.forEach((dot, index) => {
    dot.onclick = () => {
        currentSlide = index;
        showSlide(currentSlide);
    };
});

// HERO TEXT ANIMATION
function animateText() {
    const texts = [
        document.querySelector('#heroTitle'),
        document.querySelector('#heroSubtitle'),
        document.querySelector('#heroDescription'),
        document.querySelector('#heroShopBtn')
    ];

    texts.forEach((text, index) => {
        if (!text) return;
        text.style.transition = 'none';
        text.style.opacity = '0';
        text.style.transform = 'translateY(30px)';

        text.offsetHeight;

        setTimeout(() => {
            text.style.transition = 'all 700ms ease';
            text.style.opacity = '1';
            text.style.transform = 'translateY(0)';
        }, index * 300);
    });
}

// ========================================
// 7. DEAL OF THE DAY
// Countdown Timer
// ========================================
const countdownTime = Date.now() + (407 * 24 * 60 * 60 * 1000);

function updateTimer() {
    let remaining = countdownTime - Date.now();

    if (remaining <= 0) {
        remaining = 0;
    }

    const days = Math.floor(remaining / (1000 * 60 * 60 * 24));
    const hours = Math.floor((remaining / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((remaining / (1000 * 60)) % 60);
    const seconds = Math.floor((remaining / 1000) % 60);

    document.querySelector('#timerDays').textContent = days;
    document.querySelector('#timerHours').textContent = hours;
    document.querySelector('#timerMinutes').textContent = minutes;
    document.querySelector('#timerSeconds').textContent = seconds;
}


// Start Countdown Timer
if (document.querySelector('#timerDays')) {
    updateTimer();
    setInterval(updateTimer, 1000);
}

// 8. TOP PRODUCTS SLIDER
// Product Images Swiper
if (document.querySelector('.topProductSwiper') && typeof Swiper !== 'undefined') {
const topSwiper = new Swiper('.topProductSwiper', {

    slidesPerView: 2,
    spaceBetween: 20,
    speed: 800,
    loop: true,

    navigation: {
        nextEl: '#topNext',
        prevEl: '#topPrev',
    },

    breakpoints: {
        768: {
            slidesPerView: 4,
            spaceBetween: 20
        }
    }

});
}

// 9. LATEST NEWS SLIDER
// Five News Images Swiper

if (document.querySelector('.latestNewsSwiper') && typeof Swiper !== 'undefined') {

    const newsSwiper = new Swiper('.latestNewsSwiper', {
        slidesPerView: 3,
        spaceBetween: 30,
        speed: 800,
        loop: true,

        navigation: {
            nextEl: '.news-next',
            prevEl: '.news-prev',
        },

        breakpoints: {
            0: {
                slidesPerView: 1,
                spaceBetween: 20
            },
            640: {
                slidesPerView: 2,
                spaceBetween: 25
            },
            1024: {
                slidesPerView: 3,
                spaceBetween: 30
            }
        }
    });

}

// 10. LOGO / BRAND SLIDER
// Brand Logos Swiper

if (document.querySelector('.logoSwiper') && typeof Swiper !== 'undefined') {
    const logoSwiper = new Swiper(".logoSwiper", {
        slidesPerView: 6,
        spaceBetween: 30,
        speed: 1000,
        loop: true,
        autoplay: false,
        grabCursor: true,
        allowTouchMove: true,

        breakpoints: {
            0: {
                slidesPerView: 2,
                spaceBetween: 20
            },
            640: {
                slidesPerView: 3,
                spaceBetween: 30
            },
            1024: {
                slidesPerView: 6,
                spaceBetween: 30
            }
        }
    });
}


// QUICK VIEW POPUP
const quickViewModal = document.querySelector('#quickViewModal');
const closeQuickView = document.querySelector('#closeQuickView');

if (quickViewModal) {

    // Open Popup
    document.querySelectorAll('.quickViewBtn, .relatedQuickView').forEach((button) => {
        button.addEventListener('click', () => {
            quickViewModal.classList.remove('hidden');
            quickViewModal.classList.add('flex');
        });
    });

    // Close Button
    if (closeQuickView) {
        closeQuickView.addEventListener('click', () => {
            quickViewModal.classList.add('hidden');
            quickViewModal.classList.remove('flex');
        });
    }

    // Click Outside
    quickViewModal.addEventListener('click', (e) => {
        if (e.target === quickViewModal) {
            quickViewModal.classList.add('hidden');
            quickViewModal.classList.remove('flex');
        }
    });

    // ESC Key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            quickViewModal.classList.add('hidden');
            quickViewModal.classList.remove('flex');
        }
    });
}

// Quantity Plus Minus
const plus = document.querySelector('#quickViewPlus');
const minus = document.querySelector('#quickViewMinus');
const qty = document.querySelector('#quickViewQty');

if (plus && minus && qty) {

    plus.addEventListener('click', () => {
        qty.textContent = Number(qty.textContent) + 1;
    });

    minus.addEventListener('click', () => {
        if (Number(qty.textContent) > 1) {
            qty.textContent = Number(qty.textContent) - 1;
        }
    });
}

// ADD TO CART SUCCESS POPUP
const addCartModal = document.querySelector('#addCartModal');
const closeAddCart = document.querySelector('#closeAddCart');

if (addCartModal) {

    document.querySelectorAll('.addToCartBtn, .outerAddToCartBtn, .relatedAddToCart').forEach((button) => {
        button.addEventListener('click', () => {

            // Quick View band karna
            if (quickViewModal) {
                quickViewModal.classList.add('hidden');
                quickViewModal.classList.remove('flex');
            }

            // Success Popup kholna
            addCartModal.classList.remove('hidden');
            addCartModal.classList.add('flex');
        });

    });

    // Close Button
    if (closeAddCart) {
        closeAddCart.addEventListener('click', () => {
            addCartModal.classList.add('hidden');
            addCartModal.classList.remove('flex');
        });
    }

    // Outside Click
    addCartModal.addEventListener('click', (e) => {
        if (e.target === addCartModal) {
            addCartModal.classList.add('hidden');
            addCartModal.classList.remove('flex');
        }
    });
}

const shopGrid = document.querySelector('#shopProductsGrid');
shopGrid?.classList.add('fontfamily2');
const gridBtn = document.querySelector('#gridViewBtn');
const listBtn = document.querySelector('#listViewBtn');

if (shopGrid && gridBtn && listBtn) {

    const products = shopGrid.querySelectorAll('.shopProduct');
    
    gridBtn.onclick = () => {
        shopGrid.classList.remove('list-view');
        shopGrid.classList.remove('grid-cols-1');
        shopGrid.classList.add('grid-cols-2', 'lg:grid-cols-3');

        products.forEach(product => {
            product.classList.remove('hidden');
        });

        gridBtn.classList.add('bg-[#ed5275]', 'text-white');
        listBtn.classList.remove('bg-[#ed5275]', 'text-white');
    };

    listBtn.onclick = () => {
        shopGrid.classList.add('list-view');
        shopGrid.classList.remove('grid-cols-2', 'md:grid-cols-2', 'lg:grid-cols-3');
        shopGrid.classList.add('grid-cols-1');

        products.forEach((product, index) => {
            product.classList.toggle('hidden', index >= 3);
        });

        gridBtn.classList.remove('bg-[#ed5275]', 'text-white');
        listBtn.classList.add('bg-[#ed5275]', 'text-white');
    };
}
// PRODUCT THUMBNAIL SWIPER
if (document.querySelector('.productThumbSwiper')) {

    new Swiper('.productThumbSwiper', {
        direction: 'vertical',
        slidesPerView: 4,
        spaceBetween: 10,
        slidesPerView: 4,
        spaceBetween: 10,
        slidesPerGroup: 1,
        loop: false,
        watchSlidesProgress: true,
        // mousewheel: true,
    });

}
// image slider
const mainProductImage = document.querySelector('#mainProductImage');
const thumbSwiper = document.querySelector('.productThumbSwiper');

document.querySelectorAll('.productThumb').forEach((button, index) => {
    button.addEventListener('click', () => {
        const image = button.querySelector('img');

        mainProductImage.src = image.src;

    

        thumbSwiper.swiper.slideTo(index);

        document.querySelectorAll('.productThumb').forEach(btn => {
            btn.classList.remove('border', 'border-[#ed5275]');
        });

        button.classList.add('border', 'border-[#ed5275]');
    });
});
// PRODUCT TABS
document.querySelectorAll('.productTab').forEach(button => {
    button.addEventListener('click', () => {

        document.querySelectorAll('.productTab').forEach(tab => {
            tab.classList.remove('bg-[#ed5275]');
            tab.classList.add('bg-[#444]');
        });

        button.classList.remove('bg-[#444]');
        button.classList.add('bg-[#ed5275]');

        document.querySelectorAll('.productTabContent').forEach(content => {
            content.classList.add('hidden');
        });

        document.getElementById(button.dataset.tab).classList.remove('hidden');
    });
});
// RELATED PRODUCTS SWIPER
if (document.querySelector('.relatedProductSwiper')) {

    new Swiper('.relatedProductSwiper', {

        slidesPerView: 4,
        slidesPerGroup: 1,
        spaceBetween: 32,

        loop: true,
        speed: 600,

        navigation: {
            nextEl: '.relatedNext',
            prevEl: '.relatedPrev',
        },

        breakpoints: {
            320: {
                slidesPerView: 1,
                spaceBetween: 15,
            },

            640: {
                slidesPerView: 2,
                spaceBetween: 20,
            },

            1024: {
                slidesPerView: 4,
                spaceBetween: 32,
            }
        }

    });

}
// CART QUANTITY PLUS MINUS
document.querySelectorAll('.cartPlus').forEach((btn) => {
    btn.addEventListener('click', () => {
        const qty = btn.parentElement.querySelector('.cartQty');
        qty.textContent = Number(qty.textContent) + 1;
    });
});

document.querySelectorAll('.cartMinus').forEach((btn) => {
    btn.addEventListener('click', () => {
        const qty = btn.parentElement.querySelector('.cartQty');

        if (Number(qty.textContent) > 1) {
            qty.textContent = Number(qty.textContent) - 1;
        }
    });
});

// click here
const showLogin = document.querySelector('#showLogin');
const showCoupon = document.querySelector('#showCoupon');

const loginBox = document.querySelector('#loginBox');
const couponBox = document.querySelector('#couponBox');

showLogin?.addEventListener('click', () => {
    loginBox.classList.toggle('hidden');
});

showCoupon?.addEventListener('click', () => {
    couponBox.classList.toggle('hidden');
});
const accountTabs = document.querySelectorAll('.account-tab');
const accountPanels = document.querySelectorAll('.account-panel');

accountTabs.forEach(tab => {
    tab.addEventListener('click', function (e) {
        e.preventDefault();

        const target = this.dataset.tab;

        accountTabs.forEach(item => {
            item.classList.remove('bg-[#061e1f]', 'text-white');
            item.classList.add('text-[#777]');
        });

        this.classList.add('bg-[#061e1f]', 'text-white');
        this.classList.remove('text-[#777]');

        accountPanels.forEach(panel => {
            panel.classList.add('hidden');
        });

        document.getElementById(target)?.classList.remove('hidden');
    });
});