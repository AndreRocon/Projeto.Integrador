const menuLateral = document.getElementById('menu-lateral');
let produtos;

if (menuLateral != undefined) {
    menuLateral.innerHTML = `
                        <p>Menu:</p>
                        <hr/>
                        <ul>
                            <li><a href="/3-comerciante/1-add-produtos">Adicionar Produtos</a></li>
                            <li><a href="/3-comerciante/2-editar-produtos">Editar Produtos</a></li>
                            <li><a href="/3-comerciante/3-alertas-baixa-quantidade">Alertas de Baixa Quantidade</a></li>
                            <li><a href="/3-comerciante/4-visualizacao-estatisticas">Visualização de Estatísticas</a></li>
                        </ul>
                    `
}

const menuCentral = document.getElementById('menu-central')
if (menuCentral != undefined) {
    vetComerciantes[0].produtos.forEach(produto => {
        console.log(produto.imagem);

        menuCentral.innerHTML += `
            <div class="produto-item" id="${produto.id}" data-id="${produto.id}">
                <h3>${produto.nome}</h3>
                <img src="../../imagens/${produto.imagem}" alt="${produto.nome}" width="100"/>
                <p>Preço: R$${produto.preco.toFixed(2)}</p>
                <p>Quantidade em estoque: ${produto.quantidade}</p>
            </div>
        `;
    });
}

const btVoltar = document.getElementById("btVoltar");
if (btVoltar != undefined) {
    btVoltar.addEventListener("click", () => {
        window.location.href = "../index.html";
    });
};
