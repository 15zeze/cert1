


let numeroAleatorio = Math.floor(Math.random() * 100) + 1; 
let tentativasRestantes = 5; 

function geraNumero() {

    if (tentativasRestantes <= 0) {
        document.getElementById("ACABOU").textContent = "Fim de jogo! Você não tem mais tentativas.";
        return; 
    }

  
    let chute = parseInt(document.getElementById("entradaChute").value);


    tentativasRestantes--;


    document.getElementById("resultadoChute").textContent = `Seu chute: ${chute}`;
    document.getElementById("numeroAleatorio").textContent = `Número secreto: ${numeroAleatorio}`;


    if (chute === numeroAleatorio) {
        document.getElementById("resultadoChute").textContent = "Parabéns! Você acertou!";
    } else if (tentativasRestantes === 0) {
        document.getElementById("resultadoChute").textContent = `Você perdeu! O número era ${numeroAleatorio}.`;
    } else {
        document.getElementById("tentativasRestantes").textContent = tentativasRestantes;
        
    }
}