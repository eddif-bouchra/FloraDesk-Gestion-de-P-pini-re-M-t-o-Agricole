const openPopup = document.getElementById("btnAjouter");
const popup = document.getElementById("popup");
const annuler = document.getElementById("annuler");
function ajout() {
    popup.classList.remove("hidden");
    popup.classList.add("flex");
}

openPopup.addEventListener("click", function () {
    ajout();
});

annuler.addEventListener("click", function () {
    popup.classList.add("hidden");
    popup.classList.remove("flex");
});

