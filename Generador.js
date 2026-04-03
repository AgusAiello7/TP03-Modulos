import fs from "fs/promises";

async function generarCSV() {
  try {
    const data = await fs.readFile("productos.json", "utf8");
    const productos = JSON.parse(data);

    let csv = "nombre,precio\n"; 

    productos.forEach(producto => {
      csv += `${producto.nombre},${producto.precio}\n`;
    });

    await fs.writeFile("productos.csv", csv, "utf8");

    console.log("Archivo CSV generado exitosamente.");
  } catch (error) {
    console.error("Error:", error.message);
  }
}

export {generarCSV};
