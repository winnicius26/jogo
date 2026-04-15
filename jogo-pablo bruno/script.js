let numerosecreto = Math.floor(Math.random()  * 10) + 1;

function verificar() {
    let palpite = documento.gerElementByid("inputnumero").value;
    let mensagem = documento.getElementByid("mensagem");

    if (palpite == numeroSecreto) {
        mensagem.innerText = "voce acertou";
    } else if (palpite < numeroSecreto) {
        mensagem.innerText = "tente um numero maior!";
    } else {
        mensagem.innerText = "tente um numero maior!"
    }
}