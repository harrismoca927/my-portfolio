const sections = document.querySelectorAll("section");
const body = document.getElementById("page");

// bg change
const bgObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bg = entry.target.dataset.bg;
            body.style.backgroundImage = `url(${bg})`;
        }
    });
}, {
    threshold: 0.7
});

// scroll
sections.forEach(section => bgObserver.observe(section));

const fadeElements = document.querySelectorAll(".fade-up");

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.2
});

fadeElements.forEach(el => fadeObserver.observe(el));

// scroll Up
const moveButton = document.getElementById('moveButton');

moveButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});