// -------------------------------- Maneira Convencional -------------------------------- 

// const openButtons = document.querySelectorAll(".open-modal");

// openButtons.forEach(button => {
//     button.addEventListener('click', () => {
//         const modalId = button.getAttribute('data-modal');
//         const modal = document.getElementById(modalId)
//         modal.show()
//     });
// });

// const closeButtons = document.querySelectorAll(".close-modal")

// closeButtons.forEach(button => {
//     button.addEventListener('click', () => {
//         const modalId = button.getAttribute('data-modal');
//         const modal = document.getElementById(modalId)

//         modal.close()
//     })
// })


// -------------------------------- Maneira com JSON -------------------------------- 

let listaSorvetes = [] // Declara a lista vazia para ser preenchida

async function carregarProdutos() { // Cria uma função de promessa, ou seja, não instantanea.
    try { // Tenta executar, caso não dê, cai no catch
        const resposta = await fetch('produtos.json'); // Espera a busca pelo arquivo json
        listaSorvetes = await resposta.json(); // Responde e preenche a lista com o json
        console.log("Produtos carregados!", listaSorvetes); // Imprime sucesso
        ativarCliques(); // Ativa os cliques, antes desse processo, eles não funcionam
    }
    catch (erroCarregamentoProdutos) { // Imprime um erro
        console.error("Erro ao carregar o JSON", erroCarregamentoProdutos)
    }
}


const modal = document.getElementById("meuModal"); // Procura os elementos por id 'meuModal'
const buttonFechar = document.querySelector(".fechar"); // Pega apenas o botao fechar necessario, ate pq no modal só tem um

function ativarCliques() // A função que foi citada logo acima, é essa em questão.
{

    document.querySelectorAll('.btn-abrir').forEach(botao => { // Seleciona todos botões 'btn-abrir' e percorre eles
    botao.addEventListener('click', () => { // quando no botão clicado executar tal função
        const idClicado = botao.getAttribute('data-id'); // pega o valor atribuido ao atributo 'data-id'
        const dadosSorvetes = listaSorvetes.find(sorvete => sorvete.id == idClicado); // Busca o id definido pelo 'idClicado' e define os valores em base do Id 

        if (dadosSorvetes) { // se for verdadeiro (se achar) ele troca os valores dentro do id com o valor determinado
        document.getElementById('modal-nome').innerText = dadosSorvetes.nome;
        document.getElementById('modal-descricao').innerText = dadosSorvetes.desc;
        document.getElementById('modal-preco').innerText = dadosSorvetes.preco;

        const imgElement = document.getElementById('modal-img');
        imgElement.src = dadosSorvetes.imagem;
        imgElement.alt = dadosSorvetes.nome;
        
        modal.style.display = "flex"; // Mostra o modal
        }
        
    });
});

}

carregarProdutos(); // inicializa a função da "API" com o json

// buttonFechar.onclick = () =>  modal.style.display = "none"; // Ele é responsavel por fechar o modal hehe

function fecharModal() {
    modal.classList.add("fechando");

    setTimeout(() => {
        modal.style.display = "none";
        modal.classList.remove("fechando");
        document.body.style.overflow = "auto";
    }, 300);
}

buttonFechar.onclick = fecharModal

// Teste de fechamento por clique fora da caixa

window.onclick = (event) => {
    if(event.target == modal) {
        fecharModal();
    }
}

