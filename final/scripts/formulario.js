function escaparTexto(valor) {
    return String(valor ?? '')
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}

export function configurarFormulario(seletorForm, paginaDestino = 'obrigado.html') {
    const form = document.querySelector(seletorForm);
    if (!form) return;

    form.addEventListener('submit', (evento) => {
        evento.preventDefault();
        const dados = new FormData(form);
        const parametros = new URLSearchParams();

        for (const [chave, valor] of dados.entries()) {
            const limpo = String(valor ?? '').trim();
            if (limpo !== '') {
                parametros.set(chave, limpo);
            }
        }

        window.location.href = `${paginaDestino}?${parametros.toString()}`;
    });
}

export function exibirResultadoFormulario(seletorContainer, linkVoltar = 'curiosidades.html') {
    const container = document.querySelector(seletorContainer);
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const nome = escaparTexto(params.get('nome') || 'Visitante');
    const email = escaparTexto(params.get('email') || 'Não informado');
    const lugar = escaparTexto(params.get('lugar') || params.get('destino') || 'Não informado');
    const regiao = params.get('regiao') ? escaparTexto(params.get('regiao')) : '';
    const altitude = params.get('altitude') ? escaparTexto(params.get('altitude')) : '';
    const mensagem = escaparTexto(
        params.get('mensagem') || params.get('observacoes') || 'Sem mensagem adicional.'
    );

    const linhaRegiao = regiao ? `<p><strong>Região:</strong> ${regiao}</p>` : '';
    const linhaAltitude = altitude ? `<p><strong>Altitude:</strong> ${altitude} m</p>` : '';

    container.innerHTML = `
        <article class="card-destino">
            <h2>Registro / Sugestão Recebida</h2>
            <p><strong>Nome:</strong> ${nome}</p>
            <p><strong>E-mail:</strong> ${email}</p>
            <p><strong>Lugar ou destino sugerido:</strong> ${lugar}</p>
            ${linhaRegiao}
            ${linhaAltitude}
            <p><strong>Mensagem:</strong> ${mensagem}</p>
            <div class="card-acoes">
                <a class="botao-acao" href="${escaparTexto(linkVoltar)}">Voltar</a>
            </div>
        </article>
    `;
}