function escaparTexto(valor) {
  return String(valor ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function filtrarDestinos(lista, regiao) {
  if (!Array.isArray(lista)) return [];
  if (!regiao || regiao === "Todas") return lista;
  return lista.filter((destino) => destino.regiao === regiao);
}

export function renderizarCards(container, destinos, favoritos = []) {
  if (!container) return;

  const listaSegura = Array.isArray(destinos) ? destinos : [];
  const favoritosSeguros = Array.isArray(favoritos) ? favoritos : [];

  if (listaSegura.length === 0) {
    container.innerHTML = "<p>Nenhum destino encontrado para esta região.</p>";
    return;
  }

  const htmlCards = listaSegura
    .map((destino) => {
      const id = escaparTexto(destino.id);
      const nome = escaparTexto(destino.nome);
      const regiao = escaparTexto(destino.regiao);
      const categoria = escaparTexto(destino.categoria);
      const altitude = escaparTexto(destino.altitudeMetros);
      const resumo = escaparTexto(destino.resumo);
      const imagem = destino.imagem ? escaparTexto(destino.imagem) : "";
      const alt = destino.alt ? escaparTexto(destino.alt) : nome;
      const blocoImagem = imagem
        ? `<img src="${imagem}" alt="${alt}" class="card-imagem" loading="lazy">`
        : "";
      const favoritoAtivo = favoritosSeguros.includes(destino.id);

      return `
        <article class="card-destino" data-id="${id}">
          ${blocoImagem}
          <p class="card-regiao">${regiao} · ${categoria}</p>
          <h3>${nome}</h3>
          <p class="card-altitude">Altitude: ${altitude} m</p>
          <p>${resumo}</p>
          <div class="card-acoes">
            <button type="button" class="btn-detalhes" data-id="${id}">Ver detalhes</button>
            <button type="button" class="btn-favorito" data-id="${id}" aria-pressed="${favoritoAtivo}">
              ${favoritoAtivo ? "Salvo" : "Salvar"}
            </button>
          </div>
        </article>
      `;
    })
    .join("");

  container.innerHTML = htmlCards;
}