const slides = [
    {
        title: "Fikapausen",
        image: "images/fikapausen.jpg",
        alt: "Espressokopp och webbsideskoncept i varma terrakottatoner"
    },
    {
        title: "Stigfinnaren",
        image: "images/stigfinnaren.jpg",
        alt: "Mobilskärm och en vandringskarta i ett grönt landskap"
    },
    {
        title: "Formverkstan",
        image: "images/formverkstan.jpg",
        alt: "Handgjord keramik och ett webbutikskoncept i blå toner"
    }
];

const slideImage = document.querySelector("#p4-slide-image");
const slideTitle = document.querySelector("#p4-slide-title");
const slideIndex = document.querySelector("#p4-slide-index");
const previousButton = document.querySelector("#p4-previous");
const nextButton = document.querySelector("#p4-next");
let currentSlide = 0;

function changeSlide(direction) {
    currentSlide = (currentSlide + direction + slides.length) % slides.length;
    const slide = slides[currentSlide];

    slideImage.src = slide.image;
    slideImage.alt = slide.alt;
    slideTitle.textContent = slide.title;
    slideIndex.textContent = `${currentSlide + 1} av ${slides.length}`;

    slideImage.classList.remove("p4-slide-enter");
    // Läs layouten så att CSS-animationen startar om vid varje klick.
    void slideImage.offsetWidth;
    slideImage.classList.add("p4-slide-enter");
}

previousButton.addEventListener("click", function () {
    changeSlide(-1);
});

nextButton.addEventListener("click", function () {
    changeSlide(1);
});

previousButton.disabled = false;
nextButton.disabled = false;

const projectList = document.querySelector("#p4-project-list");
const projectStatus = document.querySelector("#p4-project-status");
const projectSearch = document.querySelector("#p4-search");
const projectSort = document.querySelector("#p4-sort");
let allProjects = [];

function renderProjects(projects) {
    projectList.replaceChildren();

    for (const project of projects) {
        const card = document.createElement("article");
        card.className = "p4-project";

        const title = document.createElement("h3");
        title.textContent = project.title;

        const client = document.createElement("p");
        client.className = "p4-project-client";
        client.textContent = `Kund: ${project.client}`;

        const description = document.createElement("p");
        description.textContent = project.description;

        card.append(title, client, description);
        projectList.append(card);
    }
}

function updateProjects() {
    const search = projectSearch.value.trim().toLocaleLowerCase("sv");
    const visibleProjects = allProjects.filter(function (project) {
        const searchableText = `${project.title} ${project.client} ${project.description}`;
        return searchableText.toLocaleLowerCase("sv").includes(search);
    });

    visibleProjects.sort(function (first, second) {
        const comparison = first.title.localeCompare(second.title, "sv");
        return projectSort.value === "descending" ? -comparison : comparison;
    });

    renderProjects(visibleProjects);
    if (visibleProjects.length === 0) {
        projectStatus.textContent = "Inga projekt matchar din sökning.";
    } else {
        projectStatus.textContent = `${visibleProjects.length} av ${allProjects.length} projekt visas.`;
    }
}

async function loadProjects() {
    projectStatus.textContent = "Laddar projekten…";
    try {
        const response = await axios.get("projects.json", { timeout: 10000 });
        allProjects = response.data;
        updateProjects();
        projectSearch.disabled = false;
        projectSort.disabled = false;
    } catch {
        projectStatus.textContent = "Projekten kunde inte laddas. Ladda om sidan för att försöka igen.";
    }
}

projectSearch.addEventListener("input", updateProjects);
projectSort.addEventListener("change", updateProjects);
loadProjects();
