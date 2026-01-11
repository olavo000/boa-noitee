
document.addEventListener("DOMContentLoaded", () => {

  
    const fotoBox = document.getElementById("fotoBox");
    const mensagem = document.getElementById("mensagem");


    if (!fotoBox || !mensagem) {
        console.error("Erro: fotoBox ou mensagem não encontrados.");
        return;
    }


    fotoBox.addEventListener("click", () => {
 
        fotoBox.style.display = "none";

     
        mensagem.classList.remove("hidden");
    });

});
