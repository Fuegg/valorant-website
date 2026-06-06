document.addEventListener("DOMContentLoaded", function () {
    // Vérifie si l'utilisateur est connecté
    if (localStorage.getItem('isLoggedIn') === 'false') {
        // Si l'utilisateur n'est pas connecté, on le redirige vers la page de connexion
        window.location.href = 'connexion.html';
    }

    // Fonction pour récupérer les messages
    function getMessages() {
        fetch("/htbin/chatget.py")
            .then(response => response.json())
            .then(data => {
                // Affichage des messages
                const chatMessages = document.getElementById("chat-messages");
                chatMessages.innerHTML = "";
                data.forEach(message => {
                    const messageElement = document.createElement("div");
                    messageElement.innerHTML = `<strong>${message.user}</strong> (${message.date} ${message.time}): ${message.msg}`;
                    chatMessages.appendChild(messageElement);
                });
            })
            .catch(error => {
                console.error('Erreur lors de la récupération des messages :', error);
            });
    }

    // Appel initial pour récupérer les messages existants
    getMessages();

    // Écouteur d'événement pour le formulaire d'envoi de message
    const messageForm = document.getElementById("message-form");
    messageForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const messageInput = document.getElementById("message-input").value;
        // Envoi du message
        fetch("/htbin/chatsend.py", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded' // Adapté au format attendu par le script Python
            },
            body: `msg=${encodeURIComponent(messageInput)}` // Encodage du message
        })
            .then(response => response.json())
            .then(data => {
                if (data.num === 0) {
                    // Message envoyé avec succès, récupérez les nouveaux messages
                    getMessages();
                } else {
                    // Afficher une erreur
                }
            })
            .catch(error => {
                console.error('Erreur lors de l\'envoi du message :', error);
            });
        // Effacer le champ de saisie
        document.getElementById("message-input").value = "";
    });
});
