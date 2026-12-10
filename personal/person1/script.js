const slides = [
    { src: "images/slide1.svg", alt: "Bokningssystem för Frisörsalongen Sax" },
    { src: "images/slide2.svg", alt: "Medlemsregister för Idrottsföreningen Kvarnen" },
    { src: "images/slide3.svg", alt: "Webbshop för Lantbutiken Ängen" }
];

let currentSlide = 0;

const slideImage = document.querySelector("#p1-slide-image");
const slideCaption = document.querySelector("#p1-slide-caption");
const prevButton = document.querySelector("#p1-prev");
const nextButton = document.querySelector("#p1-next");

function showSlide() {
    slideImage.src = slides[currentSlide].src;
    slideImage.alt = slides[currentSlide].alt;
    slideCaption.textContent = "Bild " + (currentSlide + 1) + " av " + slides.length;
}

nextButton.addEventListener("click", function () {
    currentSlide++;
    if (currentSlide >= slides.length) {
        currentSlide = 0; 
    }
    showSlide();
});

prevButton.addEventListener("click", function () {
    currentSlide--;
    if (currentSlide < 0) {
        currentSlide = slides.length - 1; 
    }
    showSlide();
});



const projectContainer = document.querySelector("#p1-projects");
const filterInput = document.querySelector("#p1-filter");
const sortSelect = document.querySelector("#p1-sort");

let projects = []; // fylls när JSON-filen har lästs in

function showProjects() {
    const searchText = filterInput.value.toLowerCase();

    
    const filtered = projects.filter(function (project) {
        return project.title.toLowerCase().includes(searchText);
    });

    filtered.sort(function (a, b) {
        return a.title.localeCompare(b.title, "sv");
    });
    if (sortSelect.value === "za") {
        filtered.reverse();
    }

    projectContainer.innerHTML = "";

    if (filtered.length === 0) {
        projectContainer.innerHTML = "<p>Inga projekt matchar sökningen.</p>";
        return;
    }

    for (const project of filtered) {
        projectContainer.innerHTML += `
            <article class="p1-project">
                <h3>${project.title}</h3>
                <p class="p1-client">Kund: ${project.client}</p>
                <p>${project.description}</p>
            </article>
        `;
    }
}

axios.get("projects.json")
    .then(function (response) {
        projects = response.data;
        showProjects();
    })
    .catch(function () {
        projectContainer.innerHTML = "<p>Projekten kunde inte laddas.</p>";
    });


filterInput.addEventListener("input", showProjects);
sortSelect.addEventListener("change", showProjects);


const revealSections = document.querySelectorAll(".p1-reveal");

function revealOnScroll() {
    for (const section of revealSections) {
        const top = section.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {
            section.classList.add("p1-visible");
        }
    }
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll(); 
