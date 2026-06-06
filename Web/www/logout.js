const logoutButton = document.getElementById('logoutButton'); 
if (logoutButton) {
    logoutButton.addEventListener('click', function(event) {
        // Empêcher le comportement par défaut du bouton
        event.preventDefault();
        // Appeler la fonction de déconnexion
        userLogout();
        window.location.href = 'index.html';

    });
}