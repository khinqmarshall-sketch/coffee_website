// Swiper js
new Swiper(".home .mySwiper", {
    slidesPerView: 1,
    loop: true,
    pagination: {
        el: ".home .swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".home .swiper-button-next",
        prevEl: ".home .swiper-button-prev",
    },
});

new Swiper(".review .mySwiper", {
    slidesPerView: 1,
    loop: true,
    pagination: {
        el: ".review .swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".review .swiper-button-next",
        prevEl: ".review .swiper-button-prev",
    },
});

// Nav open close
const body = document.querySelector('body'),
    navMenu = body.querySelector('.menu-content'),
    navOpenBtn = body.querySelector('.navOpen-btn'),
    navCloseBtn = navMenu.querySelector('.navClose-btn');   

    
if(navMenu && navOpenBtn){
navOpenBtn.addEventListener("click", () => {
    navMenu.classList.add("open");
    body.style.overflowY = "hidden";
})
}

if(navMenu && navCloseBtn){
navCloseBtn.addEventListener("click", () => {
    navMenu.classList.remove("open");
    body.style.overflowY = "scroll";
})
}
// Change header bg color
window.addEventListener("scroll", () => {
const scrollY = window.pageYOffset;
    if(scrollY > 5){
        document.querySelector("header").classList.add("header-active");
    }else{
        document.querySelector("header").classList.remove("header-active");
    }
    // Scroll up button
    const scrollUpBtn = document.querySelector(".scrollUp-btn");

    if (scrollUpBtn) {
        if(scrollY > 250){
            scrollUpBtn.classList.add("scrollUp-active");
        } else {
            scrollUpBtn.classList.remove("scrollUp-active");
        }
    }


    // Nav link indicator
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
    const sectionHeight = section.offsetHeight,
            sectionTop = section.offsetTop - 100;

            let navId = document.querySelector(`.menu-content a[href="#${section.id}"]`);
            if(navId){
                if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
                    navId.classList.add("active-navlink");
                } else {
                    navId.classList.remove("active-navlink");
                }
        }

        document.querySelectorAll(".menu-content a").forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("open");
                body.style.overflowY = "scroll";
            });
        });
    });
})
  
// Scroll Reveal Animation
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2500,
    delay: 400,
})

sr.reveal('.section-title, .section-subtitle, .section-description, .brand-image, .testimonial, .newsletter, .logo-content, .newsletter-inputBox, .newsletter-mediaIcon, .footer-content, .footer-links', {interval:100});

sr.reveal('.about-imageContent, .menu-items', {origin: 'left'})
sr.reveal('.about-details, .time-table', {origin: 'right'})