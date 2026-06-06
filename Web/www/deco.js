document.addEventListener("DOMContentLoaded", function () {
    // Vérifie si l'utilisateur est connecté
    if (localStorage.getItem('isLoggedIn') === 'false') {
        // Si l'utilisateur n'est pas connecté, on le redirige vers la page de connexion
        window.location.href = 'connexion.html';
    }
})