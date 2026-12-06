import { obterDestinos, obterInfoPais } from './dados.js';

function escaparTexto(valor) {
    return String(valor ?? '')
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}

function criarCartaoDestino(item, infoPais) {
    const artigo = document.createElement('article');
    artigo.className = 'card-destino';

    const imagem = escaparTexto(item.imagem);
    const alt = escaparTexto(item.alt);
    const pais = escaparTexto(item.pais);
    const regiao = escaparTexto(item.regiao);
    const nome = escaparTexto(item.nome);
    const resumo = escaparTexto(item.resumo);
    const curiosidade = escaparTexto(item.curiosidade);

    const detalhePais = infoPais
        ? `<p><strong>Capital:</strong> ${escaparTexto(infoPais.capital)} · <strong>População:</strong> ${escaparTexto(infoPais.populacao)}</p>`
        : '';

    artigo.innerHTML = `
        <img src="${imagem}" alt="${alt}" loading="lazy">
        <p class="card-regiao">${pais} · ${regiao}</p>
        <h3>${nome}</h3>
        <p>${resumo}</p>
        <p><strong>Curiosidade:</strong> ${curiosidade}</p>
        ${detalhePais}
    `;
    return artigo;
}

export async function renderizarDestaquesHome(seletorContainer) {
    const container = document.querySelector(seletorContainer);
    if (!container) return;

    try {
        const destinos = await obterDestinos();
        const destaques = destinos.filter((d) => d.destaqueHome);
        container.innerHTML = '';

        const itensComPais = await Promise.all(
            destaques.map(async (item) => ({
                item,
                infoPais: item.codigoPais ? await obterInfoPais(item.codigoPais) : null
            }))
        );

        itensComPais.forEach(({ item, infoPais }) => {
            container.appendChild(criarCartaoDestino(item, infoPais));
        });
    } catch (erro) {
        container.innerHTML = `<p>Erro ao carregar destaques: ${escaparTexto(erro.message)}</p>`;
    }
}

export async function inicializarPaginaDestinos(seletorLista, seletorFiltroCategoria) {
    const container = document.querySelector(seletorLista);
    const filtro = document.querySelector(seletorFiltroCategoria);
    if (!container) return;

    try {
        const destinos = await obterDestinos();

        const desenhar = async (categoriaSelecionada = 'todos') => {
            const filtrados = categoriaSelecionada === 'todos'
                ? destinos
                : destinos.filter((d) => d.categoria === categoriaSelecionada);

            container.innerHTML = '';

            const itensComPais = await Promise.all(
                filtrados.map(async (item) => ({
                    item,
                    infoPais: item.codigoPais ? await obterInfoPais(item.codigoPais) : null
                }))
            );

            itensComPais.forEach(({ item, infoPais }) => {
                container.appendChild(criarCartaoDestino(item, infoPais));
            });
        };

        await desenhar();

        if (filtro) {
            filtro.addEventListener('change', (evento) => {
                desenhar(evento.target.value);
            });
        }
    } catch (erro) {
        container.innerHTML = `<p>Erro ao carregar destinos: ${escaparTexto(erro.message)}</p>`;
    }
}

export async function renderizarCuriosidades(seletorContainer) {
    const container = document.querySelector(seletorContainer);
    if (!container) return;

    try {
        const destinos = await obterDestinos();
        container.innerHTML = '';

        destinos.forEach((item) => {
            const card = document.createElement('article');
            card.className = 'card-destino';
            card.innerHTML = `
                <p class="card-regiao">${escaparTexto(item.nome)} (${escaparTexto(item.pais)})</p>
                <h3>História e Curiosidade</h3>
                <p>${escaparTexto(item.curiosidade)}</p>
            `;
            container.appendChild(card);
        });
    } catch (erro) {
        container.innerHTML = `<p>Erro ao carregar curiosidades: ${escaparTexto(erro.message)}</p>`;
    }
}