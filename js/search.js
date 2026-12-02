const searchInput = document.querySelector("#searchInput");
export function SearchPlants(liste){
    const filtre = liste.filter((e) => e.name.toLowerCase().includes(searchInput.value.toLowerCase().trim()) || e.scientificName.toLowerCase().includes(searchInput.value.toLowerCase().trim()))
    return filtre
}