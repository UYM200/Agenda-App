let tiempo=1500
let temporizador

function iniciarPomodoro(){

const minutos=document.getElementById("minutosPomodoro").value
tiempo=minutos*60

temporizador=setInterval(()=>{

tiempo--
mostrarTiempo()

if(tiempo<=0){

clearInterval(temporizador)
alert("Tiempo terminado")

}

},1000)

}

function mostrarTiempo(){

let min=Math.floor(tiempo/60)
let seg=tiempo%60

if(seg<10) seg="0"+seg

document.getElementById("tiempoPomodoro").innerText=min+":"+seg

}

function pausarPomodoro(){
clearInterval(temporizador)
}

function reiniciarPomodoro(){

clearInterval(temporizador)

const minutos=document.getElementById("minutosPomodoro").value
tiempo=minutos*60

mostrarTiempo()

}