let listas = JSON.parse(localStorage.getItem("listasAgenda")) || {
casa: [],
trabajo: [],
estudio: []
}

let listaActual="casa"

function guardarListas(){
localStorage.setItem("listasAgenda",JSON.stringify(listas))
}

function cambiarLista(nombre){

listaActual=nombre
mostrarTareas()

}

function crearLista(){

const nombre=document.getElementById("nuevaListaNombre").value
if(!nombre) return

listas[nombre]=[]
guardarListas()

}

function crearTarea(){

const titulo=document.getElementById("tituloTarea").value
const fecha=document.getElementById("fechaTarea").value
const hora=document.getElementById("horaTarea").value
const recordatorio=document.getElementById("recordatorio").checked

const tarea={
titulo,
fecha,
hora,
recordatorio,
completada:false
}

listas[listaActual].push(tarea)

guardarListas()
mostrarTareas()

}

function mostrarTareas(){

const lista=document.getElementById("listaTareas")
lista.innerHTML=""

listas[listaActual].forEach((tarea,index)=>{

const li=document.createElement("li")

if(tarea.completada) li.classList.add("completada")

li.innerHTML=`
${tarea.titulo}
<br>
${tarea.fecha} ${tarea.hora}

<button onclick="completarTarea(${index})">✔</button>
<button onclick="eliminarTarea(${index})">🗑</button>
`

lista.appendChild(li)

})

}

function completarTarea(index){

listas[listaActual][index].completada=!listas[listaActual][index].completada
guardarListas()
mostrarTareas()

}

function eliminarTarea(index){

listas[listaActual].splice(index,1)
guardarListas()
mostrarTareas()

}

mostrarTareas()