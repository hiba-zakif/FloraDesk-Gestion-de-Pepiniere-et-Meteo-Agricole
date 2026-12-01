let plantes = [];

const menu = document.querySelector("#menu");
const nav = document.querySelector("nav");

const modalAjoute = document.querySelector(".modalAjoute");
const modalSuppression = document.querySelector(".modalSuppression");
const afficherModalAjouter = document.querySelector("#afficherModalAjouter");
const closeModalAjouter = document.querySelector("#closeModalAjouter");
const supprimerPlante = document.querySelector("#supprimerPlante");
const annulerSuppression = document.querySelector("#annulerSuppression");
const suppressionTrue = document.querySelector("#suppressionTrue");

const listePlantes = document.querySelector("#listePlantes");

const btnAjouter = document.querySelector("#btnAjouter");

const plantDialogueName = document.querySelector("#plantDialogueName");
const plantDialogueCategorie = document.querySelector("#plantDialogueCategorie");
const plantDialogueExposition = document.querySelector("#plantDialogueExposition");
const plantDialogueQuantite = document.querySelector("#plantDialogueQuantite");
const plantDialoguePrix = document.querySelector("#plantDialoguePrix");
const plantDialogueImg = document.querySelector("#plantDialogueImg");

const plantDialogueNameError = document.querySelector("#plantDialogueNameError");
const plantDialogueCategorieError = document.querySelector("#plantDialogueCategorieError");
const plantDialogueExpositionError = document.querySelector("#plantDialogueExpositionError");
const plantDialogueQuantiteError = document.querySelector("#plantDialogueQuantiteError");
const plantDialoguePrixError = document.querySelector("#plantDialoguePrixError");
const plantDialogueImgError = document.querySelector("#plantDialogueImgError");



function ValidationFormulaire(){

    let validate = true;

    if(!/^\w+$/.test(plantDialogueName.value.trim())){
        plantDialogueNameError.textContent = "remplire le champ nom";
        validate = false;
    }else{
        plantDialogueNameError.textContent = "";
    }

    if(!/^\w+$/.test(plantDialogueCategorie.value.trim())){
        plantDialogueCategorieError.textContent = "remplire le champ catégorie";
        validate = false;
    }else{
        plantDialogueCategorieError.textContent = "";
    }

    if(!/^\w+$/.test(plantDialogueExposition.value.trim())){
        plantDialogueExpositionError.textContent = "remplire le champ exposition";
        validate = false;
    }else{
        plantDialogueExpositionError.textContent = "";
    }

    if(! /^\d+$/.test(plantDialogueQuantite.value.trim())){
        plantDialogueQuantiteError.textContent = "remplire le champ quantité";
        validate = false;
    }else{
        plantDialogueQuantiteError.textContent = "";
    }

    if(!/^[0-9]+$/.test(plantDialoguePrix.value.trim())){
        plantDialoguePrixError.textContent = "remplire le champ prix avec une valeur positif";
        validate = false;
    }else{
        plantDialoguePrixError.textContent = "";

    }

    return validate;
    
}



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

afficherModalAjouter.addEventListener("click", (() => {
    modalAjoute.showModal();
}))

closeModalAjouter.addEventListener("click", (() => {
    modalAjoute.close();
}))


// annulerSuppression.addEventListener("click", (() => {
//     modalSuppression.close();
//     confirmSupression = false;
// }))

// suppressionTrue.addEventListener("click", (() => {
//     modalSuppression.close();
//     console.log("e");
//     plantes = plantes.filter((e)=>e.id != plante.id)
//     afficherPlantes(plantes);
// }))




btnAjouter.addEventListener("click",(e)=>{
    e.preventDefault();
    const validation = ValidationFormulaire();
    if(!validation){
        return
    }
    const plante = {
        id : crypto.randomUUID(),
        name : plantDialogueName.value,
        category : plantDialogueCategorie.value,
        exposition : plantDialogueExposition.value,
        quantity : plantDialogueQuantite.value,
        price : plantDialoguePrix.value ,
        image : plantDialogueImg.value
    }
    console.log(plante);
    plantes.unshift(plante);
    afficherPlantes(plantes);
    modalAjoute.close();
    
    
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
    
    afficherPlantes(plantes);
}
loadData();

function afficherPlantes(plantes){
    if(plantes.length == 0){
        listePlantes.textContent = "la liste des plantes est vide!";
        return
    }
    

    listePlantes.textContent = "";
    plantes.forEach(plante => {
        const article = document.createElement("article");
        listePlantes.append(article);
        
        const img = document.createElement("img");
        article.append(img);
        img.src = plante.image;
        img.className="rounded-t-lg w-full h-[140px]";
        img.setAttribute("alt",plante.name);

        const content = document.createElement("div");
        article.append(content);
        content.className = "bg-white p-4 rounded-lg";

        const header = document.createElement("div");
        content.append(header);
        header.className = "grid grid-cols-2";

        const categorie = document.createElement("p");
        header.append(categorie);
        categorie.className = "text-[#245C45] text-xs font-semibold";
        categorie.textContent = plante.category;

        if(plante.quantity <= 5){
            const badgeStock = document.createElement("p");
            header.append(badgeStock);
            badgeStock.className = "bg-[#FCECEA] text-[#B53E36] w-fit p-1 rounded-lg justify-self-end";
            badgeStock.textContent = "Stock critique";
        }

        const name = document.createElement("h3");
        content.append(name);
        name.className = "font-semibold text-lg my-2";
        name.textContent = plante.name;

        const expositionEtQuantite = document.createElement("p");
        content.append(expositionEtQuantite);
        expositionEtQuantite.className = "text-[#245C45] my-1";
        expositionEtQuantite.textContent = `${plante.exposition} • ${plante.quantity} en stock`;

        const footer = document.createElement("div");
        content.append(footer);
        footer.className = "grid grid-cols-1 md:grid-cols-2 gap-2 items-center";

        const prix = document.createElement("p");
        footer.append(prix);
        prix.className = "font-semibold";
        prix.textContent = `${plante.price} DH`;

        const btns = document.createElement("div");
        footer.append(btns);
        btns.className = "grid grid-cols-2 gap-2 md:justify-self-end text-[#245C45]";

        const btnModifier = document.createElement("button");
        btns.append(btnModifier);
        btnModifier.className = "bg-[#F6F7F2] p-4 rounded-lg";

        const iconModifier = document.createElement("i");
        btnModifier.append(iconModifier);
        iconModifier.className = "fa-solid fa-pen-to-square";
    
        const btnSupprimer = document.createElement("button");
        btns.append(btnSupprimer);
        btnSupprimer.className = "bg-[#F6F7F2] p-4 rounded-lg";

        const iconSupprimer = document.createElement("i");
        btnSupprimer.append(iconSupprimer);
        iconSupprimer.className = "fa-solid fa-trash";

        btnSupprimer.addEventListener("click",()=>{
            const confirmSupression = confirm("etes-vous sure de supprimer cet element!")
            if(!confirmSupression){
                console.log("i");
                return
            }else{
                plantes = plantes.filter((e)=>e.id != plante.id)
                afficherPlantes(plantes);
            }
        })
    });
   

   

}




// category
// exposition
// id
// image
// name
// price
// quantity
// scientificName
// watering