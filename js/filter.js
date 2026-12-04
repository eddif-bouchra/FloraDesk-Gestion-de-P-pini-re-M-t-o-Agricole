const categorBtn = document.querySelectorAll("[data-category]");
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
