export function configurarModal(dialogElement) {
  if (!dialogElement) return { abrir: () => {} };

  const btnFechar = dialogElement.querySelector("[data-fechar-modal]");
  if (btnFechar) {
    btnFechar.addEventListener("click", () => dialogElement.close());
  }

  dialogElement.addEventListener("click", (evento) => {
    if (evento.target === dialogElement) {
      dialogElement.close();
    }
  });

  function abrir(destino) {
    if (!destino) return;

    const titulo = dialogElement.querySelector("#modal-titulo");
    const meta = dialogElement.querySelector("#modal-meta");
    const descricao = dialogElement.querySelector("#modal-descricao");

    if (titulo) titulo.textContent = destino.nome ?? "";
    if (meta) {
      const regiao = destino.regiao ?? "";
      const categoria = destino.categoria ?? "";
      const altitude = destino.altitudeMetros ?? "";
      meta.textContent = `${regiao} | ${categoria} | ${altitude} m`;
    }
    if (descricao) descricao.textContent = destino.resumo ?? "";

    if (typeof dialogElement.showModal === "function") {
      dialogElement.showModal();
    } else {
      dialogElement.setAttribute("open", "");
    }

    if (btnFechar) {
      btnFechar.focus();
    }
  }

  return { abrir };
}