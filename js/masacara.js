var telefone = document.getElementById("telefone")

telefone.addEventListener("input", () => {
    // Aqui esta sendo feito a remocao de letras e espacos
    var LimparValor = telefone.value.replace(/\D/g, "").substring(0, 11);
    
    var numerosArray= LimparValor.split("");
    var numeroformatado = "";
    if(numerosArray.length > 0){
        numeroformatado += `(${numerosArray.slice(0,2).join("")})`;
    }

    if(numerosArray.length > 2){
        numeroformatado += ` ${numerosArray.slice(2,7).join("")}`;
    }

    if(numerosArray.length > 7){
    numeroformatado += `-${numerosArray.slice(7,11).join("")}`;
    }

    // Aqui irei enviar para o campo o numero que sera formatado
    telefone.value = numeroformatado;
});


// Mascara para a password

var senha = document.getElementById("senha");

senha.addEventListener("input", () => {
    // Remove apenas espaços em branco
    var senhaSemEspacos = senha.value.replace(/\s/g, "");
    senha.value = senhaSemEspacos;
});


// Mascara para o confirmar senha

var confirmar_senha = document.getElementById("confirmar_senha");

confirmar_senha.addEventListener("input", () => {
    // Remove apenas espaços em branco
    var senhaSemEspacos = senha.value.replace(/\s/g, "");
    senha.value = senhaSemEspacos;
});