const menu = document.querySelector("#menu");
const nav = document.querySelector("nav");
const el_totalRef = document.querySelector("#totalRef");
const el_quantitéGlobal = document.querySelector("#quantitéGlobal");
const el_valeurFin = document.querySelector("#valeurFin");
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
    plantes = await fetcherData();
    
    let temp_sum = 0
    const totalRef = plantes.reduce((somme , plante)=> mn(plante) , 0);
    function mn(plante){
        if(plante.quantity == 0){
            return
        }
        return temp_sum++;
    }
    
    el_totalRef.textContent = totalRef;

    const quantitéGlobal = plantes.reduce((somme , plante)=> somme + plante.quantity , 0);
    el_quantitéGlobal.textContent = quantitéGlobal;

    const valeurFin = plantes.reduce((somme , plante)=> somme + (plante.quantity * plante.price) , 0);
    el_valeurFin.textContent = `${valeurFin} DH`;
    
    
    

}

loadData()