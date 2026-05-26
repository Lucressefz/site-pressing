// ========================================
// SMOOTH SCROLL
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ========================================
// FORMULAIRE DE CONTACT
// ========================================

const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        
        alert(`Merci ${name} ! Nous avons reçu votre message et vous répondrons bientôt.`);
        contactForm.reset();
    });
}

// ========================================
// COOKIE CONSENT
// ========================================

const cookieConsent = document.getElementById('cookie-consent');
const acceptCookies = document.getElementById('accept-cookies');
const declineCookies = document.getElementById('decline-cookies');

// Vérifie si l'utilisateur a déjà accepté/refusé les cookies
function checkCookieConsent() {
    const cookieAccepted = localStorage.getItem('cookieConsent');
    
    if (!cookieAccepted) {
        // Affiche la banneau après 1 seconde
        setTimeout(() => {
            cookieConsent.classList.add('show');
        }, 1000);
    }
}

// Accepter les cookies
if (acceptCookies) {
    acceptCookies.addEventListener('click', function() {
        localStorage.setItem('cookieConsent', 'accepted');
        cookieConsent.classList.remove('show');
        // Ici tu peux charger Google Analytics ou d'autres trackers
    });
}

// Refuser les cookies
if (declineCookies) {
    declineCookies.addEventListener('click', function() {
        localStorage.setItem('cookieConsent', 'declined');
        cookieConsent.classList.remove('show');
    });
}

// Vérifie au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    checkCookieConsent();
});