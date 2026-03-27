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

export {leerArchivo}