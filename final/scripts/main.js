import { carregarDestinos } from "./api.js";
import {
  salvarRegiaoSelecionada,
  obterRegiaoSelecionada,
  obterFavoritos,
  alternarFavorito
} from "./storage.js";
import { filtrarDestinos, renderizarCards } from "./render.js";
import { configurarModal } from "./modal.js";

const containerLista = document.querySelector("#lista-destinos");
const selectRegiao = document.querySelector("#filtro-regiao");
const dialogDetalhes = document.querySelector("#modal-destino");
const btnMenu = document.querySelector("#menu-toggle");
const navMenu = document.querySelector("#nav-principal");
const spanAnoAtual = document.querySelector("#ano-atual");

const modal = configurarModal(dialogDetalhes);
let todosDestinos = [];

if (spanAnoAtual) {
  spanAnoAtual.textContent = String(new Date().getFullYear());
}

function atualizarTela() {
  const regiaoAtual = selectRegiao ? selectRegiao.value : obterRegiaoSelecionada();
  const favoritos = obterFavoritos();
  const filtrados = filtrarDestinos(todosDestinos, regiaoAtual);
  renderizarCards(containerLista, filtrados, favoritos);
}

if (btnMenu && navMenu) {
  btnMenu.addEventListener("click", () => {
    const expandido = btnMenu.getAttribute("aria-expanded") === "true";
    btnMenu.setAttribute("aria-expanded", String(!expandido));
    navMenu.classList.toggle("aberto", !expandido);
  });
}

if (selectRegiao) {
  selectRegiao.value = obterRegiaoSelecionada();
  selectRegiao.addEventListener("change", () => {
    salvarRegiaoSelecionada(selectRegiao.value);
    atualizarTela();
  });
}

if (containerLista) {
  containerLista.addEventListener("click", (evento) => {
    const btnDetalhes = evento.target.closest(".btn-detalhes");
    if (btnDetalhes) {
      const selecionado = todosDestinos.find((item) => item.id === btnDetalhes.dataset.id);
      if (selecionado) modal.abrir(selecionado);
      return;
    }

    const btnFavorito = evento.target.closest(".btn-favorito");
    if (btnFavorito) {
      alternarFavorito(btnFavorito.dataset.id);
      atualizarTela();
    }
  });
}

async function iniciar() {
  if (!containerLista) return;

  try {
    todosDestinos = await carregarDestinos("./dados/destinos.json");
    atualizarTela();
  } catch {
    containerLista.innerHTML =
      "<p>Não foi possível carregar os destinos no momento. Tente novamente mais tarde.</p>";
  }
}

iniciar();