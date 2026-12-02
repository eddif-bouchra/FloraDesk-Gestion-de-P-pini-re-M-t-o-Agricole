import { getPlant, affichePlants } from "./plants.js";
const loading = document.querySelector("#loading");
getPlant().then(plants => {
    if (plants) {
        loading.style.display = "none";
        affichePlants(plants);
    }
});