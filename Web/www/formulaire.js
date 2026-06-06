document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("registrationForm");
    const lastNameInput = document.getElementById("lastname");
    const firstNameInput = document.getElementById("firstname");
    const birthdateInput = document.getElementById("birthdate");
    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("userpwd");
    const emailInput = document.getElementById("useremail");
    const submitButton = document.getElementById("submitButton");

    // Fonction pour afficher un message d'erreur à côté du champ
    function showErrorMessage(input, message) {
        const errorSpan = document.getElementById(input.id + "Error");
        errorSpan.textContent = message;
        errorSpan.style.visibility = "visible";
    }

    // Fonction pour cacher le message d'erreur dans la page HTML
    function hideErrorMessage(input) {
        const errorSpan = document.getElementById(input.id + "Error");
        errorSpan.textContent = "";
        errorSpan.style.visibility = "hidden";
    }

    // Fonction pour vérifier si date valide
    function isValidDate(dateString) {
        const regex = /^\d{2}\/\d{2}\/\d{4}$/;
        if (!regex.test(dateString)) return false;
        const parts = dateString.split('/');
        const day = parseInt(parts[0], 10);
        const month = parseInt(parts[1], 10);
        const year = parseInt(parts[2], 10);

        // Créer un objet Date en vérifiant si c'est une date valide
        const parsedDate = new Date(year, month - 1, day);

        // Vérifier si l'année, le mois et le jour correspondent à ce qui a été fourni
        return parsedDate.getFullYear() === year &&
            parsedDate.getMonth() === month - 1 &&
            parsedDate.getDate() === day;
    }

    // Fonction pour vérifier la validité du mot de passe
    function isValidPassword(password) {
        const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[-_;!?:\/*&$])[A-Za-z\d-_;!?:\/*&$]{12,}$/;
        return regex.test(password);
    }

    // Fonction pour vérifier la validité de l'email
    function isValidEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    // Fonction pour activer ou désactiver le bouton de soumission
    function toggleSubmitButton() {
        if (lastNameInput.value.trim() !== "" &&
            firstNameInput.value.trim() !== "" &&
            (birthdateInput.value.trim() === "" || isValidDate(birthdateInput.value.trim())) &&
            usernameInput.value.trim().length >= 6 &&
            passwordInput.value.length >= 6 &&
            isValidPassword(passwordInput.value) &&
            isValidEmail(emailInput.value.trim())) {
            submitButton.disabled = false;
        } else {
            submitButton.disabled = true;
        }
    }

    toggleSubmitButton();

    // Écouteurs d'événements pour les champs du formulaire
    lastNameInput.addEventListener("input", function () {
        if (lastNameInput.value.trim() === "") {
            showErrorMessage(lastNameInput, "Nom invalide");
        } else {
            hideErrorMessage(lastNameInput);
        }
        toggleSubmitButton();
    });

    firstNameInput.addEventListener("input", function () {
        if (firstNameInput.value.trim() === "") {
            showErrorMessage(firstNameInput, "Prénom invalide");
        } else {
            hideErrorMessage(firstNameInput);
        }
        toggleSubmitButton();
    });

    birthdateInput.addEventListener("input", function () {
        if (birthdateInput.value.trim() !== "" && !isValidDate(birthdateInput.value.trim())) {
            showErrorMessage(birthdateInput, "Date de naissance invalide");
        } else {
            hideErrorMessage(birthdateInput);
        }
        toggleSubmitButton();
    });

    usernameInput.addEventListener("input", function () {
        if (usernameInput.value.trim().length < 6) {
            showErrorMessage(usernameInput, "Nom d'utilisateur invalide");
        } else {
            hideErrorMessage(usernameInput);
        }
        toggleSubmitButton();
    });

    passwordInput.addEventListener("input", function () { // Vérifie si le mot de passe est valide
        if (passwordInput.value.length < 6 || !isValidPassword(passwordInput.value)) {
            showErrorMessage(passwordInput, "Mot de passe invalide");
        } else {
            hideErrorMessage(passwordInput);
        }
        toggleSubmitButton();
    });

    emailInput.addEventListener("input", function () { // Vérifie si l'email est valide
        if (!isValidEmail(emailInput.value.trim())) {
            showErrorMessage(emailInput, "Adresse email invalide");
        } else {
            hideErrorMessage(emailInput);
        }
        toggleSubmitButton();
    });
});
