document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll(
        '.hospitality-section, .resindental-section, .prlo-section, .about-us-section'
    );

    function showMenu(link, section) {
        if (link && section) {
            link.addEventListener('click', (e) => {
                e.preventDefault();

                sections.forEach(sec => sec.classList.add('d-none'));

                section.classList.remove('d-none');
            });
        }
        if (document.querySelector('.btn-close')) {
            document.querySelector('.btn-close').addEventListener('click', () => {
                section.classList.add('d-none');
            });
        }
        const backToMenu = document.querySelectorAll('.back-to-menu');

        backToMenu.forEach((menu) => {
            if(menu) {
                menu.addEventListener('click', () => {
                    section.classList.add('d-none');
                });
            }
        });
        }

    const hospitalLink = document.querySelector('.hospital-link');
    const hospitalSection = document.querySelector('.hospitality-section');
    const resindentalLink = document.querySelector('.resindental-link');
    const resindentalSection = document.querySelector('.resindental-section');
    const projectLocationLink = document.querySelector('.poject-location-link');
    const projectLocationSection = document.querySelector('.prlo-section');
    const aboutUsLink = document.querySelector('.about-us-link');
    const aboutUsSection = document.querySelector('.about-us-section');

    showMenu(hospitalLink, hospitalSection);
    showMenu(resindentalLink, resindentalSection);
    showMenu(projectLocationLink, projectLocationSection);
    showMenu(aboutUsLink, aboutUsSection);

    const navIcons = document.querySelectorAll('.nav-icon');

    navIcons.forEach(icons => {
        if (icons) {
            icons.parentElement.addEventListener('mouseenter', () => {
                icons.classList.remove('d-none')
            });
            icons.parentElement.addEventListener('mouseleave', () => {
                if (!icons.parentElement.classList.contains('active')) {
                    icons.classList.add('d-none');
                }
            });
        }
        if (icons.parentElement.classList.contains('active')) {
            icons.classList.remove('d-none')
        }
        icons.parentElement.addEventListener('click', () => {
            icons.classList.remove('d-none')
        })
    });

    const cities = document.querySelectorAll('.carousel-city-1, .carousel-city-2, .carousel-city-3, .carousel-city-4');
    const carousel = document.querySelector('#carouselExampleFade'); 
    const bsCarousel = new bootstrap.Carousel(carousel);

    cities.forEach((city, index) => {
        city.addEventListener('click', () => {
            cities.forEach(c => c.classList.remove('city-active'));

            city.classList.add('city-active');

            bsCarousel.to(index);
        });
    });

});
