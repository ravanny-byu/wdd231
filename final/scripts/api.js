export async function carregarDestinos(url = "./dados/destinos.json") {
  try {
    if (typeof url !== "string" || url.trim() === "") {
      throw new Error("URL de dados inválida.");
    }

    const resposta = await fetch(url);
    if (!resposta.ok) {
      throw new Error(`Falha ao carregar dados (${resposta.status})`);
    }

    const dados = await resposta.json();
    if (!Array.isArray(dados)) {
      throw new Error("Formato JSON inválido: esperado um array.");
    }

    return dados;
  } catch (erro) {
    console.error("Erro em carregarDestinos:", erro);
    throw erro;
  }
}