export function configurarModal(dialogElement) {
  if (!dialogElement) return { abrir: () => {} };

  const btnFechar = dialogElement.querySelector("[data-fechar-modal]");
  let ultimoDisparador = null;

  function fecharModal() {
    if (typeof dialogElement.close === "function" && dialogElement.open) {
      dialogElement.close();
    } else {
      dialogElement.removeAttribute("open");
    }

    if (ultimoDisparador && typeof ultimoDisparador.focus === "function") {
      ultimoDisparador.focus();
      ultimoDisparador = null;
    }
  }

  if (btnFechar) {
    btnFechar.addEventListener("click", fecharModal);
  }

  dialogElement.addEventListener("cancel", (evento) => {
    evento.preventDefault();
    fecharModal();
  });

  dialogElement.addEventListener("click", (evento) => {
    if (evento.target === dialogElement) {
      fecharModal();
    }
  });

  function abrir(destino, disparador = null) {
    if (!destino) return;

    ultimoDisparador = disparador || document.activeElement;

    const titulo = dialogElement.querySelector("#modal-titulo");
    const meta = dialogElement.querySelector("#modal-meta");
    const descricao = dialogElement.querySelector("#modal-descricao");
    const imagemEl = dialogElement.querySelector("#modal-imagem");

    if (titulo) titulo.textContent = destino.nome ?? "";
    if (meta) {
      const regiao = destino.regiao ?? "";
      const categoria = destino.categoria ?? "";
      const altitude = destino.altitudeMetros ?? "";
      meta.textContent = `${regiao} | ${categoria} | ${altitude} m`;
    }
    if (descricao) descricao.textContent = destino.resumo ?? "";

    if (imagemEl) {
      if (destino.imagem) {
        imagemEl.src = destino.imagem;
        imagemEl.alt = destino.alt || destino.nome || "Imagem do destino";
        imagemEl.hidden = false;
      } else {
        imagemEl.removeAttribute("src");
        imagemEl.alt = "";
        imagemEl.hidden = true;
      }
    }

    if (typeof dialogElement.showModal === "function") {
      dialogElement.showModal();
    } else {
      dialogElement.setAttribute("open", "");
    }

    if (btnFechar) {
      btnFechar.focus();
    }
  }

  return { abrir, fechar: fecharModal };
}