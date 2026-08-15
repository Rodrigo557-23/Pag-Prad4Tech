/* =====================================
   PRAD4TECH
   JavaScript
===================================== */

//==========================
// Navbar al hacer scroll
//==========================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        navbar.style.background="#111827";
        navbar.style.padding="12px 0";
        navbar.style.boxShadow="0px 5px 15px rgba(0,0,0,.2)";

    }else{

        navbar.style.background="rgba(17,24,39,.95)";
        navbar.style.padding="18px 0";
        navbar.style.boxShadow="none";

    }

});

//==========================
// Animación de aparición
//==========================

const observer = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("mostrar");

        }

    });

});

document.querySelectorAll(".card").forEach(card=>{

    observer.observe(card);

});

//==========================
// Botón volver arriba
//==========================

const boton = document.createElement("button");

boton.innerHTML='<i class="fa-solid fa-arrow-up"></i>';

boton.id="btnTop";

document.body.appendChild(boton);

boton.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

window.addEventListener("scroll",()=>{

    if(window.scrollY>300){

        boton.style.display="flex";

    }else{

        boton.style.display="none";

    }

});

//==========================
// Mensaje de bienvenida
//==========================

console.log("Bienvenido a Prad4Tech");