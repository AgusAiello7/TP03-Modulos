function analizarTexto(texto) {
    const caracteres = texto.length;
    const palabras = texto.trim().split(/\s+/).filter(word => word.length > 0).length;
    const vocales = (texto.match(/[aeiouáéíóúü]/gi) || []).length;
    const letras = (texto.match(/[a-záéíóúü]/gi) || []).length;
    const consonantes = letras - vocales;

    return {
        caracteres,
        palabras,
        vocales,
        consonantes
    };
}
export { analizarTexto };
