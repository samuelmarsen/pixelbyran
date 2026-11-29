// Hämta knappen och listan från sidans HTML.
const navButton = document.querySelector(".navicon");
const navList = document.querySelector(".nav");

// Kör bara menykoden om båda elementen finns på sidan.
if (navButton && navList) {
    navButton.addEventListener("click", function () {
        // Lägg till eller ta bort klassen som visar mobilmenyn.
        const isOpen = navList.classList.toggle("nav--open");

        // Berätta för hjälpmedel om menyn är öppen eller stängd.
        navButton.setAttribute("aria-expanded", String(isOpen));

        if (isOpen) {
            navButton.setAttribute("aria-label", "Stäng meny");
        } else {
            navButton.setAttribute("aria-label", "Öppna meny");
        }
    });
}
