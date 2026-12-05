let allaProjekt = [];

const sokFalt = document.getElementById("p2-search");
const sortering = document.getElementById("p2-sort");

axios.get("projects.json")
    .then(function (svar) {
        allaProjekt = svar.data;
        visaProjekt();
    })
    .catch(function (fel) {
        console.error("Kunde inte läsa in projekten:", fel);
    });

    const bilder = [
    "images/bild1.png",
    "images/bild2.png",
    "images/bild3.png",
    "images/bild4.png",
    "images/bild5.png"
];

let aktuellBild = 0;

const bildElement = document.getElementById("p2-slide-image");
const bildText = document.getElementById("p2-slide-caption");
const foregaendeKnapp = document.getElementById("p2-prev");
const nastaKnapp = document.getElementById("p2-next");

function visaBild() {
    bildElement.src = bilder[aktuellBild];
    bildElement.alt = "Webbplatskoncept, bild " + (aktuellBild + 1);
    bildText.textContent = "Bild " + (aktuellBild + 1) + " av " + bilder.length;

    bildElement.classList.remove("p2-slide-enter");
    void bildElement.offsetWidth;
    bildElement.classList.add("p2-slide-enter");
}

nastaKnapp.addEventListener("click", function () {
    aktuellBild++;

    if (aktuellBild >= bilder.length) {
        aktuellBild = 0;
    }

    visaBild();
});

foregaendeKnapp.addEventListener("click", function () {
    aktuellBild--;

    if (aktuellBild < 0) {
        aktuellBild = bilder.length - 1;
    }

    visaBild();
});

foregaendeKnapp.disabled = false;
nastaKnapp.disabled = false;

visaBild();

function visaProjekt() {
    const projektLista = document.getElementById("p2-project-list");
    projektLista.replaceChildren();

    const sokText = sokFalt.value.trim().toLowerCase();

const filtreradeProjekt = allaProjekt.filter(function (projekt) {
    const text = projekt.titel + " " + projekt.kund + " " + projekt.beskrivning;
    return text.toLowerCase().includes(sokText);
});

filtreradeProjekt.sort(function (a, b) {
    if (sortering.value === "desc") {
        return b.titel.localeCompare(a.titel, "sv");
    }

    return a.titel.localeCompare(b.titel, "sv");
});
filtreradeProjekt.forEach(function (projekt) {
        const kort = document.createElement("article");
        kort.className = "p2-project";

        const rubrik = document.createElement("h3");
        rubrik.textContent = projekt.titel;

        const kund = document.createElement("p");
        kund.textContent = "Kund: " + projekt.kund;

        const beskrivning = document.createElement("p");
        beskrivning.textContent = projekt.beskrivning;

        kort.append(rubrik, kund, beskrivning);
        projektLista.append(kort);
    });
}

sokFalt.addEventListener("input", visaProjekt);
sortering.addEventListener("change", visaProjekt);