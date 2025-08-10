let listaDeNumerosSorteados =[];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;


function exibiTextoNaTela(tag,texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female',{rate: 1.3});
};

function exibirMensagemInicial(){
    exibiTextoNaTela('h1','Jogo do Número Secreto');
    exibiTextoNaTela('p', 'Escolha um numero de 1 á 10' );

}
exibirMensagemInicial();

function verificarChute() {
    let chute = document.querySelector('input').value;
    if ( chute == numeroSecreto){
        exibiTextoNaTela('h1','Você Acertou');
        let palavraTentativa = tentativas > 1 ? 'tentativas':'tentiva';
        let mensagemTentativas  = `Você Descobriu o numero Sercreto (${numeroSecreto}) com ${tentativas} ${palavraTentativa}`;
        exibiTextoNaTela('p',mensagemTentativas)
        limparCampo();
        document.getElementById('reiniciar').removeAttribute('disabled');
    
    } else{
        if ( chute > numeroSecreto){
            exibiTextoNaTela('p','Seu numero é menor que numero secreto');
        } else{
            exibiTextoNaTela('p','Seu numero é maior que numero secreto');
        }
        tentativas++;
        limparCampo();

    }
 };

 function gerarNumeroAleatorio(){
     let numeroEscolhido = parseInt(Math.random() *numeroLimite + 1);
     let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

     if (quantidadeDeElementosNaLista == 10){
        listaDeNumerosSorteados = [];
     }
     if(listaDeNumerosSorteados.includes(numeroEscolhido)){
        return gerarNumeroAleatorio();
   }else {
        listaDeNumerosSorteados.push(numeroEscolhido)
        console.log(listaDeNumerosSorteados)
         return numeroEscolhido;
   }
 };
 function limparCampo(){
    chute = document.querySelector('input');
    chute.value = '';
 }
 function reniciarJogo(){
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled',true);

 }