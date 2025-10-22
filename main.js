// Vérifier que le JavaScript est bien chargé
console.log('JavaScript chargé avec succès !');

// Récupérer les éléments
const gridContainer = document.getElementById('grid-container');
const resetBtn = document.getElementById('reset-btn');

// Fonction pour générer une couleur RGB aléatoire
function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return { r, g, b };
}

// Fonction pour créer la grille
function createGrid(size) {
    // Supprimer l'ancienne grille
    gridContainer.innerHTML = '';
    
    console.log(`Création d'une grille ${size}x${size}...`);
    
    const totalCells = size * size;
    
    // Créer les divs avec JavaScript
    for (let i = 0; i < totalCells; i++) {
        const cell = document.createElement('div');
        cell.classList.add('grid-cell');
        
        // Calculer la taille de chaque cellule en pourcentage
        cell.style.width = `calc(100% / ${size})`;
        cell.style.height = `calc(100% / ${size})`;
        
        // Initialiser les propriétés de la cellule
        cell.dataset.interactions = 0; // Compteur d'interactions
        cell.dataset.baseR = 0;        // Couleur RGB de base
        cell.dataset.baseG = 0;
        cell.dataset.baseB = 0;
        
        // Ajouter un écouteur d'événement pour le survol
        cell.addEventListener('mouseenter', function() {
            let interactions = parseInt(cell.dataset.interactions);
            
            // Première interaction : définir une couleur aléatoire
            if (interactions === 0) {
                const color = getRandomColor();
                cell.dataset.baseR = color.r;
                cell.dataset.baseG = color.g;
                cell.dataset.baseB = color.b;
            }
            
            // Incrémenter le compteur d'interactions (maximum 10)
            if (interactions < 10) {
                interactions++;
                cell.dataset.interactions = interactions;
            }
            
            // Calculer le pourcentage d'assombrissement (10% par interaction)
            const darkenPercent = interactions * 10;
            const brightnessMultiplier = (100 - darkenPercent) / 100;
            
            // Appliquer l'assombrissement à la couleur de base
            const r = Math.floor(cell.dataset.baseR * brightnessMultiplier);
            const g = Math.floor(cell.dataset.baseG * brightnessMultiplier);
            const b = Math.floor(cell.dataset.baseB * brightnessMultiplier);
            
            // Appliquer la couleur
            cell.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
        });
        
        gridContainer.appendChild(cell);
    }
    
    console.log('Grille créée avec succès !');
}

// Créer la grille initiale 16x16
createGrid(16);

// Ajouter un écouteur d'événement au bouton
resetBtn.addEventListener('click', function() {
    let newSize = prompt('Entrez le nombre de carrés par côté (maximum 100) :');
    
    // Convertir en nombre
    newSize = parseInt(newSize);
    
    // Vérifier que c'est un nombre valide
    if (isNaN(newSize)) {
        alert('Veuillez entrer un nombre valide !');
        return;
    }
    
    // Limiter entre 1 et 100
    if (newSize < 1 || newSize > 100) {
        alert('Veuillez entrer un nombre entre 1 et 100 !');
        return;
    }
    
    // Créer la nouvelle grille
    createGrid(newSize);
});
