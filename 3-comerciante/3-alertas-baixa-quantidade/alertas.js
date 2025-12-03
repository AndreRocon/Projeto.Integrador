const ativarAlerta = document.getElementById('ativar-alerta');
ativarAlerta.addEventListener('change', function () {
    const qtdAlerta = document.getElementById('qtdAlerta');
    const btSalvar = document.getElementById('btSalvar');
    if (this.checked) {
        qtdAlerta.classList.remove('hide');
        btSalvar.classList.remove('hide');
    } else {
        qtdAlerta.classList.add('hide');
        btSalvar.classList.add('hide');
    }
});
