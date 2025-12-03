const query = window.location.search;
const params = new URLSearchParams(query);
const produtoId = params.get('produto');

const produto = vetComerciantes.flatMap(comerciante => comerciante.produtos)
    .find(prod => prod.id == produtoId);


document.getElementById('imgProduto').src = `../../../imagens/${produto.imagem}` || 'img-nao-disponivel.png';
document.getElementById('nomeProduto').innerText = produto.nome;
document.getElementById('descProduto').innerText = produto.descricao;
document.getElementById('marcaProduto').innerText = produto.marca;
document.getElementById('precoProduto').innerText = `R$ ${produto.preco.toFixed(2)}`;
