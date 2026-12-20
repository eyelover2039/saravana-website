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