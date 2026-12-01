const menu = document.querySelector("#menu");
const nav = document.querySelector("nav");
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