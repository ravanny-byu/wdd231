import { pontosInteresse } from "../data/pontos-interesse.mjs";

// Menu responsivo e rodapé
const menuButton = document.querySelector("#menuButton");
const menu = document.querySelector("#menu");

if (menuButton && menu) {
    menuButton.addEventListener("click", () => {
        const aberto = menu.classList.toggle("aberto");
        menuButton.setAttribute("aria-expanded", String(aberto));
    });
}

const anoAtual = document.querySelector("#anoAtual");
if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
}

const ultimaModificacao = document.querySelector("#ultimaModificacao");
if (ultimaModificacao) {
    ultimaModificacao.textContent = document.lastModified;
}

// Mensagem de última visita com localStorage e Date.now()
function exibirMensagemVisita() {
    const containerVisita = document.querySelector("#mensagemVisita");
    if (!containerVisita) return;

    const CHAVE_VISITA = "camaraRioOstrasUltimaVisita";
    const agora = Date.now();
    const ultimaVisita = localStorage.getItem(CHAVE_VISITA);
    const UM_DIA_MS = 1000 * 60 * 60 * 24;

    if (!ultimaVisita) {
        containerVisita.textContent = "Boas-vindas! Entre em contato conosco caso tenha alguma dúvida.";
    } else {
        const diferencaMs = agora - Number(ultimaVisita);
        if (diferencaMs < UM_DIA_MS) {
            containerVisita.textContent = "Já voltou? Que legal!";
        } else {
            const dias = Math.floor(diferencaMs / UM_DIA_MS);
            const palavraDia = dias === 1 ? "dia" : "dias";
            containerVisita.textContent = `Seu último acesso foi há ${dias} ${palavraDia}.`;
        }
    }

    localStorage.setItem(CHAVE_VISITA, String(agora));
}

// Renderização dos 8 cartões e controle do dialog
const gradePontos = document.querySelector("#gradePontos");
const dialogPonto = document.querySelector("#dialogPonto");
const tituloDialogPonto = document.querySelector("#tituloDialogPonto");
const enderecoDialogPonto = document.querySelector("#enderecoDialogPonto");
const descricaoDialogPonto = document.querySelector("#descricaoDialogPonto");
const fecharDialogPonto = document.querySelector("#fecharDialogPonto");

function renderizarPontos() {
    if (!gradePontos) return;
    gradePontos.innerHTML = "";

    pontosInteresse.forEach((ponto) => {
        const card = document.createElement("article");
        card.className = "cartao-ponto";

        const titulo = document.createElement("h2");
        titulo.textContent = ponto.nome;

        const figura = document.createElement("figure");
        const img = document.createElement("img");
        img.src = ponto.imagem;
        img.alt = ponto.alt;
        img.width = 300;
        img.height = 200;
        img.loading = "lazy";
        figura.appendChild(img);

        const endereco = document.createElement("address");
        endereco.textContent = ponto.endereco;

        const descricao = document.createElement("p");
        descricao.textContent = ponto.descricao;

        const botao = document.createElement("button");
        botao.type = "button";
        botao.textContent = "Saiba mais";
        botao.addEventListener("click", () => {
            if (dialogPonto && tituloDialogPonto && enderecoDialogPonto && descricaoDialogPonto) {
                tituloDialogPonto.textContent = ponto.nome;
                enderecoDialogPonto.textContent = ponto.endereco;
                descricaoDialogPonto.textContent = ponto.detalhes;
                dialogPonto.showModal();
            }
        });

        card.append(titulo, figura, endereco, descricao, botao);
        gradePontos.appendChild(card);
    });
}

if (fecharDialogPonto && dialogPonto) {
    fecharDialogPonto.addEventListener("click", () => {
        dialogPonto.close();
    });

    dialogPonto.addEventListener("click", (evento) => {
        if (evento.target === dialogPonto) {
            dialogPonto.close();
        }
    });
}

exibirMensagemVisita();
renderizarPontos();