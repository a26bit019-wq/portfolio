
// ========================================
// 1. MOBILE NAVIGATION MENU
// ========================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuBtn.textContent = isOpen ? "✕" : "☰";
    menuBtn.setAttribute("aria-expanded", isOpen);
});

// Close menu when clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";
        menuBtn.setAttribute("aria-expanded", "false");
    });
});


// ========================================
// 2. TYPING ANIMATION
// ========================================

const typingElement = document.getElementById("typing");

const professions = [
    "Web Developer",
    "College Student",
    "Python Programmer",
    "AI Enthusiast"
];

let professionIndex = 0;
let characterIndex = 0;
let deleting = false;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

function typeEffect() {

    if (reducedMotion) {
        typingElement.textContent = professions[0];
        return;
    }

    const currentProfession = professions[professionIndex];

    if (deleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingElement.textContent = currentProfession.substring(
        0, characterIndex
    );

    let speed = deleting ? 50 : 100;

    if (!deleting && characterIndex === currentProfession.length) {
        deleting = true;
        speed = 1200;
    } else if (deleting && characterIndex === 0) {
        deleting = false;

        professionIndex++;

        if (professionIndex >= professions.length) {
            professionIndex = 0;
        }

        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


// ========================================
// 3. DARK / LIGHT MODE TOGGLE
// ========================================

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-theme");

    const isLight = document.body.classList.contains("light-theme");

    themeToggle.textContent = isLight ? "☾" : "☀";

    themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark theme" : "Switch to light theme"
    );
});


// ========================================
// 4. SCROLL REVEAL ANIMATION
// ========================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !reducedMotion) {

    const revealObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}


// ========================================
// 5. ANIMATED SKILL PROGRESS BARS
// ========================================

const skillBars = document.querySelectorAll(".progress-bar");

if ("IntersectionObserver" in window && !reducedMotion) {

    const skillObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const bar = entry.target;

                bar.style.width = bar.dataset.width;

                observer.unobserve(bar);
            }

        });

    }, {
        threshold: 0.5
    });

    skillBars.forEach(bar => {
        skillObserver.observe(bar);
    });

} else {

    skillBars.forEach(bar => {
        bar.style.width = bar.dataset.width;
    });

}


// ========================================
// 6. BACK TO TOP BUTTON
// ========================================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "instant" : "smooth"
    });

});


// ========================================
// 7. CONTACT FORM VALIDATION
// ========================================

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Check empty fields

    if (!name || !email || !message) {

        formStatus.textContent = "Please fill in all fields.";
        formStatus.style.color = "#ef4444";

        return;
    }

    // Validate email format

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formStatus.textContent = "Please enter a valid email address.";
        formStatus.style.color = "#ef4444";

        return;
    }

    // Check minimum message length

    if (message.length < 10) {

        formStatus.textContent =
            "Message must contain at least 10 characters.";

        formStatus.style.color = "#ef4444";

        return;
    }

    // Frontend demo success message

    formStatus.textContent =
        "Thank you, " + name +
        "! Your form was validated successfully. " +
        "This demo does not send real emails.";

    formStatus.style.color = "#06b6d4";

    contactForm.reset();

});


// ========================================
// 8. AUTOMATIC COPYRIGHT YEAR
// ========================================

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


// ========================================
// 9. ACTIVE NAVIGATION LINK
// ========================================

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

if ("IntersectionObserver" in window) {

    const activeObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                navigationLinks.forEach(link => {

                    link.classList.remove("active");

                    if (
                        link.getAttribute("href") ===
                        "#" + entry.target.id
                    ) {
                        link.classList.add("active");
                    }

                });

            }

        });

    }, {
        rootMargin: "-25% 0px -65% 0px"
    });

    sections.forEach(section => {
        activeObserver.observe(section);
    });

}

