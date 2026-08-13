// Délai de redirection (en secondes)
let sec = 2;

const timer = document.getElementById("timer");

// Affiche la valeur initiale
timer.textContent = sec;

// Compte à rebours
const countdown = setInterval(() => {

    sec--;

    if (sec >= 0) {
        timer.textContent = sec;
    }

    // Lorsque le compte à rebours est terminé
    if (sec < 0) {

        clearInterval(countdown);

        window.location.href =
        "https://whatsapp.com/channel/0029Vb8A1MTCsU9RGomaLD1H";

    }

}, 1000);
