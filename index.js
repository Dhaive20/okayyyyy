
// Select the theme toggle button
const themeToggle = document.getElementById("themeToggle");

// Add click event
themeToggle.addEventListener("click", function () {

    // Toggle dark mode
    document.body.classList.toggle("dark-mode");

    // Change button text
    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "☀️ Light Mode";
    } else {
        themeToggle.textContent = "🌙 Dark Mode";
    }
});