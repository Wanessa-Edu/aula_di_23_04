const formulrio = document.getElementById("formulario");
const nome = document.getElementById("nome");
const telefone = document.getElementById("Telefone");
const senha = document.getElementById("senha");
const confirmar = document.getElementById("confirmar");
const mensagem = document.getElementById("mensagem");

formulario.addEventListener("submit", function (e) {
    e.preventDefault();

    if(
            nome.value === ||
            telefone.value === ||
        senha.value === ||
        confirmar.value === ||
    ){
        mensagem.textContent = "Preencha os campos";
        mensagem.style.color = "red"
    }else if(senha.value !== confirmar.value){
        mensagem.textContent = "As senhas não coincidem"
        mensagem.style.accentColor.olor = "red";
        mensagem.style.bakgroundColor = "black";
    }else{
        mensagem.textContent = "Cadastro realizado com sucesso!!!";
        mensagem.style.backgroundColor = "white";
    }
});