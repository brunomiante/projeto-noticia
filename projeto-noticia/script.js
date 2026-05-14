const botao = document.getElementById("btn");

const texto = document.getElementById("texto-extra");

botao.addEventListener("click", () => {

    texto.classList.toggle("oculto");

    if (texto.classList.contains("oculto")) {

        botao.innerHTML = "Ler mais";

    } else {

        botao.innerHTML = "Ler menos";

    }

});