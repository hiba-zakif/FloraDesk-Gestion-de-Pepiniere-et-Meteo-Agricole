const menu = document.querySelector("#menu");
const nav = document.querySelector("nav");
const el_totalRef = document.querySelector("#totalRef");
const el_quantitéGlobal = document.querySelector("#quantitéGlobal");
const el_valeurFin = document.querySelector("#valeurFin");
const chercheVille = document.querySelector("#chercheVille");
const listeOptions = document.querySelector("#listeOptions");
const updateWeather = document.querySelector("#updateWeather");
const villePays = document.querySelector("#villePays");
const erreurchercherville = document.querySelector("#erreurchercherville");
const temperature = document.querySelector("#temperature");
const wind = document.querySelector(`#wind`);
const precipitation = document.querySelector("#Precipitation");
const titreConseil = document.querySelector("#titreConseil");
const descConseil = document.querySelector("#descConseil");
let plantes = [];


menu.addEventListener("click",()=>{
    if(nav.classList.contains("hidden")){
       nav.classList.remove("hidden")
    }else{
        nav.classList.add("hidden")
    }

    if(nav.classList.contains("-right-0")){
       nav.classList.remove("-right-0")
    }else{
        nav.classList.add("-right-0")
    }

    if(nav.classList.contains("absolute")){
       nav.classList.remove("absolute")
    }else{
        nav.classList.add("absolute")
    }   
})

async function fetcherData(){
    try{
        const response = await fetch("js/plants.json");

        if(!response.ok){
            throw new Error(response.status)
        }

        const data = await response.json();
        
        return data.plants  

    }catch(error){
        console.log(error);    
    }
}

async function loadData(){
    
    if(!localStorage.getItem("plantes")){
        const data = await fetcherData();
        localStorage.setItem("plantes", JSON.stringify(data));
    }


    plantes = JSON.parse(localStorage.getItem("plantes"));

    



    const totalRef = plantes.filter(plante=>plante.quantity != 0).length ;
    
   

    
    el_totalRef.textContent = totalRef;

    const quantitéGlobal = plantes.reduce((somme , plante)=> somme + Number(plante.quantity) , 0);
    el_quantitéGlobal.textContent = quantitéGlobal;
    console.log(quantitéGlobal);
    

    const valeurFin = plantes.reduce((somme , plante)=> somme + (plante.quantity * plante.price) , 0);
    el_valeurFin.textContent = `${valeurFin} DH`;
    
    
    

}

loadData();

async function fetcherVille(){
   try {
         const response = await fetch(`https://customer-geocoding-api.open-meteo.com/v1/search?apikey=&name=${chercheVille.value}&count=10&language=en&format=json`);
         if (!response.ok){
            throw new Error('Failed to fetch customer-geocoding');
         } 
        const data = await response.json();        
        return data.results;
   } catch (error) {
        console.log(error);
        
   }
}

let isSelected;

updateWeather.addEventListener("click",async ()=>{
    const villes = await fetcherVille();
    const meteo = await fetcherMeteo(villes[0].latitude , villes[0].longitude);
    villePays.textContent = `${villes[0].name}, ${villes[0].country}`;
    temperature.textContent = `${meteo.current.temperature_2m}°C`
    console.log(meteo.current);
    wind.textContent = `${meteo.current.wind_speed_10m}`;
    precipitation.textContent = `${meteo.current.precipitation}`;
    const objMeteo = {
        name : villes[0].name,
        country : villes[0].country,
        temperature_2m : meteo.current.temperature_2m,
        wind_speed_10m : meteo.current.wind_speed_10m,
        precipitation : meteo.current.precipitation
    }
    localStorage.setItem("meteo",JSON.stringify(objMeteo));
    
    let titre;
    let desc;
    if(meteo.current.temperature_2m >= 32){
        titre = "Alerte de fortes chaleurs";
        desc = "Des températures élevées ont été détectées. Surveillez l'humidité du sol et assurez une irrigation adéquate afin de prévenir le stress hydrique des palmiers.";
    }else if(meteo.current.precipitaion >= 2){
        titre = "Précipitations détectées";
        desc = "Des précipitations sont prévues ou ont été détectées. Vérifiez l'humidité du sol et ajustez l'irrigation afin d'éviter un excès d'eau.";
    }else if(meteo.current.temperature_2m < 32){
        titre = "Conditions météorologiques favorables";
        desc = "Les conditions météorologiques sont favorables à l'entretien de la palmeraie. Profitez de ce temps agréable pour inspecter les palmiers et effectuer les travaux agricoles habituels.";
    }

    titreConseil.textContent = titre
    descConseil.textContent = desc;

    
})

async function fetcherMeteo(latitude , longitude) {
    try {
        console.log(latitude , longitude);
        
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation`);
        if(!response.ok){
            throw new Error("response failed");
        }
        const data = await response.json();
        
        
        return data
    } catch (error) {
        console.log(error);
        
    }
}

chercheVille.addEventListener("input",async ()=>{    
    listeOptions.textContent = "";
    const villes = await fetcherVille();
    
    if(villes == undefined){
        erreurchercherville.textContent = "ville non trouvable";
        return
    }else{
        erreurchercherville.textContent = "";
    }
    

    villes.forEach(element => {
        const option = document.createElement("option");
        listeOptions.append(option);
        option.textContent = element.country;
        option.value = element.name;
    });
})

if(localStorage.getItem("meteo")){
    const meteo = JSON.parse(localStorage.getItem("meteo"));
    villePays.textContent = `${meteo.name}, ${meteo.country}`;
    temperature.textContent = `${meteo.temperature_2m}°C`
    console.log(meteo.current);
    wind.textContent = `${meteo.wind_speed_10m}`;
    precipitation.textContent = `${meteo.precipitation}`;

    let titre;
    let desc;
    if(meteo.temperature_2m >= 32){
        titre = "Alerte de fortes chaleurs";
        desc = "Des températures élevées ont été détectées. Surveillez l'humidité du sol et assurez une irrigation adéquate afin de prévenir le stress hydrique des palmiers.";
    }else if(meteo.precipitaion >= 2){
        titre = "Précipitations détectées";
        desc = "Des précipitations sont prévues ou ont été détectées. Vérifiez l'humidité du sol et ajustez l'irrigation afin d'éviter un excès d'eau.";
    }else if(meteo.temperature_2m < 32){
        titre = "Conditions météorologiques favorables";
        desc = "Les conditions météorologiques sont favorables à l'entretien de la palmeraie. Profitez de ce temps agréable pour inspecter les palmiers et effectuer les travaux agricoles habituels.";
    }

    titreConseil.textContent = titre
    descConseil.textContent = desc;
}
