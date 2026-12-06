function escaparHtml(texto) {
  return String(texto ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const params = new URLSearchParams(window.location.search);
const destinoResultado = document.querySelector("#resultado-envio");

if (destinoResultado) {
  const campos = [
    ["Nome", params.get("nome")],
    ["E-mail", params.get("email")],
    ["Destino / Lugar", params.get("destino") || params.get("lugar")],
    ["Região", params.get("regiao")],
    ["Altitude (m)", params.get("altitude")],
    ["Observações / Mensagem", params.get("observacoes") || params.get("mensagem")]
  ].filter(([, valor]) => valor && valor.trim() !== "");

  destinoResultado.innerHTML = campos.length
    ? `<dl>${campos
        .map(([rotulo, valor]) => `<dt>${escaparHtml(rotulo)}</dt><dd>${escaparHtml(valor)}</dd>`)
        .join("")}</dl>`
    : "<p>Nenhum dado de formulário foi recebido.</p>";
}