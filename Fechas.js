import dayjs from "dayjs";

function fechaActual(){
    const Ahora = dayjs()
    let Dia = Ahora.format('DD/MM/YYYY')
    let Hora = Ahora.format('HH:mm')
    console.log(Dia)
    console.log(Hora)
}

export{fechaActual}