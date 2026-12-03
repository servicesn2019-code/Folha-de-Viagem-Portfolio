"use strict";

const vista = document.querySelector("#vista");
const caminho = document.querySelector("#caminho");
const busca = document.querySelector("#pesquisa");
const estado = document.querySelector("#estado");
const modalidades = Object.keys(catalogo);
const simplificar = text => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();

function criar(tag, text = "", classes = "") {
  const node = document.createElement(tag);
  node.textContent = text;
  if (classes) node.className = classes;
  return node;
}

function rota(modalidade, freguesia) {
  return "#" + [modalidade, freguesia].filter(Boolean).map(encodeURIComponent).join("/");
}

function link(texto, destino, classes = "") {
  const node = criar("a", texto, classes);
  node.href = destino;
  return node;
}

function titulo(texto, introducao = "") {
  const h = criar("h1", texto);
  h.id = "titulo";
  h.tabIndex = -1;
  vista.append(h);
  if (introducao) vista.append(criar("p", introducao, "intro"));
}

function grelha(items) {
  const grid = criar("div", "", "grid");
  for (const [label, href, detail] of items) {
    const item = link(label, href, "tile");
    const badge = detail === "›" ? criar("span", "", "icone-local icone-avancar") : criar("span", String(detail), "counter");
    if (detail === "›") badge.setAttribute("aria-hidden", "true");
    item.append(badge);
    grid.append(item);
  }
  return grid;
}

function freguesias(esporte) {
  return [...new Set(catalogo[esporte].map(ficha => ficha.freguesia))];
}

function migalhas(modalidade, freguesia, emPesquisa = false) {
  caminho.replaceChildren();
  const partes = [modalidade || emPesquisa ? link("Modalidades", "#") : criar("span", "Modalidades")];
  if (emPesquisa) partes.push(criar("span", "Pesquisa"));
  if (modalidade) partes.push(freguesia ? link(modalidade, rota(modalidade)) : criar("span", modalidade));
  if (freguesia) partes.push(criar("span", freguesia));
  partes.forEach((parte, i) => {
    if (i) {
      const separador = criar("span", "", "icone-local icone-avancar");
      separador.setAttribute("aria-hidden", "true");
      caminho.append(separador);
    }
    if (i === partes.length - 1) parte.setAttribute("aria-current", "page");
    caminho.append(parte);
  });
}

function inicio() {
  titulo("Modalidades", "Escolha uma modalidade para descobrir onde se pratica.");
  vista.append(grelha(modalidades.map(m => [m, rota(m), freguesias(m).length])));
}

function fichaClube(ficha) {
  const card = criar("article", "", "card");
  card.append(criar("h2", ficha.nome));
  const metadados = criar("dl");
  for (const [rotulo, valor] of [
    ["Morada", ficha.morada], ["Horários", ficha.hora], ["Escalões e atividade", ficha.escalões], ["Contacto", ficha.telefone],
  ]) {
    const grupo = criar("div");
    grupo.append(criar("dt", rotulo), criar("dd", valor));
    metadados.append(grupo);
  }
  card.append(metadados);
  return card;
}

function mostrarModalidade(modalidade, freguesia) {
  const locais = freguesias(modalidade);
  if (!freguesia) {
    const contagem = locais.length === 1 ? "1 local no catálogo." : `${locais.length} locais no catálogo.`;
    titulo(modalidade, contagem + " Escolha uma freguesia ou zona para ver as fichas.");
    vista.append(grelha(locais.map(nome => [nome, rota(modalidade, nome), "›"])));
    return;
  }
  titulo(`${modalidade} em ${freguesia}`);
  for (const ficha of catalogo[modalidade].filter(item => item.freguesia === freguesia)) {
    vista.append(fichaClube(ficha));
  }
  const relacionadas = modalidades.filter(nome => nome !== modalidade && freguesias(nome).includes(freguesia));
  if (relacionadas.length) {
    const lista = criar("p", "", "related");
    lista.append(criar("strong", `Também em ${freguesia}:`));
    for (const nome of relacionadas) lista.append(link(nome, rota(nome, freguesia)));
    vista.append(lista);
  }
}

function pesquisar(termo) {
  const palavras = termo.split(/\s+/);
  const inclui = texto => palavras.every(palavra => simplificar(texto).includes(palavra));
  const resultados = modalidades.flatMap(nome => {
    if (inclui(nome)) return [[nome, rota(nome), freguesias(nome).length]];
    return freguesias(nome).flatMap(freguesia => {
      const clubes = catalogo[nome].filter(item => item.freguesia === freguesia);
      return clubes.some(clube => inclui(`${nome} ${freguesia} ${clube.nome}`))
        ? [[`${nome} · ${freguesia}`, rota(nome, freguesia), "›"]] : [];
    });
  });
  const total = resultados.length;
  const resumo = total ? `${total} ${total === 1 ? "resultado" : "resultados"}.` : "Nenhum resultado. Experimente uma modalidade, freguesia ou nome de clube.";
  titulo("Resultados da pesquisa", resumo);
  estado.textContent = resumo;
  if (resultados.length) vista.append(grelha(resultados));
}

function lerRota() {
  try {
    const [m, f] = location.hash.slice(1).split("/").map(decodeURIComponent);
    if (modalidades.includes(m)) return [m, freguesias(m).includes(f) ? f : ""];
  } catch {
    // Regressa ao catálogo se o endereço estiver incompleto ou mal codificado.
  }
  return ["", ""];
}

function desenhar() {
  vista.replaceChildren();
  estado.textContent = "";
  const termo = simplificar(busca.value);
  const [m, f] = lerRota();
  migalhas(termo ? "" : m, termo ? "" : f, Boolean(termo));
  if (termo) pesquisar(termo);
  else if (m) mostrarModalidade(m, f);
  else inicio();
}

busca.addEventListener("input", desenhar);
document.querySelector(".search").addEventListener("submit", event => {
  event.preventDefault();
  vista.querySelector("h1")?.focus();
});
document.addEventListener("click", event => {
  const destino = event.target.closest("a[href^='#']");
  if (!destino || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  busca.value = "";
  if (destino.hash !== location.hash) history.pushState({}, "", destino.getAttribute("href"));
  desenhar();
  vista.querySelector("h1")?.focus();
});
window.addEventListener("popstate", () => {
  busca.value = "";
  desenhar();
});
desenhar();

const anoCopyright = document.querySelector("#ano-copyright");
const anoAtual = String(new Date().getFullYear());
anoCopyright.textContent = anoAtual;
anoCopyright.dateTime = anoAtual;

const acessoRestrito = document.querySelector("#acesso-restrito");
document.querySelector("#abrir-acesso").addEventListener("click", () => acessoRestrito.showModal());

if ("serviceWorker" in navigator && window.isSecureContext) {
  navigator.serviceWorker.register("./sw.js").catch(error => {
    console.warn("Não foi possível preparar o acesso offline.", error);
  });
}
