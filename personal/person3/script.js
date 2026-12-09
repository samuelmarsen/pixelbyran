const projectList = document.querySelector("#p3-projects");
const projectStatus = document.querySelector("#p3-project-status");
const projectSearch = document.querySelector("#p3-search");
const projectSort = document.querySelector("#p3-sort");

let projects = [];

function renderProjects() {
    const query = projectSearch.value.trim().toLocaleLowerCase("sv");

    const visibleProjects = projects.filter((project) => {
        const text = `${project.title} ${project.client} ${project.description}`;
        return text.toLocaleLowerCase("sv").includes(query);
    });

    visibleProjects.sort((first, second) => {
        const order = first.title.localeCompare(second.title, "sv");
        return projectSort.value === "desc" ? -order : order;
    });

    projectList.replaceChildren();

    for (const project of visibleProjects) {
        const listItem = document.createElement("li");
        const title = document.createElement("h3");
        const client = document.createElement("p");
        const description = document.createElement("p");

        title.textContent = project.title;
        client.textContent = `Kund: ${project.client}`;
        description.textContent = project.description;

        listItem.append(title, client, description);
        projectList.append(listItem);
    }

    projectStatus.textContent = visibleProjects.length === 0
        ? "Inga projekt matchar din sökning."
        : `Visar ${visibleProjects.length} av ${projects.length} projekt.`;
}

async function loadProjects() {
    try {
        const response = await axios.get("./projects.json");
        projects = response.data;

        projectSearch.disabled = false;
        projectSort.disabled = false;
        renderProjects();
    } catch (error) {
        projectStatus.textContent = "Projekten kunde inte laddas. Försök att ladda om sidan.";
        console.error(error);
    }
}

projectSearch.addEventListener("input", renderProjects);
projectSort.addEventListener("change", renderProjects);

loadProjects();

const slides = document.querySelectorAll(".p3-slide");
const previousButton = document.querySelector("#p3-previous");
const nextButton = document.querySelector("#p3-next");
const slideNumber = document.querySelector("#p3-slide-number");

let currentSlide = 0;

function changeSlide(step) {
    const oldSlide = slides[currentSlide];
    oldSlide.hidden = true;
    oldSlide.classList.remove("p3-slide-enter");

    currentSlide = (currentSlide + step + slides.length) % slides.length;

    const newSlide = slides[currentSlide];
    newSlide.hidden = false;
    newSlide.classList.add("p3-slide-enter");

    slideNumber.textContent = `Bild ${currentSlide + 1} av ${slides.length}`;
}

previousButton.addEventListener("click", () => changeSlide(-1));
nextButton.addEventListener("click", () => changeSlide(1));