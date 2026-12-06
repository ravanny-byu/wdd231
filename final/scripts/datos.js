export async function obterDestinos() {
    try {
        const resposta = await fetch('dados/destinos.json');
        if (!resposta.ok) {
            throw new Error(`Não foi possível carregar dados/destinos.json (${resposta.status})`);
        }
        const dados = await resposta.json();
        if (!Array.isArray(dados)) {
            throw new Error('Formato inválido em dados/destinos.json: esperado um array.');
        }
        return dados;
    } catch (erro) {
        console.error('Erro em obterDestinos:', erro);
        throw erro;
    }
}

export async function obterInfoPais(codigoPais) {
    if (!codigoPais) return null;

    try {
        const codigoLimpo = encodeURIComponent(String(codigoPais).trim());
        const resposta = await fetch(`https://restcountries.com/v3.1/alpha/${codigoLimpo}`);
        if (!resposta.ok) return null;

        const dados = await resposta.json();
        const pais = Array.isArray(dados) ? dados[0] : dados;

        return {
            capital: pais?.capital?.[0] || 'N/D',
            populacao: typeof pais?.population === 'number'
                ? pais.population.toLocaleString('pt-BR')
                : 'N/D'
        };
    } catch {
        return null;
    }
}