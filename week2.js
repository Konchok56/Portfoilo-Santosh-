// ============================
// Smooth Scroll for Navigation
// ============================
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const section = document.querySelector(this.getAttribute('href'));
        section.scrollIntoView({ behavior: 'smooth' });
    });
});

// ============================
// Responsive Menu (Hamburger)
// ============================

// Create hamburger button
const hamburger = document.createElement("div");
hamburger.id = "hamburger";
hamburger.innerHTML = "☰";
document.querySelector("header nav").prepend(hamburger);

// Toggle menu on mobile
hamburger.addEventListener("click", () => {
    document.querySelector("nav ul").classList.toggle("show-menu");
});

// ============================
// Form Validation
// ============================
const form = document.querySelector("form");
const sendBtn = document.querySelector("button");

sendBtn.addEventListener("click", function (e) {
    e.preventDefault();

    const name = form.querySelector('input[type="text"]').value.trim();
    const email = form.querySelector('input[type="E-mail"]').value.trim();
    const message = form.querySelectorAll('input[type="text"]')[1].value.trim();

    if (name === "") {
        alert("Please enter your name");
        return;
    }

    if (email === "" || !email.includes("@gmail.com")) {
        alert("Please enter a valid email");
        return;
    }

    if (message === "") {
        alert("Please enter a message");
        return;
    }

    alert("Message sent successfully!");
    form.reset();
});

// ============================
// Pause video while scrolling
// ============================
const video = document.getElementById("video-background");

window.addEventListener("scroll", () => {
    const headerHeight = document.getElementById("abc").offsetHeight;

    if (window.scrollY > headerHeight) {
        video.pause();
    } else {
        video.play();
    }
});
