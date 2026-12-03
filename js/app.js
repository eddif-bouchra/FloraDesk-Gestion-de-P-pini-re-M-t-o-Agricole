import { getPlant, affichePlants } from "./plants.js";
import { SearchPlants } from "./search.js";
import { filterPlants } from "./filter.js";
import "./ajouter.js";
import {validerNom,validerPrix,validerQuantity} from "./validation.js";

const loading = document.querySelector("#loading");
const plantsList = document.querySelector("#plantsList");
const searchInput = document.querySelector("#searchInput");
const categorBtn = document.querySelectorAll("[data-category]");
const nom = document.querySelector("#nom");
const scientificName = document.querySelector("#scientificName");
const category = document.querySelector("#category");
const quantity = document.querySelector("#quantity");
const price = document.querySelector("#price");
const image = document.querySelector("#image");
const enregistrer = document.querySelector("#enregistrer");
const erreurNom = document.createElement("p");
const erreurPrix = document.createElement("p");
const erreurQuantity = document.createElement("p");
const erreurCategory = document.createElement("p");
// Ajouter les messages d'erreur dans le DOM
nom.insertAdjacentElement("afterend", erreurNom);
price.insertAdjacentElement("afterend", erreurPrix);
quantity.insertAdjacentElement("afterend", erreurQuantity);
category.insertAdjacentElement("afterend", erreurCategory);
erreurNom.className = "text-red-600 text-sm";
erreurPrix.className = "text-red-600 text-sm";
erreurQuantity.className = "text-red-600 text-sm";
erreurCategory.className = "text-red-600 text-sm";
const popup = document.querySelector("#popup");
const formAddPlant = document.querySelector("#formAddPlant");
const totalRefe = document.querySelector("#totalReferences");
const totalQuantity = document.querySelector("#totalQuantity");
const totalValue = document.querySelector("#totalValue");
 let allP = [];
getPlant().then(plants => {
    if (plants) {
        loading.style.display = "none";
        allP = plants;
        nmbTotal();
        UniteStock();
        ValeurTotal();
        affichePlants(plants);
        

    }
});
searchInput.addEventListener("input",() =>{
    const resultat = SearchPlants(allP);
    plantsList.innerHTML ="";
    affichePlants(resultat)
})
categorBtn.forEach(button =>{
    button.addEventListener("click",() =>{
    const category = button.dataset.category;
    const resultat = filterPlants(allP,category);
    plantsList.innerHTML="";
    affichePlants(resultat)
    
})

})
enregistrer.addEventListener("click", () => {

    const nomOk = validerNom(nom.value);
    const prixOk = validerPrix(price.value);
    const quantityOK = validerQuantity(quantity.value);
    const categoryOK = category.value !== "";

    erreurNom.textContent = nomOk ? "" : "Le nom doit contenir au moins 3 lettres";
    erreurPrix.textContent = prixOk ? "" : "Entrez un prix valide";
    erreurQuantity.textContent = quantityOK ? "" : "Entrez une quantité valide";
    erreurCategory.textContent = categoryOK ? "" : "Choisissez une catégorie";

    if (!nomOk || !prixOk || !quantityOK || !categoryOK) {
        return;
    }

    const newPlant = {
    id: Date.now(),
    name: nom.value,
    scientificName: scientificName.value,
    category: category.value,
    exposition: "",
    watering: "",
    quantity: Number(quantity.value),
    price: Number(price.value),
    image: image.value
};
allP.push(newPlant);
nmbTotal()
UniteStock()
ValeurTotal()
plantsList.innerHTML = "";
affichePlants(allP);
// Fermer le popup
popup.classList.add("hidden");
popup.classList.remove("flex");

// Vider le formulaire
formAddPlant.reset();

});
function nmbTotal(){
    totalRefe.textContent = allP.length
}
function UniteStock() {
    const total = allP.reduce((acc, plante) => {
        return acc + Number(plante.quantity);
    }, 0);

    totalQuantity.textContent = total;
}
function ValeurTotal(){
    const totale = allP.reduce((acc,plante) => {
        return acc + Number(plante.price) * Number(plante.quantity);
    },0);
    totalValue.textContent = totale
}