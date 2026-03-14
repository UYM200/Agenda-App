Notification.requestPermission()

function revisarRecordatorios(){

const ahora=new Date()

Object.values(listas).forEach(lista=>{

lista.forEach(tarea=>{

if(!tarea.fecha || !tarea.hora || !tarea.recordatorio) return

const fechaHora=new Date(tarea.fecha+" "+tarea.hora)

if(ahora>=fechaHora){

new Notification("Recordatorio",{body:tarea.titulo})

}

})

})

}

setInterval(revisarRecordatorios,60000)