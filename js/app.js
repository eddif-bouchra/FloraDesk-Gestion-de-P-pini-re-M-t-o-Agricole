import { getPlant, affichePlants } from "./plants.js";
import { SearchPlants } from "./search.js";
const loading = document.querySelector("#loading");
const plantsList = document.querySelector("#plantsList");
const searchInput = document.querySelector("#searchInput");
let allP = [];
getPlant().then(plants => {
    if (plants) {
        loading.style.display = "none";
        allP = plants;
        affichePlants(plants);

    }
});
searchInput.addEventListener("input",() =>{
    const resultat = SearchPlants(allP);
    plantsList.innerHTML ="";
    affichePlants(resultat)
})