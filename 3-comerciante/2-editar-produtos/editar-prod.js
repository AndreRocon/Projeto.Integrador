const query = window.location.search;
const params = new URLSearchParams(query);
const produtoId = params.get('prodId');
const prod = vetComerciantes.flatMap(comerciante => comerciante.produtos).find(p => p.id == produtoId);

const inNome = document.getElementById('inNome');
const inPreco = document.getElementById('inPreco');
const inDescricao = document.getElementById('inDescricao');
const inImagem = document.getElementById('inImagem');

inNome.value = prod.nome;
inPreco.value = prod.preco;
inDescricao.value = prod.descricao;
inImagem.value = prod.imagem;
