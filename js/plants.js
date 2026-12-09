const plantsList = document.querySelector("#plantsList");
const loading = document.querySelector("#loading");
const errorMessage = document.querySelector("#errorMessage");
export async function getPlant() {
try{
    const response = await fetch("./data/plants.json");
    if(!response.ok){
        throw new Error("Erreur lors du chargement des plantes")
    }
    const data = await response.json();
    const plants = data.plants
    return plants
    }catch (error){
    loading.style.display = "none";
    errorMessage.textContent = error.message;
    errorMessage.style.display = "block";
    console.log(error);
}
}
//console.log(plants);

 export function affichePlants(list){
    list.forEach(element => {
        const card = document.createElement("div");
        card.className = "cartt bg-white rounded-2xl border border-gray-200 overflow-hidden"
        card.innerHTML = `<div class="h-36 bg-green-100"><img src ="${element.image}" alt="${element.name}" class="w-full h-full object-cover"></div>
        <div class="p-4">
            <h3 class="font-bold text-lg text-gray-800">${element.name}</h3>
            <p class="text-sm text-gray-600 mt-3">${element.exposition}.${element.watering}</p>
            <p class="text-sm italic text-gray-500"> scientificName : ${element.scientificName}</p>
            <p class="text-sm text-gray-600 mt-3">Catégorie : ${element.category}</p>
            <div class="flex justify-between items-center  font-black">
                <strong class="text-sm"> Stock : ${element.quantity}</strong>
                <span class="${element.quantity <= 5 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'} px-2 py-1 rounded-full text-xs font-semibold">${element.quantity <= 5 ? 'Stock critique' : 'En stock'}</span>
            </div>
            <p class="text-lg font-bold text-green-700 mt-3">${element.price} DH</p>
            <div class="flex gap-2 mt-4">
                <button class="bg-green-700 text-white px-4 py-2 rounded-lg" data-action = "edit" data-id = "${element.id}">Modifier</button>
                <button class="bg-red-600 text-white px-4 py-2 rounded-lg" data-action = "delete" data-id = "${element.id}">Supprimer</button>
                
            </div>
        </div>
        `;
        plantsList.appendChild(card);
    });

};


export async function getWeather(cityName) {
    try {
        const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=100&language=en&format=json`
        );
        if (!geoResponse.ok) {
            throw new Error(`Faild to get city informations: ${geoResponse.status}`);
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("Te city not found");
        }

        const { latitude, longitude, name } = geoData.results[0];

        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation,weather_code&timezone=auto`;
        const weatherResponse = await fetch(weatherUrl);

        if (!weatherResponse.ok) {
            throw new Error(`Faild to get the weather: ${weatherResponse.status}`);
        }

        const weatherData = await weatherResponse.json();

        return {
            city: name,
            ...weatherData
        };

    } catch (error) {
        console.error("Error waihle getting data:", error.message);
        throw error;
    }
}
// const x = await getWeather("safi");
// console.log(x)