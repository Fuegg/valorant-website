// Définir la variable isLoggedIn à false par défaut
// Vérifier si la variable isLoggedIn n'est pas déjà définie dans le stockage local
if (localStorage.getItem('isLoggedIn') === null || localStorage.getItem('isLoggedIn') === undefined) {
    // Si la variable n'est pas définie, initialiser à false
    localStorage.setItem('isLoggedIn', 'false');
}

// Fonction pour connecter l'utilisateur
function userLogin() {
    localStorage.setItem('isLoggedIn', 'true');
}

// Fonction pour déconnecter l'utilisateur
function userLogout() {
    localStorage.setItem('isLoggedIn', 'false');
}
