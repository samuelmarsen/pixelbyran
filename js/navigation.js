const navButton = document.querySelector(".navicon");
const navList = document.querySelector(".nav");

if (navButton && navList) {
    const desktop = window.matchMedia("(min-width: 768px)");

    function setMenuOpen(isOpen) {
        navList.classList.toggle("nav--open", isOpen);
        navButton.setAttribute("aria-expanded", String(isOpen));
        navButton.setAttribute("aria-label", isOpen ? "Stäng meny" : "Öppna meny");
    }

    navButton.addEventListener("click", function () {
        setMenuOpen(!navList.classList.contains("nav--open"));
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && navList.classList.contains("nav--open")) {
            setMenuOpen(false);
            navButton.focus();
        }
    });

    // Datorn visar länkarna direkt. Återställ mobilmenyn inför nästa breddbyte.
    desktop.addEventListener("change", function (event) {
        if (event.matches) {
            setMenuOpen(false);
        }
    });
}
