// Menu mobile
function toggleMenu() {
    document.getElementById('mainNav').classList.toggle('open');
}

// Simulateur de projet avec affichage du prix (plafonné à 50 $ max)
function calculerEstimation() {
    const service = document.getElementById('serviceType');
    const urgence = document.getElementById('urgence');
    const resultat = document.getElementById('resultatDevis');
    if (!service || !resultat) return;

    const prixBase = parseInt(service.value);
    const coeff = parseFloat(urgence.value);
    const total = Math.min(Math.round(prixBase * coeff), 50);
    const nomService = service.options[service.selectedIndex].text;
    const texteWa = encodeURIComponent(`Bonjour Startek Agency, je souhaite un devis pour : ${nomService} (Estimation : ${total} $)`);

    resultat.innerHTML = `
        <p style="color:#93c5fd; font-size:0.85rem; text-transform:uppercase; letter-spacing:1px;">Tarif estimé</p>
        <h3 style="color:#ffffff; font-size:2.2rem; margin:6px 0;">${total} $</h3>
        <p style="font-size:0.88rem; color:#e8f3fb; margin-bottom:16px;">Accompagnement personnalisé à Goma & support technique inclus.</p>
        <a href="https://wa.me{texteWa}" target="_blank" class="btn" style="background:#38bdf8; color:#09122c; padding:11px 22px; font-size:0.9rem;"><i class="fa-brands fa-whatsapp"></i> Valider ce projet sur WhatsApp</a>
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
