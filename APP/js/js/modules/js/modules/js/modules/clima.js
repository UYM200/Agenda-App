const API_KEY="TU_API_KEY"

function guardarCiudad(){

const ciudad=document.getElementById("ciudadInput").value

localStorage.setItem("ciudadUsuario",ciudad)

cargarClima()

}

function cargarClima(){

const ciudad=localStorage.getItem("ciudadUsuario") || "Bogota"

const api=`https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&units=metric&appid=${API_KEY}`

fetch(api)
.then(res=>res.json())
.then(data=>{

document.getElementById("temp").innerText=
ciudad+" "+data.main.temp+"°C"

})

}

cargarClima()