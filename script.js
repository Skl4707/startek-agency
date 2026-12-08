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
    
