// Menu mobile
function toggleMenu() {
    document.getElementById('mainNav').classList.toggle('open');
}

// Simulateur de projet (Page Solutions)
function calculerEstimation() {
    const service = document.getElementById('serviceType');
    const urgence = document.getElementById('urgence');
    const resultat = document.getElementById('resultatDevis');
    if (!service || !resultat) return;

    const prixBase = parseInt(service.value);
    const coeff = parseFloat(urgence.value);
    const total = Math.round(prixBase * coeff);
    const nomService = service.options[service.selectedIndex].text;

    resultat.innerHTML = `
        <p style="color:#94a3b8; font-size:0.9rem;">Estimation indicative :</p>
        <h3 style="color:#00a8e8; font-size:1.8rem; margin:5px 0;">À partir de ${total} $</h3>
        <p style="font-size:0.85rem; margin-bottom:12px;">Inclut accompagnement personnalisé à Goma & support technique.</p>
        <a href="https://wa.me{encodeURIComponent(nomService)}" target="_blank" class="btn btn-primary" style="padding:10px 20px; font-size:0.85rem;">Valider ce projet sur WhatsApp</a>
    `;
}

// Envoi du formulaire de contact directement vers WhatsApp
function envoyerWhatsApp(event) {
    event.preventDefault();
    const nom = document.getElementById('nom').value;
    const profil = document.getElementById('profil').value;
    const besoin = document.getElementById('besoin').value;
    const message = `Bonjour Startek Agency ! Je suis ${nom} (${profil}). Voici mon besoin : ${besoin}`;
    window.open(`https://wa.me{encodeURIComponent(message)}`, '_blank');
}
