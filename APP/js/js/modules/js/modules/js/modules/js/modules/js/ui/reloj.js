function actualizarReloj(){

const ahora=new Date()

document.getElementById("reloj").innerText=
ahora.toLocaleTimeString()

}

setInterval(actualizarReloj,1000)