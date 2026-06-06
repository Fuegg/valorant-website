document.addEventListener("DOMContentLoaded", function () {
    // Vérifie si l'utilisateur est connecté
    if (localStorage.getItem('isLoggedIn') === 'true') {
        // Si l'utilisateur est connecté, on le redirige vers la page de déconnexion
        window.location.href = 'deconnexion.html';
    }
})