import { getPlant, affichePlants } from "./plants.js";
import { SearchPlants } from "./search.js";
import { filterPlants } from "./filter.js";
const loading = document.querySelector("#loading");
const plantsList = document.querySelector("#plantsList");
const searchInput = document.querySelector("#searchInput");
const categorBtn = document.querySelectorAll("[data-category]");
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
categorBtn.forEach(button =>{
    button.addEventListener("click",() =>{
    const category = button.dataset.category;
    const resultat = filterPlants(allP,category);
    plantsList.innerHTML="";
    affichePlants(resultat)

})
})
