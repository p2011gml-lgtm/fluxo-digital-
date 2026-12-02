/* ===== CONFIGURAÇÃO (é só mudar aqui) ===== */
const CONFIG = {
  whatsapp: "5574999373023",          // 55 + DDD + número
  entrada: 0.30,                      // 30% de entrada
  faixas: [                           // "ate" = pontuação máxima da faixa
    { nome: "Pequeno", min: 400, max: 500, ate: 2 },
    { nome: "Médio", min: 500, max: 800, ate: 5 },
    { nome: "Grande", min: 800, max: 1200, ate: 99 }
  ],
  quantidades: [["0 a 10 produtos", 1], ["10 a 30 produtos", 2], ["30 a 60 produtos", 3], ["Mais de 60 produtos", 4]],
  extras: ["Botão de WhatsApp", "Mapa e localização", "Formulário de contato", "Galeria de fotos", "Agendamento", "Domínio próprio", "Pagamento online (link)", "Animações extras"],
  cores: [["Azul", "#1f7aff"], ["Preto", "#111111"], ["Vermelho", "#e02424"], ["Verde", "#16a34a"], ["Roxo", "#7c3aed"], ["Laranja", "#f97316"], ["Rosa", "#ec4899"], ["Dourado", "#d4a017"], ["Branco", "#f5f5f5"]]
};
// Modelos: [nome, emoji, cor]. Adicione quantos quiser.
const MODELOS = [
  ["Sorveteria", "🍦", "#ec6fa6"], ["Barbearia", "💈", "#2b6cb0"], ["Lanchonete", "🍔", "#e8590c"], ["Loja de roupa", "👗", "#c2255c"],
  ["Clínica", "🩺", "#0ca678"], ["Salão de beleza", "💇", "#9c36b5"], ["Restaurante", "🍽️", "#d9480f"], ["Pizzaria", "🍕", "#e03131"],
  ["Padaria", "🥖", "#c08a3e"], ["Açaíteria", "🍇", "#7048e8"], ["Distribuidora de bebidas", "🍺", "#f59f00"], ["Academia", "🏋️", "#e8590c"],
  ["Pet shop", "🐶", "#1098ad"], ["Oficina mecânica", "🔧", "#495057"], ["Advocacia", "⚖️", "#364fc7"], ["Dentista", "🦷", "#15aabf"],
  ["Estética", "✨", "#d6336c"], ["Loja de celular", "📱", "#1971c2"], ["Floricultura", "🌷", "#e64980"], ["Papelaria", "✏️", "#f76707"],
  ["Imobiliária", "🏠", "#2f9e44"], ["Escola e cursos", "🎓", "#3b5bdb"], ["Personal trainer", "💪", "#f03e3e"], ["Fotógrafo", "📷", "#5f3dc4"],
  ["Loja de móveis", "🛋️", "#a86b32"], ["Joalheria", "💍", "#c9a227"], ["Cafeteria", "☕", "#8d5a2b"], ["Hamburgueria", "🍟", "#f08c00"],
  ["Supermercado", "🛒", "#2b8a3e"], ["Portfólio pessoal", "🧑‍💻", "#4263eb"]
];

const $ = id => document.getElementById(id);
const brl = n => "R$ " + n.toLocaleString("pt-BR");
const estado = { tipo: null, nome: "", catalogo: true, qtd: 0, extras: new Set(), cor: CONFIG.cores[0] };

/* ===== Carregamento de 3 segundos (0 a 100%) ===== */
(function () {
  const t0 = performance.now(), DUR = 3000;
  (function tick(now) {
    const p = Math.min((now - t0) / DUR, 1);
    $("fill").style.width = p * 100 + "%";
    $("pct").textContent = Math.round(p * 100) + "%";
    if (p < 1) requestAnimationFrame(tick);
    else setTimeout(() => $("loader").classList.add("hide"), 250);
  })(t0);
})();

/* ===== Prévia ilustrada de cada modelo ===== */
function previa(c, e) {
  return `<svg viewBox="0 0 160 100" role="img" aria-label="Prévia do site"><rect width="160" height="100" rx="8" fill="#0d1428"/><rect width="160" height="14" fill="#16213f"/><circle cx="8" cy="7" r="2.5" fill="#ff5f57"/><circle cx="16" cy="7" r="2.5" fill="#febc2e"/><circle cx="24" cy="7" r="2.5" fill="#28c840"/><rect x="8" y="20" width="144" height="36" rx="5" fill="${c}"/><text x="80" y="46" font-size="22" text-anchor="middle">${e}</text><rect x="8" y="62" width="44" height="28" rx="4" fill="#1b2748"/><rect x="58" y="62" width="44" height="28" rx="4" fill="#1b2748"/><rect x="108" y="62" width="44" height="28" rx="4" fill="#1b2748"/><rect x="13" y="80" width="22" height="5" rx="2" fill="${c}"/><rect x="63" y="80" width="22" height="5" rx="2" fill="${c}"/><rect x="113" y="80" width="22" height="5" rx="2" fill="${c}"/></svg>`;
}
const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

function renderGrid() {
  const q = norm($("q").value.trim());
  const lista = MODELOS.filter(m => norm(m[0]).includes(q));
  let html = lista.map(m => `<button class="card" type="button" data-n="${m[0]}" aria-pressed="${estado.tipo === m[0]}"><b>${m[1]} ${m[0]}</b>${previa(m[2], m[1])}</button>`).join("");
  if (q) {
    const txt = $("q").value.trim().replace(/[<>"&]/g, "");
    html += `<button class="card" type="button" data-n="${txt}" data-custom="1" aria-pressed="${estado.tipo === txt}"><b>✨ ${txt}</b>${previa("#1f7aff", "✨")}<small>Modelo sob medida</small></button>`;
  }
  $("grid").innerHTML = html || '<p class="vazio">Digite o tipo de negócio.</p>';
}
$("q").addEventListener("input", renderGrid);
$("grid").addEventListener("click", e => {
  const c = e.target.closest(".card"); if (!c) return;
  estado.tipo = c.dataset.n;
  $("escolhido").textContent = "Modelo escolhido: " + estado.tipo;
  $("form").hidden = false;
  renderGrid(); calcular();
  $("config").scrollIntoView({ behavior: "smooth" });
});

/* ===== Opções do pedido ===== */
function chips(el, itens, ativo, onclick) {
  el.innerHTML = itens.map((t, i) => `<button type="button" class="chip" data-i="${i}" aria-pressed="${ativo(i)}">${t}</button>`).join("");
  el.onclick = e => { const b = e.target.closest(".chip"); if (b) { onclick(+b.dataset.i); montar(); calcular(); } };
}
function montar() {
  chips($("cat"), ["Sim, com catálogo", "Não, só informações"], i => (i === 0) === estado.catalogo, i => estado.catalogo = i === 0);
  $("qtdBox").hidden = !estado.catalogo;
  chips($("qtd"), CONFIG.quantidades.map(q => q[0]), i => estado.qtd === i, i => estado.qtd = i);
  chips($("ext"), CONFIG.extras, i => estado.extras.has(i), i => estado.extras.has(i) ? estado.extras.delete(i) : estado.extras.add(i));
  $("pal").innerHTML = CONFIG.cores.map((c, i) => `<button type="button" class="sw" data-i="${i}" title="${c[0]}" aria-label="${c[0]}" aria-pressed="${estado.cor === c}" style="background:${c[1]}"></button>`).join("") + `<input type="color" id="custom" value="${estado.cor[0] === "Personalizada" ? estado.cor[1] : "#1f7aff"}" aria-label="Outra cor">`;
  $("pal").onclick = e => { const b = e.target.closest(".sw"); if (b) { estado.cor = CONFIG.cores[+b.dataset.i]; montar(); } };
  $("custom").oninput = e => { estado.cor = ["Personalizada", e.target.value]; document.querySelectorAll(".sw").forEach(s => s.setAttribute("aria-pressed", "false")); };
}

/* ===== Calculadora ===== */
function calcular() {
  const pontos = (estado.catalogo ? CONFIG.quantidades[estado.qtd][1] : 0) + estado.extras.size;
  const f = CONFIG.faixas.find(x => pontos <= x.ate);
  const ini = CONFIG.faixas.indexOf(f) === 0 ? 0 : CONFIG.faixas[CONFIG.faixas.indexOf(f) - 1].ate + 1;
  const topo = f.ate === 99 ? 10 : f.ate;
  const t = Math.min(Math.max((pontos - ini) / Math.max(topo - ini, 1), 0), 1);
  const preco = Math.round((f.min + t * (f.max - f.min)) / 10) * 10;
  estado.res = { f, preco, entrada: Math.round(preco * CONFIG.entrada) };
  $("calc").innerHTML = `<p>Tamanho do site: <b>${f.nome}</b></p><p>Faixa: ${brl(f.min)} a ${brl(f.max)}</p><p class="tot">${brl(preco)}</p><p>Entrada de 30% para começar: <b>${brl(estado.res.entrada)}</b></p><p><small>Valor estimado. O orçamento final é confirmado no WhatsApp.</small></p>`;
}

/* ===== Pedido no WhatsApp ===== */
$("pedir").onclick = () => {
  if (!estado.tipo) { $("modelos").scrollIntoView(); return; }
  const r = estado.res, nome = $("nome").value.trim(), obs = $("obs").value.trim();
  const ex = [...estado.extras].map(i => CONFIG.extras[i]).join(", ") || "Nenhum";
  const msg = [
    "*NOVO PEDIDO DE SITE - FLUXO DIGITAL*", "",
    "*Tipo de site:* " + estado.tipo,
    "*Nome do negócio:* " + (nome || "Não informado"),
    "*Catálogo:* " + (estado.catalogo ? "Sim, " + CONFIG.quantidades[estado.qtd][0] : "Não"),
    "*Extras:* " + ex,
    "*Cor preferida:* " + estado.cor[0] + " (" + estado.cor[1] + ")",
    "*Observações:* " + (obs || "Nenhuma"), "",
    "*Tamanho estimado:* " + r.f.nome + " (" + brl(r.f.min) + " a " + brl(r.f.max) + ")",
    "*Valor estimado:* " + brl(r.preco),
    "*Entrada (30%):* " + brl(r.entrada)
  ].join("\n");
  window.open("https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(msg), "_blank");
};

/* ===== Animação ao rolar ===== */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

renderGrid(); montar(); calcular();
