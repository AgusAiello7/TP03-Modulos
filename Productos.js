import fs from 'fs';
function leerArchivo(archivo){
    fs.readFile(archivo, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return;
        }
        const objeto = JSON.parse(data);
        console.log(objeto);
    });
}

function agregarProducto(nombre, precio)
{
    fs.readFile('productos.json', 'utf8', (err, data) => {
        if(err){
            console.error(err)
            return 
    }
    let objetos = JSON.parse(data)
    let id = objetos.length + 1
    objetos.push({id, nombre, precio})
    fs.writeFile('productos.json', JSON.stringify(objetos, null, 2), (err) => {
    if (err) throw err;
    console.log('Objeto agregado exitosamente');
    console.log(objetos)
})
})
}



export {agregarProducto, leerArchivo}