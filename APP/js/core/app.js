function mostrarSeccion(seccion){

document.querySelectorAll("section").forEach(sec=>{
sec.style.display="none";
})

document.getElementById(seccion).style.display="block"

}
