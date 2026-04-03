function temporizador() {
let contador = 1;

const intervalo = setInterval(() => {
  console.log(contador);

  if (contador >= 10) {
    clearInterval(intervalo);
    console.log("Fin del contador");
  }

  contador += 1;
}, 1000);
}

export {temporizador};

