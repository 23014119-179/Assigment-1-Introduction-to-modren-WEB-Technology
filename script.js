document.addEventListener("DOMContentLoaded", () => {
    // --- Theme Toggle ---
    const themeToggleBtn = document.getElementById("theme-toggle");
    const toggleIcon = themeToggleBtn.querySelector("i");

    // Check for saved theme
    const currentTheme = localStorage.getItem("theme");
    if (currentTheme === "light") {
        document.body.classList.add("light-mode");
        toggleIcon.classList.remove("fa-sun");
        toggleIcon.classList.add("fa-moon");
    } else {
        // Default is dark, so update icon if needed
        toggleIcon.classList.add("fa-sun");
    }

    themeToggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");

        let theme = "dark";
        if (document.body.classList.contains("light-mode")) {
            theme = "light";
            toggleIcon.classList.remove("fa-sun");
            toggleIcon.classList.add("fa-moon");
        } else {
            toggleIcon.classList.remove("fa-moon");
            toggleIcon.classList.add("fa-sun");
        }
        localStorage.setItem("theme", theme);
    });

    // --- Mobile Menu Toggle ---
    const menuToggleBtn = document.getElementById("menu-toggle");
    const sidebar = document.getElementById("sidebar");

    menuToggleBtn.addEventListener("click", () => {
        sidebar.classList.toggle("active");
    });

    // --- Close Mobile Menu When Link is Clicked ---
    // (This improves UX on mobile)
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            if (window.innerWidth <= 900) {
                sidebar.classList.remove("active");
            }
        });
    });

    // Smooth scroll is handled by CSS 'scroll-behavior: smooth'
});
