const cardVendedor = document.getElementById('card-vendedor');
const sobre = document.getElementById('sobre-vendedor');
const listaProdutos = document.getElementById('div-lista-produtos');

const loja = JSON.parse(localStorage.getItem('vendedorAtual'));

cardVendedor.innerHTML = `
    <div id="card-info-vendedor">
        <img src="../../imagens/${loja.imagem}" alt="Loja">
        <h2>${loja.nome}</h2>
    </div>
   
`;

sobre.innerHTML = `
    <div>
        <h3>Sobre o Vendedor</h3>
        <p>${loja.sobre}</p>
    </div>
     <div>
        <h3><span> Contato: </span></h3>
        <p> +55 (27) 0002-8922 </p>
    </div>
`;

listaProdutos.innerHTML += `
    <ul>
        ${loja.produtos.map(produto => `<li><img src="../../imagens/${produto.imagem}" alt="${produto.nome}"><a href="pagina-produto/pagina-produto.html?produto=${produto.id}">${produto.nome}R$<span class="preco">${produto.preco.toFixed(2)}</span></a></li>`).join('')}
    </ul>
`;

function atualizarListaProdutos(lista) {
    listaProdutos.innerHTML = '';

    listaProdutos.innerHTML += `
    <ul>
        ${lista.map(produto => `
            <li>
                <a href="pagina-produto/pagina-produto.html?produto=${produto.id}">
                    <img src="../../imagens/${produto.imagem}" alt="${produto.nome}">
                    ${produto.nome}
                    R$ ${produto.preco.toFixed(2)}
                </a>
            </li>`).join('')}
    </ul>
`;
}

const btPopular = document.getElementById('btPopular');
const btPreco = document.getElementById('btPreco');

btPopular.addEventListener('click', () => {
    atualizarListaProdutos(loja.produtos.sort((a, b) => b.id - a.id));
});
btPreco.addEventListener('click', () => {
    atualizarListaProdutos(loja.produtos.sort((a, b) => a.preco - b.preco));

});
atualizarListaProdutos(loja.produtos);
