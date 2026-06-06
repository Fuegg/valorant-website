let slideIndex = 1;
showSlides(slideIndex);

window.onload = function () {
  showSlides(slideIndex);
};

// Slide prochaine/précédente
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Slide actuelle
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("dot");

  if (slides.length === 0 || dots.length === 0) {
    return; // Sortir de la fonction si aucun élément trouvé
  }

  if (n > slides.length) { // Si le numéro de la diapo est supérieur au nombre de diapos
    slideIndex = 1;
  }
  if (n < 1) {
    slideIndex = slides.length;
  }

  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
    dots[i]?.classList.remove("active");
  }

  slides[slideIndex - 1].style.display = "block";
  if (dots[slideIndex - 1]) {
    dots[slideIndex - 1].classList.add("active");
  }
}

// Pour la page armes
document.addEventListener("DOMContentLoaded", function () {
  var enfantArmesElements = document.querySelectorAll('.enfantArmes');

  enfantArmesElements.forEach(function (enfantArmes) {
    enfantArmes.addEventListener('mouseover', function () {
      this.classList.add('hoverable');
    });

    enfantArmes.addEventListener('mouseleave', function () {
      this.classList.remove('hoverable');
    });
  });
});

// Pour la page agents
document.addEventListener('DOMContentLoaded', function () {
  // Sélectionnez tous les éléments .listeAgents
  var listeAgents = document.querySelectorAll('.listeAgents');

  // Parcourez chaque élément .listeAgents et ajoutez un gestionnaire d'événements click
  listeAgents.forEach(function (agent) {
    agent.addEventListener('click', function () {
      // Récupérez le nom et les compétences de l'agent cliqué
      var nomAgent = this.querySelector('.contenuAgents h4').innerText;
      var competences = this.dataset.competences.split('|');

      // Appelez la fonction afficherDescriptif avec les informations récupérées
      afficherDescriptif(nomAgent, competences);
    });
  });

  listeAgents.forEach(listeAgent => {
    const imgAgentsElement = listeAgent.querySelector(".imgAgents");
    const contenuAgentsElement = listeAgent.querySelector(".contenuAgents");

    // Ajout de la classe "flex-row-reverse" pour inverser la direction des éléments
    listeAgent.classList.add("flex-row-reverse");

    // Déplacer l'image à droite en insérant avant le contenu des agents
    listeAgent.insertBefore(imgAgentsElement, contenuAgentsElement);
  });
});

// Fonction pour afficher le descriptif de l'agent
function afficherDescriptif(nomAgent, competences) {
  // Chemin vers l'image de l'agent
  var cheminImage = 'img/' + nomAgent.toLowerCase() + '.png';

  // Construction du contenu HTML pour le descriptif
  var contenuHTML = '<h2>' + nomAgent + ' :</h2>';
  contenuHTML += '<div class="imgAgent-container">'; // Conteneur pour l'image de l'agent
  contenuHTML += '<img src="' + cheminImage + '" alt="' + nomAgent + '">';
  contenuHTML += '</div>'; // Fermeture du conteneur pour l'image de l'agent
  contenuHTML += '<h3>Compétences</h3>';
  contenuHTML += '<div class="competences-container">'; // Ajout du conteneur flex pour les compétences
  competences.forEach(function (competence, index) {
    contenuHTML += '<div class="single-competence">'; // Conteneur flex pour chaque compétence
    contenuHTML += '<div class="single-competence-texte">' + competence + '</div>'; // Div pour le texte de la compétence avec une marge à droite
    contenuHTML += '<div class="div-video">'; // Div pour la vidéo avec une marge à gauche
    contenuHTML += '<video controls autoplay muted>';
    contenuHTML += '<source src="vid/' + nomAgent.toLowerCase() + '_' + (index + 1) + '.mp4" type="video/mp4">';
    contenuHTML += 'Votre navigateur ne supporte pas la vidéo.';
    contenuHTML += '</video>';
    contenuHTML += '</div>'; // Fermeture du div pour la vidéo
    contenuHTML += '</div>'; // Fermeture du conteneur flex pour chaque compétence
  });
  contenuHTML += '<a href="#">Pour revenir en haut de page, cliquez sur moi.</a>';
  contenuHTML += '</div>'; // Fermeture du conteneur flex pour les compétences

  // Mettre à jour le contenu de la div #descriptifAgent
  var descriptifAgent = document.getElementById('descriptifAgent');
  descriptifAgent.innerHTML = contenuHTML;
}
