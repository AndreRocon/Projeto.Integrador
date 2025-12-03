const btRelevancia = document.getElementById('btRelevancia');
const btRecente = document.getElementById('btRecente');


btRelevancia.addEventListener('click', () => {
    const ordenarRelevancia = vetComerciantes.sort((a, b) => {
        return b.relevancia - a.relevancia;
    });
    callAtualizarLojas(ordenarRelevancia);
});

btRecente.addEventListener('click', () => {
    const ordenarRecente = vetComerciantes.sort((a, b) => {
        return new Date(b.data) - new Date(a.data);
    });
    callAtualizarLojas(ordenarRecente);
});
