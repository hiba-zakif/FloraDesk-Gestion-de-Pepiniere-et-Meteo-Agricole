let plantes = [];
let plantesCatégories = [];
let editID = null;

const menu = document.querySelector("#menu");
const nav = document.querySelector("nav");

const section = document.querySelector("section");

const modalAjoute = document.querySelector(".modalAjoute");
const modalSuppression = document.querySelector(".modalSuppression");
const afficherModalAjouter = document.querySelector("#afficherModalAjouter");
const closeModalAjouter = document.querySelector("#closeModalAjouter");
const supprimerPlante = document.querySelector("#supprimerPlante");
const annulerSuppression = document.querySelector("#annulerSuppression");
const suppressionTrue = document.querySelector("#suppressionTrue");

const listePlantes = document.querySelector("#listePlantes");

const ajoutModif = document.querySelector("#ajoutModif");

const formdialogue = document.querySelector("#formdialogue");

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


const titreDialogue = document.querySelector("#titreDialogue");
const descDialogue = document.querySelector(".descDialogue");

const FiltreRechercheTri = document.querySelector("#FiltreRechercheTri");
const chercher = document.querySelector("#chercher");
const filtrerCatégorie = document.querySelector("#catégorie");
const trie = document.querySelector('#trie');
const btnReset = document.querySelector("#reset");

const loading = document.querySelector(".loading")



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
    let confirmation = confirm("etes vous sur d'annuler cette action!");
    if(!confirmation){
        return;
    }
    if(editID != null){
        ajoutModif.textContent = "ajouter";
        titreDialogue.textContent = `Ajouter une nouvelle plante`;
        descDialogue.textContent = "Un nouvel ajout";
        editID = null ;
    }
    modalAjoute.close();
    formdialogue.reset();

}))

ajoutModif.addEventListener("click",(e)=>{
    e.preventDefault();
    if(editID == null){
        ajouterPlante();
    }else{
        modification();
    }
})

chercher.addEventListener("input",()=>{
    let resultat = chercherNom(plantes);
    

    if(filtrerCatégorie.value.trim() != ""){
        resultat = f_filtrerCatégorie(resultat);
       
    }

    if(trie.value.trim() != ""){
        resultat = f_trie(resultat);
    }

    afficherPlantes(resultat);

})
filtrerCatégorie.addEventListener("change",()=>{

    let resultat = f_filtrerCatégorie(plantes);
    
    if(chercher.value.trim() != ""){
        resultat = chercherNom(resultat);
    }

    if(trie.value.trim() != ""){
        resultat = f_trie(resultat);
    }
    afficherPlantes(resultat);
})

trie.addEventListener("change",()=>{
    let resultat = f_trie(plantes);
    

    if(filtrerCatégorie.value.trim() != ""){
        resultat = f_filtrerCatégorie(resultat);
    }

    if(chercher.value.trim() != ""){
        resultat = chercherNom(resultat);
    }

    afficherPlantes(resultat);

})

btnReset.addEventListener("click",(e)=>{
    afficherPlantes(plantes);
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
        loadingStatistique.textContent = error.message   
    }
}

async function loadData(){
    

    
    
    loading.classList.remove("hidden");
    if(!localStorage.getItem("plantes")){
        const data = await fetcherData();
        localStorage.setItem("plantes",JSON.stringify(data));
    }

    plantes = JSON.parse(localStorage.getItem("plantes"));
    
    loading.classList.add("hidden");
    afficherPlantes(plantes);

    plantes.forEach(plante => {
        if(!plantesCatégories.includes(plante.category)){
            plantesCatégories.push(plante.category);
        }
    });

    plantesCatégories.forEach(categorie=>{
        const option = document.createElement("option");
        filtrerCatégorie.append(option);
        option.setAttribute("value",categorie);
        option.textContent = categorie;
    })
    

}

loadData();

function afficherPlantes(p_plantes){
    
    if(p_plantes.length == 0){
        listePlantes.textContent = "la liste des plantes est vide!";
        return
    }
    

    listePlantes.textContent = "";
    p_plantes.forEach(plante => {
        const article = document.createElement("article");
        listePlantes.append(article);
        article.setAttribute("aria-label","plante ${plante.name}");
        
        const img = document.createElement("img");
        article.append(img);
        img.src = plante.image;
        img.className="rounded-t-lg w-full h-[140px]";
        img.setAttribute("alt",plante.name);
        article.setAttribute("aria-label","nom du plante : ${plante.name}");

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
        article.setAttribute("aria-label","categorie de plante ${plante.category}");

        if(plante.quantity <= 5){
            const badgeStock = document.createElement("p");
            header.append(badgeStock);
            badgeStock.className = "bg-[#FCECEA] text-[#B53E36] w-fit p-1 rounded-lg justify-self-end";
            badgeStock.textContent = "Stock critique";
            article.setAttribute("aria-label","cette plante est en stock critique");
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
        iconModifier.setAttribute("aria-label","button modifier");
    
        const btnSupprimer = document.createElement("button");
        btns.append(btnSupprimer);
        btnSupprimer.className = "bg-[#F6F7F2] p-4 rounded-lg";

        const iconSupprimer = document.createElement("i");
        btnSupprimer.append(iconSupprimer);
        iconSupprimer.className = "fa-solid fa-trash";
        iconSupprimer.setAttribute("aria-label","button supprimer");

        btnSupprimer.addEventListener("click",()=>{
            const confirmSupression = confirm("etes-vous sure de supprimer cet element!")
            if(!confirmSupression){
                console.log("i");
                return
            }else{
                plantes = plantes.filter((e)=>e.id != plante.id);
                p_plantes = p_plantes.filter((e)=>e.id != plante.id);
                localStorage.setItem("plantes",JSON.stringify(plantes));
                afficherPlantes(p_plantes);

                const p = document.createElement("p");
                section.prepend(p);
                p.textContent = "plante supprimer avec succée";
                p.className = "p- p-4 text-[#155724] bg-[#D4EDDA] rounded-lg my-2";

                setTimeout(()=>{p.remove()},1200);
            }
        })

        btnModifier.addEventListener("click" , ()=>{
            edit(plante.id);
        })
    });
   

   

}

function ValidationFormulaire(){

    let validate = true;

    if(!/^\w+\W?\w+?$/.test(plantDialogueName.value.trim())){
        plantDialogueNameError.textContent = "remplire le champ nom";
        validate = false;
    }else{
        plantDialogueNameError.textContent = "";
    }

    if(!/^\w+\W?\w+?$/.test(plantDialogueCategorie.value.trim())){
        plantDialogueCategorieError.textContent = "remplire le champ catégorie";
        validate = false;
    }else{
        plantDialogueCategorieError.textContent = "";
    }

    if(!/^\w+\W?\w+$/.test(plantDialogueExposition.value.trim())){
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

    // console.log(plantDialoguePrix.value.trim() == 0);
    

    if(!/^[0-9]+.?[0-9]*$/.test(plantDialoguePrix.value.trim()) || plantDialoguePrix.value.trim() == 0){
        plantDialoguePrixError.textContent = "remplire le champ prix avec une valeur positif";
        validate = false;
    }else{
        plantDialoguePrixError.textContent = "";

    }

    return validate;
    
}

function ajouterPlante(){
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
        plantes.unshift(plante);
        localStorage.setItem("plantes",JSON.stringify(plantes))
        afficherPlantes(plantes);
        modalAjoute.close();
        formdialogue.reset();

        const p = document.createElement("p");
        section.prepend(p);
        p.textContent = "plante ajouter avec succée";
        p.className = "p- p-4 text-[#155724] bg-[#D4EDDA] rounded-lg my-2";

        setTimeout(()=>{p.remove()},2000);

}

function edit(id){
    
    const plante = plantes.find((e)=>e.id == id);
    // console.log(plante);
    
    if(plante == undefined){
        return alert("element non trouvé");
    }

    editID = id;

    modalAjoute.showModal();
    ajoutModif.textContent = "modifier";
    titreDialogue.textContent = `Modifier ${plante.name}`;
    descDialogue.textContent = "Une modification"

     plantDialogueName.value = plante.name;
     plantDialogueCategorie.value = plante.category;
     plantDialogueExposition.value = plante.exposition;
     plantDialogueQuantite.value = plante.quantity;
     plantDialoguePrix.value = plante.price;
     plantDialogueImg.value = plante.image;
}

function modification(){
    const planteExist = plantes.find((plante)=>plante.id == editID);
    
    if(planteExist == undefined){
        console.log("plante non trouvé");   
        return     
    }
    planteExist.name = plantDialogueName.value;
    planteExist.category = plantDialogueCategorie.value;
    planteExist.exposition = plantDialogueExposition.value;
    planteExist.quantity = plantDialogueQuantite.value;
    planteExist.price = plantDialoguePrix.value ;
    planteExist.image = plantDialogueImg.value;

    localStorage.setItem("plantes",JSON.stringify(plantes));
    
    

    afficherPlantes(plantes);
    
    modalAjoute.close();
    formdialogue.reset();
    editID = null;   

    const p = document.createElement("p");
    section.prepend(p);
    p.textContent = "plante modifié avec succée";
    p.className = "p- p-4 text-[#155724] bg-[#D4EDDA] rounded-lg my-2";

    setTimeout(()=>{p.remove()},2000);
}

function chercherNom(plantes){
    
    const resultat = plantes.filter((plante)=> plante.name.toLowerCase().includes(chercher.value.trim().toLowerCase()) ) 
    return resultat   
}
function f_filtrerCatégorie(plantes){
    if(filtrerCatégorie.value.trim() == ""){
        return plantes;
    }
    
    const resultat = plantes.filter((plante)=>plante.category.toLowerCase() == filtrerCatégorie.value.toLowerCase() );
    return resultat
    
}

function f_trie(resultat){
    let copy = [...resultat];
    switch (trie.value) {
        case "nom":
            copy = trieNom(copy);
            break;

        case "prixCroi":
            copy = triePrixCroi(copy);
            break;

        case "prixDec":
            copy = triePrixDec(copy);
            break;

        case "quantitéCroi":
            copy = trieQuantitéCroi(copy);
            break;
        
        case "quantitéDec":
            copy = trieQuantitéDec(copy);
            break;    
    }
    return copy
}

function trieNom(resultat){
    return resultat.sort((a,b)=>a.name.localeCompare(b.name , "fr"));
}


function triePrixCroi(resultat){
    return resultat.sort((a,b)=>a.price-b.price);
}

function triePrixDec(resultat){
    return resultat.sort((a,b)=>b.price-a.price);
}

function trieQuantitéCroi(resultat){
   return resultat.sort((a,b)=>a.quantity-b.quantity);
}

function trieQuantitéDec(resultat){
    return resultat.sort((a,b)=>b.quantity-a.quantity);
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