const CHAVE_FILTRO = "mundo_inexplorado_regiao";
const CHAVE_FAVORITOS = "mundo_inexplorado_favoritos";

export function salvarRegiaoSelecionada(regiao) {
  try {
    localStorage.setItem(CHAVE_FILTRO, String(regiao || "Todas"));
  } catch (erro) {
    console.warn("Não foi possível salvar a região no localStorage:", erro);
  }
}

export function obterRegiaoSelecionada() {
  try {
    return localStorage.getItem(CHAVE_FILTRO) || "Todas";
  } catch (erro) {
    console.warn("Não foi possível ler a região no localStorage:", erro);
    return "Todas";
  }
}

export function obterFavoritos() {
  try {
    const bruto = localStorage.getItem(CHAVE_FAVORITOS);
    const lista = bruto ? JSON.parse(bruto) : [];
    return Array.isArray(lista) ? lista.filter((item) => typeof item === "string") : [];
  } catch (erro) {
    console.warn("Não foi possível ler os favoritos no localStorage:", erro);
    return [];
  }
}

export function alternarFavorito(idDestino) {
  if (typeof idDestino !== "string" || idDestino.trim() === "") {
    return obterFavoritos();
  }

  const atuais = obterFavoritos();
  const existe = atuais.includes(idDestino);
  const atualizados = existe
    ? atuais.filter((item) => item !== idDestino)
    : [...atuais, idDestino];

  try {
    localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(atualizados));
  } catch (erro) {
    console.warn("Não foi possível atualizar os favoritos no localStorage:", erro);
  }

  return atualizados;
}