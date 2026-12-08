

// 1. import


import { getPlant, affichePlants, getWeather } from "./plants.js";
import { SearchPlants } from "./search.js";
import { filterPlants, sortCategort } from "./filter.js";
import { validerNom, validerPrix, validerQuantity } from "./validation.js";
import "./ajouter.js";






// Inventaire
const loading = document.querySelector("#loading");
const plantsList = document.querySelector("#plantsList");
const searchInput = document.querySelector("#searchInput");
const categorBtn = document.querySelectorAll("[data-category]");
const sortSelect = document.querySelector("#sortSelect");

// Formulaire
const nom = document.querySelector("#nom");
const scientificName = document.querySelector("#scientificName");
const category = document.querySelector("#category");
const quantity = document.querySelector("#quantity");
const price = document.querySelector("#price");
const image = document.querySelector("#image");

// les bottons 
const enregistrer = document.querySelector("#enregistrer");
const btnAjouter = document.querySelector("#btnAjouter");
const searchBtn = document.querySelector("#searchBtn");

// popup
const popup = document.querySelector("#popup");
const formAddPlant = document.querySelector("#formAddPlant");
const popupTitle = formAddPlant.querySelector("h2");

//dashboard
const totalRefe = document.querySelector("#totalReferences");
const totalQuantity = document.querySelector("#totalQuantity");
const totalValue = document.querySelector("#totalValue");

//météo
const weather = document.querySelector("#weather");
const temperature = document.querySelector("#temperature");
const vent = document.querySelector("#vent");
const vente = document.querySelector("#vente");



let allP = [];
let modifierId = null;



// 4. messages d'erreures


const erreurNom = document.createElement("p");
const erreurPrix = document.createElement("p");
const erreurQuantity = document.createElement("p");
const erreurCategory = document.createElement("p");

// Ajouter les messages après les inputs
nom.insertAdjacentElement("afterend", erreurNom);
price.insertAdjacentElement("afterend", erreurPrix);
quantity.insertAdjacentElement("afterend", erreurQuantity);
category.insertAdjacentElement("afterend", erreurCategory);

// Style des messages
erreurNom.className = "text-red-600 text-sm";
erreurPrix.className = "text-red-600 text-sm";
erreurQuantity.className = "text-red-600 text-sm";
erreurCategory.className = "text-red-600 text-sm";


// Vider les messages d'erreur
function viderErreurs() {
    erreurNom.textContent = "";
    erreurPrix.textContent = "";
    erreurQuantity.textContent = "";
    erreurCategory.textContent = "";
}


// ============================================
// 5. CHARGEMENT DES PLANTES
// ============================================

getPlant().then(plants => {

    if (plants) {

        loading.style.display = "none";

        allP = plants;

        nmbTotal();
        UniteStock();
        ValeurTotal();

        affichePlants(allP);
    }

});


// ============================================
// 6. GESTION DES KPI
// ============================================

// Nombre de références
function nmbTotal() {
    totalRefe.textContent = allP.length;
}

// Quantité totale
function UniteStock() {

    const total = allP.reduce((acc, plante) => {
        return acc + Number(plante.quantity);
    }, 0);

    totalQuantity.textContent = total;
}

// Valeur totale du stock
function ValeurTotal() {

    const totale = allP.reduce((acc, plante) => {
        return acc + Number(plante.price) * Number(plante.quantity);
    }, 0);

    totalValue.textContent = totale.toFixed(2);
}


// ============================================
// 7. AJOUT ET MODIFICATION
// ============================================

enregistrer.addEventListener("click", () => {

    // Validation
    const nomOk = validerNom(nom.value);
    const prixOk = validerPrix(price.value);
    const quantityOK = validerQuantity(quantity.value);
    const categoryOK = category.value !== "";

    // Afficher les erreurs
    erreurNom.textContent = nomOk ? "" : "Le nom doit contenir au moins 3 lettres";
    erreurPrix.textContent = prixOk ? "" : "Entrez un prix valide";
    erreurQuantity.textContent = quantityOK ? "" : "Entrez une quantité valide";
    erreurCategory.textContent = categoryOK ? "" : "Choisissez une catégorie";

    // Arrêter si le formulaire est invalide
    if (!nomOk || !prixOk || !quantityOK || !categoryOK) {
        return;
    }

    // Récupérer l'ancienne plante
    const anciennePlante = allP.find((p) => {
        return p.id === modifierId;
    });

    // Créer le nouvel objet
    const newPlant = {

        id: modifierId === null ? Date.now() : modifierId,

        name: nom.value,
        scientificName: scientificName.value,
        category: category.value,

        exposition: anciennePlante ? anciennePlante.exposition : "",
        watering: anciennePlante ? anciennePlante.watering : "",

        quantity: Number(quantity.value),
        price: Number(price.value),
        image: image.value
    };

    // AJOUT
    if (modifierId === null) {

        allP.push(newPlant);

    }

    // MODIFICATION
    else {

        const i = allP.findIndex((p) => {
            return p.id === modifierId;
        });

        if (i === -1) {
            return;
        }

        allP[i] = newPlant;
    }

    // Actualiser les KPIs
    nmbTotal();
    UniteStock();
    ValeurTotal();

    // Actualiser les cartes
    plantsList.innerHTML = "";
    affichePlants(allP);

    // Fermer le Popup
    popup.classList.add("hidden");
    popup.classList.remove("flex");

    // Vider le formulaire
    formAddPlant.reset();

    // Réinitialiser le mode
    modifierId = null;

    // Vider les erreurs
    viderErreurs();

    // Réinitialiser le titre et le bouton
    popupTitle.textContent = "Ajouter une plante";
    enregistrer.textContent = "Ajouter";

});


// ============================================
// 8. MODIFIER ET SUPPRIMER UNE PLANTE
// ============================================

plantsList.addEventListener("click", (e) => {

    const button = e.target;
    const action = button.dataset.action;
    const id = button.dataset.id;


    // MODIFICATION
    if (action === "edit") {

        const plant = allP.find((p) => {
            return String(p.id) === id;
        });

        if (!plant) {
            return;
        }

        modifierId = plant.id;

        // Remplir les inputs avec les anciennes données
        nom.value = plant.name;
        scientificName.value = plant.scientificName;
        category.value = plant.category;
        quantity.value = plant.quantity;
        price.value = plant.price;
        image.value = plant.image;

        // Ouvrir le Popup
        popup.classList.remove("hidden");
        popup.classList.add("flex");

        // Vider les erreurs
        viderErreurs();

        // Changer le titre et le bouton
        popupTitle.textContent = "Modifier une plante";
        enregistrer.textContent = "Enregistrer";
    }


    // SUPPRESSION
    if (action === "delete") {

        const confirmation = confirm("Voulez-vous supprimer cette plante ?");

        if (confirmation) {

            allP = allP.filter((e) => {
                return String(e.id) !== id;
            });

            // Actualiser les KPIs
            nmbTotal();
            UniteStock();
            ValeurTotal();

            // Actualiser les cartes
            plantsList.innerHTML = "";
            affichePlants(allP);
        }
    }

});


// ============================================
// 9. OUVRIR POPUP POUR AJOUT
// ============================================

btnAjouter.addEventListener("click", () => {

    modifierId = null;

    formAddPlant.reset();

    viderErreurs();

    popupTitle.textContent = "Ajouter une plante";
    enregistrer.textContent = "Ajouter";

});


// ============================================
// 10. RECHERCHE
// ============================================

searchInput.addEventListener("input", () => {

    const resultat = SearchPlants(allP);

    plantsList.innerHTML = "";

    affichePlants(resultat);

});



// 11. FILTRAGE PAR CATEGORIE


categorBtn.forEach(button => {

    button.addEventListener("click", () => {

        const category = button.dataset.category;

        const resultat = filterPlants(allP, category);

        plantsList.innerHTML = "";

        affichePlants(resultat);

    });

});






// 12. TRI DES PLANTES

sortSelect.addEventListener("change", (e) => {

    const choice = e.target.value;

    const sorted = sortCategort(allP, choice);

    plantsList.innerHTML = "";

    affichePlants(sorted);

});






// 13. METEO
searchBtn.addEventListener("click", async () => {

    const d = await getWeather(weather.value.trim());

    temperature.textContent = d.current.temperature_2m;
    vent.textContent = d.current.wind_speed_10m;
    vente.textContent = d.current.precipitation;

    console.log(d);

});



