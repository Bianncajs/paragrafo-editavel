const paragrafo = document.getElementById("paragrafo");
const botao = document.getElementById("botao");

botao.addEventListener("click", function () {
    if (botao.textContent === "Editar parágrafo") {
        paragrafo.contentEditable = "true";
        paragrafo.focus();
        botao.textContent = "Salvar mudança";

    } else {
        paragrafo.contentEditable = "false";
        botao.textContent = "Editar parágrafo";
    }
});