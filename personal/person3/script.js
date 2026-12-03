const projectList = document.querySelector("#p3-projects");
const projectStatus = document.querySelector("#p3-project-status");

async function loadProjects() {
    try {
        const response = await axios.get("./projects.json");

        for (const project of response.data) {
            const listItem = document.createElement("li");
            const title = document.createElement("h3");
            const client = document.createElement("p");
            const description = document.createElement("p");

            title.textContent = project.title;
            client.textContent = `Kund: ${project.client}`;
            description.textContent = project.description;

            projectList.append(title, client, description);
            projectList.append(listItem);
     }

     projectStatus.textContent = "";
     projectStatus.hidden = true;
    } catch (error) {
        projectStatus.textContent = "Projekten kunde inte laddas. Försök att ladda om sidan.";
        console.error(error);
    }
}

loadProjects();

const slides = document.querySelectorAll(".p3-slide");
const previousButton = document.querySelector("#p3-previous");
const nextButton = document.querySelector("#p3-next");
const slideNumber = document.querySelector("#p3-slide-number");

let currentSlide = 0;

function changeSlide(step) {
    slides[currentSlide].hidden = true;
    currentSlide = (currentSlide + step + slides.length) % slides.length;
    slides[currentSlide].hidden = false;

    slideNumber.textContent = `Bild ${currentSlide + 1} av ${slides.length}`;
}

previousButton.addEventListener("click", () => changeSlide(-1));
nextButton.addEventListener("click", () => changeSlide(1));