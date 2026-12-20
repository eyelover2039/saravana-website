console.log("Hello Saravana! JavaScript Ready!");
const toggleBtn = document.getElementById("dark-mode-toggle");
const rootElement = document.documentElement; // <html> tag

toggleBtn.addEventListener("click", function () {
    rootElement.classList.toggle("dark-mode");

    if (rootElement.classList.contains("dark-mode")) {
        toggleBtn.textContent = "☀️ Light Mode";
    } else {
        toggleBtn.textContent = "🌙 Dark Mode";
    }
});