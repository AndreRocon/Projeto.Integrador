const vetProds = document.querySelectorAll('.produto-item');

vetProds.forEach(prod => {
    prod.addEventListener('click', () => {
        const prodId = prod.id;
        window.location.href = `editar-prod.html?prodId=${prodId}`;
    });
});
