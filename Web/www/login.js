document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.getElementById("loginForm");
    const loginMessage = document.getElementById("loginMessage"); // Cible l'élément pour afficher les messages

    loginForm.addEventListener("submit", function (event) {
        event.preventDefault(); // Empêche la soumission du formulaire par défaut

        const formData = new FormData(loginForm); // Récupère les données du formulaire

        const xhr = new XMLHttpRequest(); // Crée une nouvelle requête XMLHttpRequest
        xhr.open("POST", "htbin/login.py"); // Définit la méthode et l'URL de la requête

        xhr.onload = function () {
            if (xhr.status === 200) {
                // Si la requête réussit, affiche la réponse dynamiquement
                loginMessage.textContent = xhr.responseText;
                userLogin();
            } else {
                // Si la requête échoue, affiche un message d'erreur
                loginMessage.textContent = "Erreur de connexion.";
                localStorage.setItem('isLoggedIn', 'false');
            }
        };

        xhr.onerror = function () {
            // En cas d'erreur de connexion, affiche un message d'erreur
            loginMessage.textContent = "Erreur de co.";
        };

        xhr.send(formData); // Envoie les données du formulaire
    });
});
