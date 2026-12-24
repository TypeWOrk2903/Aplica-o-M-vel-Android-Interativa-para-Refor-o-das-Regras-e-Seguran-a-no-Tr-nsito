// Coloca aqui os links reais da app quando estiver publicada
const LINKS = { android: "", ios: "" };

const perguntas = [
  { p: "O semáforo passou a amarelo e ainda consegues parar em segurança. O que fazes?",
    o: ["Acelero para passar", "Paro antes da linha", "Buzino e avanço"], c: 1,
    e: "O amarelo avisa que o vermelho vem a seguir." },
  { p: "Num cruzamento sem sinalização, regra geral, quem tem prioridade?",
    o: ["Quem vem pela direita", "Quem vem mais depressa", "O carro maior"], c: 0,
    e: "Regra geral, cedes passagem a quem se apresenta pela direita." },
  { p: "Uma linha contínua separa os dois sentidos. Podes pisá-la para ultrapassar?",
    o: ["Sim, se a via estiver livre", "Só à noite", "Não"], c: 2,
    e: "A linha contínua não pode ser pisada nem transposta." },
  { p: "Quando deves usar o cinto de segurança?",
    o: ["Só em viagens longas", "Sempre que a viatura circula", "Só na estrada nacional"], c: 1,
    e: "Mesmo num percurso curto o cinto pode salvar a tua vida." },
  { p: "Um peão está a atravessar na passadeira. O que fazes?",
    o: ["Paro e deixo-o passar", "Contorno-o devagar", "Faço sinais de luzes"], c: 0,
    e: "Na passadeira, o peão que atravessa tem de passar em segurança." }
];

const etapas = [
  ["Sinais de trânsito", "Aprende a reconhecer sinais de perigo, proibição, obrigação e informação."],
  ["Regras de prioridade", "Cruzamentos, rotundas e passadeiras explicados com situações do dia a dia."],
  ["Condução segura", "Cinto, distância de segurança, álcool, telemóvel, chuva e condução nocturna."],
  ["Conhece a tua viatura", "Pneus, óleo, água, travões e luzes: o que verificar antes de sair."],
  ["Preparação para o exame", "Junta tudo e testa-te com simulados antes do grande dia."]
];

const luzes = {
  vermelho: ["Vermelho: pára", "Fica antes da linha de paragem e espera pelo verde."],
  amarelo: ["Amarelo: atenção", "Pára, a não ser que já não o possas fazer em segurança."],
  verde: ["Verde: podes avançar", "Confirma primeiro que o cruzamento está livre."]
};

const $ = id => document.getElementById(id);
let actual = 0, certas = 0;

function progresso(n) {
  const pct = n / perguntas.length * 100;
  $("percorrido").style.width = pct + "%";
  $("progresso").setAttribute("aria-valuenow", pct);
}

function mostrar() {
  const q = perguntas[actual];
  progresso(actual);
  $("contador").textContent = `Pergunta ${actual + 1} de ${perguntas.length}`;
  $("pergunta").textContent = q.p;
  $("resposta").textContent = "";
  $("seguinte").hidden = true;
  $("opcoes").replaceChildren(...q.o.map((texto, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "opcao"; b.textContent = texto;
    b.onclick = () => responder(i);
    return b;
  }));
}

function responder(i) {
  const q = perguntas[actual], botoes = [...$("opcoes").children];
  botoes.forEach(b => b.disabled = true);
  botoes[q.c].classList.add("certa");
  if (i === q.c) certas++; else botoes[i].classList.add("errada");
  $("resposta").textContent = (i === q.c ? "Boa, kamba! " : "Quase! ") + q.e;
  progresso(actual + 1);
  $("seguinte").textContent = actual === perguntas.length - 1 ? "Ver resultado" : "Continuar";
  $("seguinte").hidden = false;
}

function resultado() {
  $("contador").textContent = "Lição concluída";
  $("pergunta").textContent = `Acertaste ${certas} de ${perguntas.length}!`;
  $("opcoes").replaceChildren();
  $("resposta").textContent = certas >= 4 ? "Excelente! Continua o percurso na app." : "Bom começo. Com prática chegas lá.";
  $("seguinte").textContent = "Repetir lição";
}

$("seguinte").onclick = () => {
  if (actual === perguntas.length) { actual = 0; certas = 0; mostrar(); }
  else if (++actual === perguntas.length) resultado();
  else mostrar();
  $("pergunta").focus({ preventScroll: true });
};

function etapa(i) {
  [$("etapaTitulo").textContent, $("etapaTexto").textContent] = etapas[i];
}
document.querySelectorAll(".paragem").forEach(b => b.onclick = () => {
  document.querySelectorAll(".paragem").forEach(x => x.classList.toggle("activa", x === b));
  etapa(b.dataset.i);
});

document.querySelectorAll(".cartao").forEach(c => c.onclick = () =>
  c.setAttribute("aria-pressed", c.getAttribute("aria-pressed") !== "true"));

document.querySelectorAll(".luz").forEach(l => l.onclick = () => {
  document.querySelectorAll(".luz").forEach(x => x.classList.toggle("activa", x === l));
  [$("luzTitulo").textContent, $("luzTexto").textContent] = luzes[l.dataset.cor];
});

document.querySelectorAll("[data-loja]").forEach(b => b.onclick = () => {
  const url = LINKS[b.dataset.loja];
  if (url) window.location.href = url;
  else $("aviso").textContent = "A app estará disponível em breve.";
});

// Fecha o menu no telemóvel depois de escolher
document.querySelectorAll("#menu a").forEach(a => a.addEventListener("click", () =>
  bootstrap.Collapse.getInstance($("menu"))?.hide()));

// Esconde o botão flutuante quando a secção de download está visível
new IntersectionObserver(([e]) => $("flutuante").classList.toggle("oculto", e.isIntersecting))
  .observe($("baixar"));

mostrar();
etapa(0);

// Modo claro / escuro
function aplicarTema(t) {
  document.documentElement.dataset.bsTheme = t;
  $("temaIcone").textContent = t === "dark" ? "light_mode" : "dark_mode";
  $("tema").setAttribute("aria-pressed", t === "dark");
}
$("tema").onclick = () => {
  const t = document.documentElement.dataset.bsTheme === "dark" ? "light" : "dark";
  aplicarTema(t);
  try { localStorage.setItem("tema", t); } catch (e) {}
};
aplicarTema(document.documentElement.dataset.bsTheme);
