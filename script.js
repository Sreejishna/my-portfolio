// =========================
// MOBILE MENU
// =========================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });

}


// =========================
// NAVIGATION LINKS
// =========================

const navItems =
    document.querySelectorAll(".nav-links a");


navItems.forEach((link) => {

    link.addEventListener("click", (event) => {

        const targetId =
            link.getAttribute("href");

        if (
            !targetId ||
            !targetId.startsWith("#")
        ) {
            return;
        }

        const targetSection =
            document.querySelector(targetId);

        if (!targetSection) {
            return;
        }

        event.preventDefault();


        // Close mobile menu

        if (navLinks) {
            navLinks.classList.remove("active");
        }


        // Get navbar height

        const header =
            document.querySelector(".header");

        const headerHeight =
            header
                ? header.offsetHeight
                : 0;


        // Calculate position

        const targetPosition =
            targetSection.getBoundingClientRect().top +
            window.pageYOffset -
            headerHeight;


        // Smooth scroll

        window.scrollTo({

            top: targetPosition,

            behavior: "smooth"

        });

    });

});


// =========================
// SECTION ANIMATION
// =========================

const sections =
    document.querySelectorAll(
        ".section, .resume-section"
    );


const observer =
    new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                }

            });

        },

        {
            threshold: 0.10
        }

    );


sections.forEach((section) => {

    observer.observe(section);

});


// =========================
// SHOW HOME
// =========================

const home =
    document.getElementById("home");

if (home) {

    home.classList.add("show");

}


// =========================
// CURRENT YEAR
// =========================

const year =
    document.getElementById("year");

if (year) {

    year.textContent =
        new Date().getFullYear();

}