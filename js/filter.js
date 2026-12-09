// const categorBtn = document.querySelectorAll("[data-category]");
// const sortSelect = document.querySelector("#sortSelect");
// const plantsList = document.querySelector("#plantsList");
// import { affichePlants } from "./plants.js";
export function filterPlants(liste,category){
    const filtrer = liste.filter((e) => {
        if(category === "all"){
            return true
        }
        else
            return e.category === category;
    })
    return filtrer;
}
export function sortCategort(liste, choice) {
    
    if (choice === "nom-croi") {
        const sorted = [...liste].sort((a, b) => {
            return a.name.localeCompare(b.name);
        });
        return sorted;
    }
    if(choice === "nom-dec"){
        const sorted = [...liste].sort((a,b) => {
            return b.name.localeCompare(a.name)
        
        })
        return sorted
    }
    if(choice === "prix-croi"){
        const sorted = [...liste].sort((a,b) => {
            return Number(a.price) - Number(b.price)
        })
        return sorted
    }
    if(choice === "prix-dec"){
        const sorted = [...liste].sort((a,b) =>{
            return Number(b.price) - Number(a.price);
        })
        return sorted
    }
    if(choice === "quantite-croi"){
        const sorted =[...liste].sort((a,b) =>{
            return Number(a.quantity) - Number(b.quantity)
        })
        return sorted
    }
    if(choice === "quantite-dec"){
        const sorted = [...liste].sort((a,b) => {
            return Number(b.quantity) - Number(a.quantity)
        })
        return sorted;
    }
    return liste;
}


