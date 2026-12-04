/* =========================================================
   FLUXO DIGITAL — interações e conteúdo editável
   Para adicionar cursos, inclua novos objetos no array courses.
   ========================================================= */
const WHATSAPP_NUMBER = "5574999373023";

// Catálogo editável: adicione, remova ou altere cursos neste array.
const courses = [
  {title:"Criação de Sites Profissionais",category:"Tecnologia",price:"R$ 49,90",emoji:"💻",color:"#0754a9"},
  {title:"Como Emagrecer com Saúde",category:"Bem-estar",price:"R$ 39,90",emoji:"🌿",color:"#176c55"},
  {title:"Relacionamentos: Diálogo e Respeito",category:"Desenvolvimento pessoal",price:"R$ 44,90",emoji:"🤝",color:"#754078"},
  {title:"Marketing Digital do Zero",category:"Negócios",price:"R$ 59,90",emoji:"📈",color:"#075a91"},
  {title:"Inteligência Artificial na Prática",category:"Tecnologia",price:"R$ 69,90",emoji:"🤖",color:"#2448a5"},
  {title:"Organização Financeira Pessoal",category:"Negócios",price:"R$ 39,90",emoji:"💰",color:"#78621c"},
  {title:"Edição de Vídeos para Redes Sociais",category:"Tecnologia",price:"R$ 54,90",emoji:"🎬",color:"#813e27"},
  {title:"Autoconhecimento e Confiança",category:"Desenvolvimento pessoal",price:"R$ 34,90",emoji:"🧠",color:"#344f9b"},
  {title:"Alimentação Equilibrada",category:"Bem-estar",price:"R$ 39,90",emoji:"🥑",color:"#426b31"},
  {title:"Como Começar um Negócio",category:"Negócios",price:"R$ 64,90",emoji:"🚀",color:"#145b8b"},
  {title:"Design Gráfico para Iniciantes",category:"Tecnologia",price:"R$ 49,90",emoji:"🎨",color:"#67408f"},
  {title:"Produtividade e Gestão do Tempo",category:"Desenvolvimento pessoal",price:"R$ 29,90",emoji:"⏱️",color:"#285d7a"},
  {title:"Comunicação e Oratória",category:"Desenvolvimento pessoal",price:"R$ 39,90",emoji:"🎙️",color:"#8a4c2e"},
  {title:"Finanças para Empreendedores",category:"Negócios",price:"R$ 59,90",emoji:"📊",color:"#34664b"},
  {title:"Programação para Iniciantes",category:"Tecnologia",price:"R$ 59,90",emoji:"⌨️",color:"#174b88"}
];

const courseGrid = document.getElementById("courseGrid");
let activeFilter = "Todos";

function renderCourses(){
  const term = (document.getElementById("courseSearch")?.value || "").trim().toLocaleLowerCase("pt-BR");
  const filtered = courses.filter(course => {
    const matchesFilter = activeFilter === "Todos" || course.category === activeFilter;
    const matchesSearch = `${course.title} ${course.category}`.toLocaleLowerCase("pt-BR").includes(term);
    return matchesFilter && matchesSearch;
  });
  courseGrid.innerHTML = filtered.length ? filtered.map(course => `
    <article class="course-card">
      <div class="course-visual" style="--course-color:${course.color}">
        <span class="course-emoji" aria-hidden="true">${course.emoji}</span>
      </div>
      <div class="course-content">
        <span class="course-category">${course.category}</span>
        <h3>${course.title}</h3>
        <div class="course-meta"><span class="course-price">${course.price}</span><button class="soon-button" type="button" disabled>Em breve</button></div>
      </div>
    </article>`).join("") : `<p class="empty-courses">Nenhum curso encontrado. Tente outro termo.</p>`;
}
renderCourses();

document.getElementById("courseSearch").addEventListener("input", renderCourses);
document.getElementById("courseFilters").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("selected", chip === button));
  renderCourses();
});

// Menu mobile
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const opened = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(opened));
  menuToggle.textContent = opened ? "×" : "☰";
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.textContent = "☰";
  menuToggle.setAttribute("aria-expanded", "false");
}));

// Calculadora demonstrativa de orçamento
const projectType = document.getElementById("projectType");
const siteOptions = document.getElementById("siteOptions");
const catalog = document.getElementById("catalog");
const catalogCountWrap = document.getElementById("catalogCountWrap");
const estimatePrice = document.getElementById("estimatePrice");
const estimateNote = document.getElementById("estimateNote");

function money(value){
  return value.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
}
function calculateEstimate(){
  let min = 499.90, max = 699.90, note = "Estimativa ilustrativa para um site. O orçamento final depende dos detalhes.";
  const type = projectType.value;
  siteOptions.classList.toggle("hidden", type !== "site");
  if(type === "site"){
    const pages = Number(document.getElementById("pages").value);
    const hasCatalog = catalog.value === "1";
    const catalogSize = hasCatalog ? Number(document.getElementById("catalogCount").value) : 0;
    min += Math.max(0,pages-1)*65 + (hasCatalog ? 100 + catalogSize*2 : 0);
    max += Math.max(0,pages-1)*90 + (hasCatalog ? 170 + catalogSize*3 : 0);
    if(pages >= 5 || catalogSize >= 60){min += 180;max += 260;}
    note = "Simulação de site com base nas opções selecionadas. Valor final sob avaliação.";
  } else if(type === "design"){
    min = 149.90; max = 349.90;
    note = "Preço demonstrativo para design/edição. Volume e complexidade alteram o orçamento.";
  } else {
    min = 99.90; max = 499.90;
    note = "Estimativa inicial para projeto personalizado. Vamos entender sua ideia pelo WhatsApp.";
  }
  estimatePrice.textContent = `${money(min)} – ${money(max)}`;
  estimateNote.textContent = note;
  catalogCountWrap.classList.toggle("hidden", !(type === "site" && catalog.value === "1"));
}
[projectType,catalog,document.getElementById("catalogCount"),document.getElementById("pages")].forEach(el => el.addEventListener("change",calculateEstimate));
calculateEstimate();

document.getElementById("quoteForm").addEventListener("submit", event => {
  event.preventDefault();
  const typeLabels = {site:"Criação de site",design:"Design e edição de vídeo",custom:"Projeto personalizado"};
  const type = projectType.value;
  const parts = [
    "Olá! Vim pelo site da Fluxo Digital e gostaria de solicitar um orçamento.",
    `Serviço: ${typeLabels[type]}`,
    type === "site" ? `Tipo de site: ${document.getElementById("siteKind").value}` : "",
    type === "site" ? `Páginas: ${document.getElementById("pages").selectedOptions[0].text}` : "",
    type === "site" ? `Catálogo: ${catalog.value === "1" ? "Sim — " + document.getElementById("catalogCount").selectedOptions[0].text : "Não"}` : "",
    `Estimativa demonstrativa: ${estimatePrice.textContent}`,
    `Detalhes: ${document.getElementById("details").value.trim() || "Ainda quero conversar sobre a ideia."}`,
    "Se possível, gostaria de receber mais informações."
  ].filter(Boolean);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(parts.join("\n"))}`,"_blank","noopener");
});

// Entrada inicial com progresso de 0 a 100 em 3 segundos.
window.addEventListener("load", () => {
  const loader = document.getElementById("pageLoader");
  const progress = document.getElementById("loaderProgress");
  const percent = document.getElementById("loaderPercent");
  const start = performance.now();
  const duration = 3000;
  function tick(now){
    const value = Math.min(100,Math.round(((now-start)/duration)*100));
    progress.style.width = `${value}%`;
    percent.textContent = `${value}%`;
    if(value < 100) requestAnimationFrame(tick);
    else setTimeout(() => loader.classList.add("hide"),180);
  }
  requestAnimationFrame(tick);
});

document.getElementById("year").textContent = new Date().getFullYear();

// Animações de entrada ao rolar a página.
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(element => observer.observe(element));

// Faz os botões de serviço configurarem o simulador
document.querySelectorAll("[data-service]").forEach(botao => {
  botao.addEventListener("click", () => {
    const servico = botao.dataset.service.toLowerCase();

    projectType.value =
      servico.includes("design") || servico.includes("vídeo")
        ? "design"
        : "site";

    calculateEstimate();

    document.getElementById("orcamento")
      .scrollIntoView({ behavior: "smooth" });
  });
});
