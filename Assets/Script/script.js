const botao = document.querySelector("#botaoTema");
const icone = document.querySelector("#iconeTema");
const documento = document.documentElement;

function aplicarTema(tema) {
    documento.setAttribute('data-bs-theme', tema);
    localStorage.setItem('tema', tema);

    if (tema === 'dark') {
        icone.classList.remove('bi-brightness-high');
        icone.classList.add('bi-moon-stars');
    } else {
        icone.classList.remove('bi-moon-stars');
        icone.classList.add('bi-brightness-high');
    }
}

botao.addEventListener('click', () => {
    const temaAtual = documento.getAttribute('data-bs-theme');
    let novoTema;

    if (temaAtual === 'light') {
        novoTema = 'dark';
    } else {
        novoTema = 'light';
    }

    aplicarTema(novoTema);
});

let temaSalvo = localStorage.getItem('tema');
if (temaSalvo === null) {
  temaSalvo = 'light';
}
aplicarTema(temaSalvo);