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
const works = [
    { title: "Reel Edit 1", category: "Instagram" },
    { title: "Wedding Treaser", category: "Premiere Pro" },
    { title: "Cinematic Cut", category: "Davinci Resolve" },
    { title: "VFX Shot", category: "After Effects" },
    { title: "Music Video", category: "Davinci Resolve" },
    { title: "Short Film", category: "Premiere Pro"}
];

const galleryContainer = document.getElementById("gallery-container");

if (galleryContainer) {
    works.forEach(function (work, index) {
        const item = document.createElement("div");
        item.classList.add("gallery-item");
        item.innerHTML = `<strong>${work.title}</strong><br><small>${work.category}</small>`;

        if (index === 0) {
            item.classList.add("featured");
        }

        galleryContainer.appendChild(item);
    });
}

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