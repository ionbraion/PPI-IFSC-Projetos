
const inputBusca = document.getElementById('inputBusca');
const btnBuscar = document.getElementById('btnBuscar');
const statusTexto = document.getElementById('status');
const gradeFilmes = document.getElementById('gradeFilmes');

const API_KEY = '289a5d96';
const URL_BASE = 'https://www.omdbapi.com/';


async function buscarFilmes() {
    const termo = inputBusca.value.trim();

    if (termo === '') {
        statusTexto.textContent = 'Por favor, digite o nome de um filme.';
        return;
    }

    statusTexto.textContent = 'Buscando filmes na API...';
    gradeFilmes.innerHTML = '';

    try {
        const urlBusca = `${URL_BASE}?apikey=${API_KEY}&s=${encodeURIComponent(termo)}`;
        const response = await fetch(urlBusca);
        const dados = await response.json();

        if (dados.Response === 'False') {
            statusTexto.textContent = `Nenhum filme encontrado: ${dados.Error}`;
            return;
        }

        statusTexto.textContent = `Exibindo resultados para "${termo}":`;

        const listaFilmes = dados.Search.slice(0, 8);

        const filmesDetalhados = await Promise.all(
            listaFilmes.map(async (filme) => {
                const respDetalhe = await fetch(`${URL_BASE}?apikey=${API_KEY}&i=${filme.imdbID}`);
                return await respDetalhe.json();
            })
        );

        renderizarFilmes(filmesDetalhados);

    } catch (erro) {
        statusTexto.textContent = 'Erro ao conectar com a API. Verifique sua internet.';
        console.error(erro);
    }
}

function renderizarFilmes(filmes) {
    gradeFilmes.innerHTML = filmes.map(filme => {
        const poster = filme.Poster !== 'N/A'
            ? filme.Poster
            : 'https://via.placeholder.com/300x450?text=Sem+Imagem';

        return `
            <article class="card-filme">
                <img src="${poster}" alt="Pôster de ${filme.Title}">
                <div class="card-info">
                    <h3>${filme.Title}</h3>
                    <p class="meta"><strong>Ano:</strong> ${filme.Year} | <strong>Nota IMDb:</strong> ⭐ ${filme.imdbRating}</p>
                    <p class="meta"><strong>Gênero:</strong> ${filme.Genre}</p>
                    <p class="sinopse">${filme.Plot !== 'N/A' ? filme.Plot : 'Sinopse não disponível.'}</p>
                </div>
            </article>
        `;
    }).join('');
}


btnBuscar.addEventListener('click', buscarFilmes);

inputBusca.addEventListener('keypress', (evento) => {
    if (evento.key === 'Enter') {
        buscarFilmes();
    }
});