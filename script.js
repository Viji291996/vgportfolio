// ===============================
// MOBILE NAVIGATION
// ===============================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );
});

// Close menu after clicking a navigation link

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


// ===============================
// TYPING ANIMATION
// ===============================

const phrases = [
    "Senior Technical Trainer",
    "Academic Lead",
    "Coding Educator",
    "Project Coordinator",
    "Technology Professional"
];

const typingText = document.getElementById("typingText");

let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typeHeadline() {

    const phrase = phrases[phraseIndex];

    typingText.textContent = phrase.slice(0, charIndex);

    if (!deleting && charIndex < phrase.length) {

        charIndex++;

        setTimeout(typeHeadline, 85);

    } else if (deleting && charIndex > 0) {

        charIndex--;

        setTimeout(typeHeadline, 42);

    } else {

        deleting = !deleting;

        if (!deleting) {
            phraseIndex = (phraseIndex + 1) % phrases.length;
        }

        setTimeout(
            typeHeadline,
            deleting ? 1500 : 350
        );
    }
}

typeHeadline();


// ===============================
// SCROLL REVEAL ANIMATION
// ===============================

const revealObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);
            }
        });

    },
    {
        threshold: 0.12
    }
);

document.querySelectorAll(".reveal").forEach(element => {
    revealObserver.observe(element);
});


// ===============================
// SCROLL PROGRESS BAR
// ===============================

const progress = document.getElementById("scrollProgress");

const toTop = document.getElementById("toTop");

function handleScroll() {

    const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

    const percentage =
        scrollable > 0
            ? (window.scrollY / scrollable) * 100
            : 0;

    progress.style.width = `${percentage}%`;

    toTop.classList.toggle(
        "show",
        window.scrollY > 500
    );
}

window.addEventListener(
    "scroll",
    handleScroll,
    { passive: true }
);

handleScroll();


// ===============================
// BACK TO TOP BUTTON
// ===============================

toTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ===============================
// 3D PROFILE TILT ANIMATION
// ===============================

const heroVisual = document.getElementById("heroVisual");

const profileCard = document.getElementById("profileCard");

if (window.matchMedia("(pointer:fine)").matches) {

    heroVisual.addEventListener("mousemove", event => {

        const rect = heroVisual.getBoundingClientRect();

        const x =
            (event.clientX - rect.left) / rect.width - 0.5;

        const y =
            (event.clientY - rect.top) / rect.height - 0.5;

        profileCard.style.animation = "none";

        profileCard.style.transform = `
            translateY(-5px)
            rotateY(${x * 10}deg)
            rotateX(${y * -8}deg)
        `;
    });

    heroVisual.addEventListener("mouseleave", () => {

        profileCard.style.transform = "";

        profileCard.style.animation = "";

    });
}


// ===============================
// AUTOMATIC COPYRIGHT YEAR
// ===============================

document.getElementById("year").textContent =
    new Date().getFullYear();