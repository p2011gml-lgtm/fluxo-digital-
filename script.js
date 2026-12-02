/* FLUXO DIGITAL — catálogo e configurador
   Para adicionar modelos, inclua novos objetos no array MODELS abaixo.
*/
const MODELS = [
  {name:"Sorveteria & Açaí",category:"Alimentação",tag:"CARDÁPIO DIGITAL",desc:"Destaque sabores, tamanhos, adicionais e informações da sua loja.",color:"#8b5cf6",kind:"food"},
  {name:"Lanchonete",category:"Alimentação",tag:"PEDIDOS & CARDÁPIO",desc:"Apresente combos, lanches, bebidas e canais de contato.",color:"#f28b35",kind:"food"},
  {name:"Restaurante",category:"Alimentação",tag:"MENU PROFISSIONAL",desc:"Um espaço elegante para pratos, menus e a história do restaurante.",color:"#a23d32",kind:"food"},
  {name:"Barbearia",category:"Beleza",tag:"SERVIÇOS & AGENDA",desc:"Mostre serviços, equipe, galeria e formas de agendamento.",color:"#1679bd",kind:"beauty"},
  {name:"Salão de beleza",category:"Beleza",tag:"BELEZA & ESTILO",desc:"Apresente procedimentos, resultados, profissionais e contatos.",color:"#c66c9b",kind:"beauty"},
  {name:"Loja de roupas",category:"Comércio",tag:"VITRINE DIGITAL",desc:"Catálogo visual para coleções, peças, tamanhos e novidades.",color:"#087dff",kind:"shop"},
  {name:"Loja de calçados",category:"Comércio",tag:"CATÁLOGO DE PRODUTOS",desc:"Organize modelos, numerações, cores e lançamentos.",color:"#365f9f",kind:"shop"},
  {name:"Assistência técnica",category:"Serviços",tag:"SERVIÇOS & ORÇAMENTO",desc:"Explique seus serviços, especialidades e como solicitar atendimento.",color:"#168b8b",kind:"service"},
  {name:"Clínica / Consultório",category:"Serviços",tag:"APRESENTAÇÃO PROFISSIONAL",desc:"Informações, especialidades, localização e canais de contato.",color:"#2b9a8b",kind:"service"},
  {name:"Imobiliária",category:"Serviços",tag:"IMÓVEIS EM DESTAQUE",desc:"Vitrine para imóveis, fotos, características e atendimento.",color:"#98733b",kind:"service"},
  {name:"Academia",category:"Serviços",tag:"FITNESS & PLANOS",desc:"Apresente estrutura, modalidades, planos e equipe.",color:"#b04d31",kind:"service"},
  {name:"Portfólio profissional",category:"Serviços",tag:"MARCA PESSOAL",desc:"Um site para apresentar trabalhos, experiência e formas de contato.",color:"#5d6b85",kind:"service"}
];

const grid = document.querySelector("#models-grid");
const search = document.querySelector("#model-search");
const filters = document.querySelector("#category-filters");
let activeCategory = "Todos";
let selectedModel = "";
let currentStep = 1;

function previewMarkup(model){
  return `<div class="preview-browser"><div class="browser-bar"><i></i><i></i><i></i></div><div class="mock-content"><div class="mock-nav"></div><div class="mock-hero" style="--mock:${model.color}"><span class="mock-title"></span><span class="mock-sub"></span></div><div class="mock-lines"><i></i><i></i><i></i></div><div class="mock-tiles"><i></i><i></i><i></i></div></div></div>`;
}
function renderModels(){
  const term = search.value.trim().toLocaleLowerCase("pt-BR");
  const visible = MODELS.filter(m => (activeCategory==="Todos" || m.category===activeCategory) && (m.name+" "+m.category+" "+m.desc).toLocaleLowerCase("pt-BR").includes(term));
  grid.innerHTML = visible.length ? visible.map((m) => `
    <article class="model-card">
      <div class="model-preview">${previewMarkup(m)}</div>
      <div class="model-info"><div class="model-meta"><span>${m.tag}</span><span>${m.category.toUpperCase()}</span></div>
      <h3>${m.name}</h3><p>${m.desc}</p>
      <a href="#orcamento" class="model-select" data-model="${m.name}">Escolher este estilo <span>↗</span></a></div>
    </article>`).join("") : `<p class="empty-results">Nenhum modelo encontrado. Tente outro termo ou escolha “Todos”.</p>`;
}
renderModels();
search.addEventListener("input",renderModels);
filters.addEventListener("click",e=>{
  const button=e.target.closest("[data-category]");
  if(!button)return;
  activeCategory=button.dataset.category;
  filters.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===button));
  renderModels();
});
grid.addEventListener("click",e=>{
  const link=e.target.closest("[data-model]");
  if(!link)return;
  selectedModel=link.dataset.model;
  const chosen = MODELS.find(model => model.name === selectedModel);
  const typeByCategory = {
    "Alimentação":"Restaurante / Lanchonete",
    "Beleza":"Barbearia / Beleza",
    "Comércio":"Loja / Comércio",
    "Serviços":"Serviços profissionais"
  };
  const matchingType = typeByCategory[chosen?.category];
  if(matchingType){
    const typeInput = document.querySelector(`input[name="siteType"][value="${matchingType}"]`);
    if(typeInput) typeInput.checked = true;
  }
  document.querySelector("#notes").value = `Modelo de referência escolhido: ${selectedModel}. `;
  showLoader();
});
document.querySelectorAll('input[name="siteType"]').forEach(input=>input.addEventListener("change",()=>{selectedModel="";}));

// Loader de seleção: duração total de 3 segundos.
function showLoader(){
  const loader=document.querySelector("#loader");
  const bar=document.querySelector("#loader-progress");
  const percent=document.querySelector("#loader-percent");
  const label=document.querySelector("#loader-label");
  loader.classList.remove("hidden");
  loader.setAttribute("aria-hidden","false");
  bar.style.transition="none";bar.style.width="0%";percent.textContent="0%";
  label.textContent="PREPARANDO SUA EXPERIÊNCIA";
  const start=performance.now(),duration=3000;
  function tick(now){
    const progress=Math.min(100,Math.round(((now-start)/duration)*100));
    bar.style.width=progress+"%";percent.textContent=progress+"%";
    if(progress>=100){
      label.textContent="MODELO SELECIONADO";
      setTimeout(()=>{loader.classList.add("hidden");loader.setAttribute("aria-hidden","true");document.querySelector("#orcamento").scrollIntoView({behavior:"smooth"});},180);
      return;
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

// Menu mobile
const menuToggle=document.querySelector("#menu-toggle"),nav=document.querySelector("#main-nav");
menuToggle.addEventListener("click",()=>{
  const open=nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(open));
});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));

// Configurador
const steps=[...document.querySelectorAll(".form-step")];
function goToStep(step){
  currentStep=Math.max(1,Math.min(4,step));
  steps.forEach(s=>s.classList.toggle("active",Number(s.dataset.step)===currentStep));
  document.querySelector("#step-indicator").textContent=`ETAPA 0${currentStep} / 04`;
  document.querySelector("#form-error").textContent="";
  if(currentStep===4)updateEstimate();
}
document.querySelectorAll(".next-step").forEach(b=>b.addEventListener("click",()=>goToStep(currentStep+1)));
document.querySelectorAll(".prev-step").forEach(b=>b.addEventListener("click",()=>goToStep(currentStep-1)));
document.querySelectorAll('input[name="catalog"]').forEach(i=>i.addEventListener("change",()=>{
  document.querySelector("#quantity-field").style.display=document.querySelector('input[name="catalog"]:checked').value==="Sim"?"block":"none";
}));
function selected(name){return document.querySelector(`input[name="${name}"]:checked`)?.value||"";}
function getProject(){
  return {
    type:selected("siteType"),
    catalog:selected("catalog"),
    quantity:selected("catalog")==="Sim"?document.querySelector("#quantity").value:"Sem catálogo",
    features:[...document.querySelectorAll('input[name="features"]:checked')].map(x=>x.value),
    palette:selected("palette"),
    notes:document.querySelector("#notes").value.trim(),
    model:selectedModel
  };
}
function calculateEstimate(project){
  let score=0;
  if(project.catalog==="Sim"){
    const q=project.quantity;
    score += q==="0 a 10"?1:q==="10 a 30"?2:q==="30 a 60"?3:q==="60 a 100"?4:5;
  }
  score += project.features.length;
  if(project.features.includes("Várias páginas"))score+=2;
  if(project.features.includes("Carrinho / sacola"))score+=2;
  if(["Loja / Comércio","Restaurante / Lanchonete","Sorveteria / Açaí"].includes(project.type))score+=1;
  if(score<=3)return {size:"Pequeno",range:[400,500]};
  if(score<=7)return {size:"Médio",range:[500,800]};
  return {size:"Grande",range:[800,1200]};
}
const brl=value=>value.toLocaleString("pt-BR",{style:"currency",currency:"BRL",maximumFractionDigits:0});
function updateEstimate(){
  const p=getProject(),estimate=calculateEstimate(p);
  document.querySelector("#estimate-size").textContent=estimate.size;
  document.querySelector("#estimate-price").textContent=`${brl(estimate.range[0])} – ${brl(estimate.range[1])}`;
  document.querySelector("#estimate-deposit").textContent=`${brl(estimate.range[0]*.3)} – ${brl(estimate.range[1]*.3)}`;
  const items=[
    ["Tipo de site",p.type],["Catálogo",p.catalog],["Quantidade",p.quantity],
    ["Paleta",p.palette],["Recursos",p.features.length?p.features.join(", "):"Não especificados"],
    ["Modelo de referência",p.model||"A definir"]
  ];
  document.querySelector("#summary-list").innerHTML=items.map(([k,v])=>`<div class="summary-item"><small>${k}</small><b>${escapeHTML(v)}</b></div>`).join("");
}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
document.querySelector("#builder-form").addEventListener("submit",e=>{
  e.preventDefault();
  const name=document.querySelector("#customer-name").value.trim();
  if(!name){document.querySelector("#form-error").textContent="Informe seu nome para enviar o pedido.";document.querySelector("#customer-name").focus();return;}
  const business=document.querySelector("#business-name").value.trim();
  const p=getProject(),estimate=calculateEstimate(p);
  const min=brl(estimate.range[0]),max=brl(estimate.range[1]);
  const depositMin=brl(estimate.range[0]*.3),depositMax=brl(estimate.range[1]*.3);
  const message=[
    "Olá! Quero solicitar um projeto com a Fluxo Digital.",
    "",
    `Nome: ${name}`,
    `Empresa: ${business||"Não informado"}`,
    `Tipo de site: ${p.type}`,
    `Modelo de referência: ${p.model||"A definir"}`,
    `Catálogo: ${p.catalog}`,
    `Quantidade de itens: ${p.quantity}`,
    `Recursos: ${p.features.length?p.features.join(", "):"Não especificados"}`,
    `Paleta desejada: ${p.palette}`,
    `Observações: ${p.notes||"Nenhuma"}`,
    "",
    `Porte estimado: ${estimate.size}`,
    `Faixa estimada: ${min} a ${max}`,
    `Entrada de 30% estimada: ${depositMin} a ${depositMax}`,
    "",
    "Entendo que os valores são estimativas iniciais e desejo alinhar o orçamento final."
  ].join("\n");
  window.open(`https://wa.me/5574999373023?text=${encodeURIComponent(message)}`,"_blank","noopener");
});
document.querySelector("#year").textContent=new Date().getFullYear();
