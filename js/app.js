import { getPlant, affichePlants } from "./plants.js";
import { SearchPlants } from "./search.js";
import { filterPlants, sortCategort } from "./filter.js";
import "./ajouter.js";
import {validerNom,validerPrix,validerQuantity} from "./validation.js";
import { getWeather } from "./plants.js";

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
const sortSelect = document.querySelector("#sortSelect");
const searchBtn = document.querySelector("#searchBtn");
const weather = document.querySelector("#weather");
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
let modifierId = null;
const btnAjouter = document.querySelector("#btnAjouter");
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
    const anciennePlante = allP.find((p) => {
        return p.id === modifierId;
    });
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
if(modifierId === null){
allP.push(newPlant);
}
else{
    const i = allP.findIndex((p) => {
        return p.id === modifierId;
    });
    if(i === -1){
        return
    }
    allP[i] = newPlant;
}
nmbTotal();
UniteStock();
ValeurTotal();
plantsList.innerHTML = "";
affichePlants(allP);
// Fermer le popup
popup.classList.add("hidden");
popup.classList.remove("flex");

// Vider le formulaire
formAddPlant.reset();
modifierId = null;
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
    totalValue.textContent = totale.toFixed(2);
}

plantsList.addEventListener("click", (e) => {
    const button = e.target;
    const action = button.dataset.action;
    const id = button.dataset.id;

    if (action === "edit") {
        const plant = allP.find((p) => {
            return p.id === id;
        });
        if (!plant) {
            return;
        }
        modifierId = plant.id;
        nom.value = plant.name;
        scientificName.value = plant.scientificName;
        category.value = plant.category;
        quantity.value = plant.quantity;
        price.value = plant.price;
        image.value = plant.image;
        popup.classList.remove("hidden");
        popup.classList.add("flex");
    }
    // const confirmation = confirm("Voulez-vous supprimer cette plante ?");
    if(action === "delete"){
        const confirmation = confirm("Voulez-vous supprimer cette plante ?");
        if(confirmation){
            allP = allP.filter((e) => {
                return e.id !== id
            });
        nmbTotal();
        UniteStock();
        ValeurTotal();
        plantsList.innerHTML = "";
        affichePlants(allP);
        }
    }
});
btnAjouter.addEventListener("click", () => {
    modifierId = null;
    formAddPlant.reset();
});


sortSelect.addEventListener("change",(e) => {
    const choice = e.target.value;
    const sorted = sortCategort(allP,choice);
    plantsList.innerHTML="";
    affichePlants(sorted);
})
const temperature = document.querySelector("#temperature");
const vent = document.querySelector("#vent");
const vente = document.querySelector("#vente");
searchBtn.addEventListener("click",async () =>{
   const d = await getWeather(weather.value.trim());
   temperature.textContent = d.current.temperature_2m;
   vent.textContent = d.current.wind_speed_10m;
   vente.textContent = d.current.precipitation;
;


   console.log(d)
})

// const tjriba = document.querySelector("#")