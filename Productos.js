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
function buscarProducto(nombre) {
    fs.readFile('productos.json', 'utf8', (err, data) => {
        if (err) {
            console.error('Error leyendo el archivo:', err);
            return;
        }

        let productos;
        try {
            productos = JSON.parse(data);
        } catch (parseError) {
            console.error('Error:', parseError);
            return;
        }

        const producto = productos.find(p => p.nombre && p.nombre.toLowerCase() === nombre.toLowerCase());

        if (producto) {
            console.log('Producto encontrado');
            console.log('Nombre:', producto.nombre);
            console.log('Precio:', producto.precio);
        } else {
            console.log('Producto no encontrado');
        }
    });
}

export {agregarProducto, leerArchivo, buscarProducto}