import axios from 'axios'

async function obtenerPais(nombrePais){
    try{
        const res = await axios.get(`https://www.apicountries.com/name/${nombrePais}`)
        const data = JSON.parse(res);
        console.log(data.name)
        console.log(data.capital)
        console.log(data.region)
        console.log(data.population)
    } catch (error) {
        console.error('Error', error)
    }
}

export {obtenerPais}