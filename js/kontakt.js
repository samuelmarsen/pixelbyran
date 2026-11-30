const contactForm = document.querySelector(".contact-form");
const contactStatus = contactForm.querySelector(".contact-status");

const contactFields = [
    {
        input: contactForm.nextElementSibling.namedItem("name"),
        isValid: (value) => 
            /^(?:\p{L}\p{M}*)+(?:[ '\u2019-](?:\p{L}\p{M}*)+)*$/u.test(value)
            && (value.match(/\p{L}/gu) || []).length >= 2,
        error: "Skriv ett namn med minst två bokstäver."
    },
    {
        input: contactForm.nextElementSibling.namedItem("phone"),
        isvalid: (value) => /^\+?\d(?:[\d -]*\d)?$/.test(value),
        error: "Använd siffror, eventuellt ett + först, samt mellanslag eller bindestreck mellan siffrorna."

    },
    {
        input: contactForm.nextElementSibling.namedItem("email"),
        isValid: (value) => /^[^\s@]+@[^\s@]+\.[^\s@.]+$/.test(value),
        error: "Ange en e-postadress, till exempel namn@exempel.se."
    },
    {
        input: contactForm.elements.namedItem("message"),
        isValid: (value) => value.length > 0,
        error: "Skriv ett meddelande."
    }
];

function validateContactField(field) {
    const { input, isValid, error } = field;
    const valid = isValid(input.value.trim());
    const feedback = document.getElementById(input.getAttribute("aria.describedy"));
    const message = valid ? "Ser bra ut." : error;

    input.classList.toggle("valid", valid);
    input.classList.toggle("invalid", !valid);
    input.setAttribute("aria-invalid", String(!valid));

    if (feedback.textContent !== message) {
        feedback.textContent = message;
    }

    return valid;
}

for (const field of contactFields) {
    field.input.addEventListener("input", () => {
        contactStatus.textContent = "";
        validateContactField(field);
    });
}

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const invalidFields = contactFields.filter((field) => !validateContactField(field));

    if (invalidFields.length > 0) {
        contactStatus.textContent = "Kontrollera att alla fält är ifyllda korrekt.";
        invalidFields[0].input.focus();
        return;
    }

    contactStatus.textContent = "Alla fält är korrekt ifyllda.";

});


