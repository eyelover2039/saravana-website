console.log("Hello Saravana! JavaScript Ready!");
document.addEventListener("DOMContentLoaded", function () {
    const toggleBtn = document.getElementById("dark-mode-toggle");
    const rootElement = document.documentElement;

    if (localStorage.getItem("theme") === "dark") {
        rootElement.classList.add("dark-mode");
        if (toggleBtn) {
            toggleBtn.textContent = "☀️ Light Mode";
        }
    }

    if (toggleBtn) {
        toggleBtn.addEventListener("click", function () {
            rootElement.classList.toggle("dark-mode");

            if (rootElement.classList.contains("dark-mode")) {
                localStorage.setItem("theme", "dark");
                toggleBtn.textContent = "☀️ Light Mode";
            } else {
                localStorage.setItem("theme", "light");
                toggleBtn.textContent = "🌙 Dark Mode";
            }
        });
    }
});
const revealElements = document.querySelectorAll("h1, h2, h3, h4, h5, p, list-box li, img, .gallery-item, .list-box, .quote-box, .social-links, .about-box, .contact-form, .contact-me-box");

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        } else {
            entry.target.classList.remove("active");
        }
    });
}, { threshold: 0.1});

revealElements.forEach(function (el) {
    el.classList.add("reveal");
    observer.observe(el)
});