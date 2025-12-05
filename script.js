const Cliente = {
    nome: document.querySelector("#nome do cliente"),
    cpf: document.querySelector("#cpf do cliente"),
    formulario: document.querySelector("dados do cliente")
};

const endereco ={
    cep: document.querySelector("#cep").value,
    bairro: document.querySelector("#bairro"),
    cidade: document.querySelector("#cidade"),
    complemento: document.querySelector("complemento"),
    numero: document.querySelector("#numero"),
    uf: document.querySelector("#uf"),
};

// Adiciona um "ouvinte" para capturar o disparo do evento de submit do formulário{
  //  evento.preventDefault(); // Impede o reload automática da página



//função que faz a busca do cep
async function consultarCEP(cep) {
  const url = await fetch (`https://viacep.com.br/ws/${cep}/json/`);
  const resposta = await url.json();
// Variável do tipo objeto para receber os dados do CEP do usuário
const dadosDoCEP = {
    rua: resposta.logradouro,
    bairro: resposta.bairro,
    cidade: resposta.localidade,
    estado: resposta.estado,
    uf: resposta.uf
}

console.log(dadosDoCEP);
return dadosDoCEP;
}

consultarCEP(cep);
