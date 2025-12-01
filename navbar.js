const sidebar = document.getElementById("sidebar");
const hamburger = document.getElementById("hamburger");
const closeBtn = document.getElementById("close-btn");
const overlay = document.getElementById("overlay");
const themeToggle = document.getElementById("theme-toggle");
// Load saved theme
if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-mode");
    themeToggle.innerHTML = '<i class="fa-solid fa-moon" ></i>';
}

// Toggle theme
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    // Change icon
    if (document.body.classList.contains("light-mode")) {
        themeToggle.innerHTML = '<i class="fa-solid fa-moon" style="color: black;"></i>';
        localStorage.setItem("theme", "light");
    } else {
        themeToggle.innerHTML = '<i class="fa-solid fa-sun" style="color: yellow;"></i>';
        localStorage.setItem("theme", "dark");
    }
});
// Toggle sidebar open

hamburger.addEventListener("click", () => {
   hamburger.classList.toggle("active");
    sidebar.classList.toggle("open");
    overlay.classList.toggle("active");
});

// Close sidebar
closeBtn.addEventListener("click", () => {
    sidebar.classList.remove("open");
    overlay.classList.remove("show");
});
// Clicking overlay also closes menu
overlay.addEventListener("click", () => {
    sidebar.classList.remove("open");
    overlay.classList.remove("show");
});
// Dropdown toggle
// Dropdown accordion
document.querySelectorAll(".dropdown-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
        e.preventDefault();

        const content = btn.nextElementSibling;

        // Toggle active class
        content.classList.toggle("open");
    });
});

const collapseBtn = document.getElementById("collapse-btn");

collapseBtn.addEventListener("click", () => {

    sidebar.classList.toggle("collapsed");

    // Change icon direction
    if (sidebar.classList.contains("collapsed")) {
        collapseBtn.innerHTML = `<i class="fa-solid fa-angles-right"></i>`;
    } else {
        collapseBtn.innerHTML = `<i class="fa-solid fa-angles-left"></i>`;
    }
});
