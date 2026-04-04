import {leerArchivo, agregarProducto, buscarProducto} from "./Productos.js"
import {fechaActual} from "./Fechas.js"
import {obtenerPais} from "./Paises.js"
import {generarCSV} from "./Generador.js"
import {temporizador} from "./Temporizador.js"
import {analizarTexto} from "./Texto.js"
import {validarPassword} from "./Validacion.js"

//leerArchivo('./productos.json')
//agregarProducto('Televisión 85 pulgadas', 2000000)
//fechaActual() 
//obtenerPais("Israel")
//buscarProducto("Mouse");
//generarCSV();
//temporizador()
console.log(analizarTexto("Hola Mundo"))
//console.log(validarPassword('0ABCDefghi'));
//console.log(validarPassword('abcdehijk'));
//console.log(validarPassword('AbcdEfg'));
//console.log(validarPassword('0abc'));