// Menu mobile
function toggleMenu() {
    document.getElementById('mainNav').classList.toggle('open');
}

// Configurateur de projet (Sans affichage de tarif)
function preparerProjet() {
    const service = document.getElementById('serviceType');
    const urgence = document.getElementById('urgence');
    const resultat = document.getElementById('resultatDevis');
    if (!service || !resultat) return;

    const nomService = service.value;
    const delai = urgence.value;
    const texteWa = encodeURIComponent(`Bonjour Startek Agency, je souhaite un devis personnalisé pour : ${nomService} (Délai : ${delai}).`);

    resultat.innerHTML = `
        <p style="color:#93c5fd; font-size:0.85rem; text-transform:uppercase; letter-spacing:1px;">Projet sélectionné</p>
        <h3 style="color:#ffffff; font-size:1.35rem; margin:8px 0;">${nomService}</h3>
        <p style="font-size:0.9rem; color:#e8f3fb; margin-bottom:16px;">Mode : ${delai} • Étude gratuite et tarification adaptée à votre budget à Goma.</p>
        <a href="https://wa.me{texteWa}" target="_blank" class="btn" style="background:#ffffff; color:#15204b; padding:11px 22px; font-size:0.9rem;">Recevoir mon offre sur WhatsApp 🚀</a>
    `;
}

// Envoi du formulaire de contact directement vers WhatsApp
function envoyerWhatsApp(event) {
    event.preventDefault();
    const nom = document.getElementById('nom').value;
    const profil = document.getElementById('profil').value;
    const besoin = document.getElementById('besoin').value;
    const message = encodeURIComponent(`Bonjour Startek Agency ! Je suis ${nom} (${profil}). Voici mon besoin : ${besoin}`);
    window.open(`https://wa.me{message}`, '_blank');
}
