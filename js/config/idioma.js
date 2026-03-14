let idioma=localStorage.getItem("idioma") || "es"

function cargarIdioma(){

fetch(`lang/${idioma}.json`)
.then(res=>res.json())
.then(textos=>{

document.querySelectorAll("[data-lang]").forEach(el=>{

const clave=el.getAttribute("data-lang")
el.innerText=textos[clave]

})

})

}

function cambiarIdioma(nuevo){

idioma=nuevo
localStorage.setItem("idioma",nuevo)

cargarIdioma()

}

cargarIdioma()