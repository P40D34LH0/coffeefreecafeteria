const produtos = [
  { id:"rorys", nome:"Sangue do Rorys", tipo:"Café gelado", imagem:"RorysNew.png", imagemAlt:"GoldenRorysNew.png", descricao:"Tão gelado que os funcionários congelam quando preparam. Melhor beber esse treco na calma.", preco:15.00, cor:"#263bb8", corAlt:"#b88a19" },
  { id:"tonys", nome:"Pedaço da pele de Tonys", tipo:"Pão de Queijo", imagem:"Tonys.png", imagemAlt:"BlueTonys.png", descricao:"Sinceramente, ele não se importa muito com a perda de sua pele. Por ele, soa como “perder peso”.", preco:20.00, cor:"#f2df19", corAlt:"#2449d8" },
  { id:"sigma", nome:"Bala do Golden Sigma", tipo:"Empada", imagem:"Gsigma.png", imagemAlt:"Dsigma.png", descricao:"Ele veio pra salvar sua fome. Agradeça a dedicação dele!", preco:6.16, cor:"#c99a24", corAlt:"#59d9ee" },
  { id:"irios", nome:"Bola de fogo do Ultra Irios", tipo:"Esfihas", imagem:"OLD_IRICON.png", imagemAlt:"OLD_DIAMOND_IRICON.png", descricao:"Ouch! You got irios'ed.", preco:2.50, cor:"#b94c16", corAlt:"#20334b" },
  { id:"mark", nome:"Laser do Evil Mark Online", tipo:"Cheesecake", imagem:"OLD_MARK.png", imagemAlt:"OLD_MARK_RAGE.png", descricao:"Ele acabou errando o Guy Stupid e o laser dele chegou direto no estabelecimento.", preco:25.00, cor:"#a83a9d", corAlt:"#4b174d" },
  { id:"wegajr", nome:"Bolo do Wega Jr", tipo:"Bolo de morango", imagem:"Wegajr.png", imagemAlt:"Wegajrmax.png", descricao:"Ele te ofereceu um bolo... Mas por um preço, claro.", preco:15.00, cor:"#e9d8f0", corAlt:"#8b679b" },
  { id:"slimerios", nome:"Slime do Slimerios", tipo:"Panqueca", imagem:"SlimeBasic.png", imagemAlt:"SlimeMaxMode.png", descricao:"Por ele soltar tanto slime só de andar, é o produto mais fácil de se vender!", preco:10.00, cor:"#347d45", corAlt:"#573d83" },
  { id:"colortigi", nome:"Os Colortigi", tipo:"Docinhos", imagem:"OLD_COLORTIGIS.png", imagemAlt:"OLD_MAXTIGIS.png", descricao:"... Tem vários deles. Só é difícil de se pegar um deles.", preco:10.00, cor:"linear-gradient(135deg,#2856cf,#28a86a,#d93a49)", corAlt:"linear-gradient(135deg,#151515,#eee,#e58a24)" },
  { id:"alex", nome:"Asas do Alex", tipo:"Croissant", imagem:"Old_Alex.png", imagemAlt:"MAXLEX.png", descricao:"Ele se sacrificou por você... Então, é bom que coma.", preco:25.00, cor:"#71c9ed", corAlt:"#d6f7ff" }
];

const chaveStorage = "coffeefree-carrinho-v1";
let carrinho = carregarCarrinho();
const vitrine = document.getElementById("vitrine");
const painel = document.getElementById("painel-carrinho");
const fundoPainel = document.getElementById("painel-fundo");
const toast = document.getElementById("toast");

function carregarCarrinho() {
  try {
    const salvo = JSON.parse(localStorage.getItem(chaveStorage) || "[]");
    return Array.isArray(salvo) ? salvo.filter(item => produtos.some(p => p.id === item.id) && Number.isInteger(item.qtd) && item.qtd > 0) : [];
  } catch { return []; }
}
function salvarCarrinho() {
  localStorage.setItem(chaveStorage, JSON.stringify(carrinho));
}
function moeda(valor) {
  return valor.toLocaleString("pt-BR", { style:"currency", currency:"BRL" });
}
function mostrarToast(mensagem) {
  toast.textContent = mensagem;
  toast.classList.add("visivel");
  clearTimeout(mostrarToast.timer);
  mostrarToast.timer = setTimeout(() => toast.classList.remove("visivel"), 2500);
}
function renderizarProdutos() {
  vitrine.innerHTML = produtos.map(p => `
    <article class="produto" id="produto-${p.id}" style="--card-bg:${p.cor};--alt-bg:${p.corAlt}">
      <div class="produto-cabecalho"><h3>${p.nome}</h3></div>
      <img class="produto-imagem" src="imagens/${p.imagem}" alt="${p.tipo}" onerror="this.src='imagens/MovieFreeBrothers.png';this.style.opacity='.45'">
      <div class="produto-descricao"><strong>${p.tipo}</strong><br>${p.descricao}</div>
      <div class="produto-rodape"><span class="preco">${moeda(p.preco)}</span><span class="eyebrow">ITEM #${String(produtos.indexOf(p)+1).padStart(2,"0")}</span></div>
      <div class="acoes-card">
        <button class="pixel-btn" type="button" data-acao="alternar" data-id="${p.id}">TROCAR FORMA</button>
        <button class="pixel-btn adicionar" type="button" data-acao="adicionar" data-id="${p.id}">+ ADICIONAR</button>
      </div>
    </article>`).join("");
}
function adicionar(id) {
  const item = carrinho.find(i => i.id === id);
  if (item) item.qtd = Math.min(99, item.qtd + 1);
  else carrinho.push({ id, qtd:1 });
  salvarCarrinho(); renderizarCarrinho(); mostrarToast("ITEM ADICIONADO AO INVENTÁRIO!");
}
function alterarQuantidade(id, delta) {
  const item = carrinho.find(i => i.id === id);
  if (!item) return;
  item.qtd += delta;
  if (item.qtd <= 0) carrinho = carrinho.filter(i => i.id !== id);
  if (item.qtd > 99) item.qtd = 99;
  salvarCarrinho(); renderizarCarrinho();
}
function total() {
  return carrinho.reduce((soma, item) => soma + produtos.find(p => p.id === item.id).preco * item.qtd, 0);
}
function renderizarCarrinho() {
  const quantidade = carrinho.reduce((soma, item) => soma + item.qtd, 0);
  document.getElementById("contador-carrinho").textContent = quantidade;
  document.getElementById("total-carrinho").textContent = moeda(total());
  const area = document.getElementById("itens-carrinho");
  if (!carrinho.length) {
    area.innerHTML = '<p class="carrinho-vazio">Seu inventário está vazio.<br>Escolha alguma coisa na vitrine!</p>';
    return;
  }
  area.innerHTML = carrinho.map(item => {
    const p = produtos.find(produto => produto.id === item.id);
    return `<div class="item-carrinho">
      <div><strong>${p.nome}</strong><small>${p.tipo} • ${moeda(p.preco)} cada</small>
      <button class="remover" data-acao="remover" data-id="${p.id}" type="button">Remover</button></div>
      <div class="controles-qtd">
        <button data-acao="diminuir" data-id="${p.id}" type="button" aria-label="Diminuir">−</button>
        <b>${item.qtd}</b>
        <button data-acao="aumentar" data-id="${p.id}" type="button" aria-label="Aumentar">+</button>
      </div></div>`;
  }).join("");
}
function abrirCarrinho() {
  fundoPainel.hidden = false;
  painel.classList.add("aberto");
  painel.setAttribute("aria-hidden","false");
}
function fecharCarrinho() {
  painel.classList.remove("aberto");
  painel.setAttribute("aria-hidden","true");
  setTimeout(() => { if (!painel.classList.contains("aberto")) fundoPainel.hidden = true; }, 250);
}

vitrine.addEventListener("click", event => {
  const botao = event.target.closest("button[data-acao]");
  if (!botao) return;
  const p = produtos.find(produto => produto.id === botao.dataset.id);
  if (botao.dataset.acao === "adicionar") adicionar(p.id);
  if (botao.dataset.acao === "alternar") {
    const card = document.getElementById(`produto-${p.id}`);
    const alternativo = card.classList.toggle("alternativo");
    card.querySelector(".produto-imagem").src = `imagens/${alternativo ? p.imagemAlt : p.imagem}`;
    botao.textContent = alternativo ? "FORMA ORIGINAL" : "TROCAR FORMA";
  }
});
document.getElementById("itens-carrinho").addEventListener("click", event => {
  const botao = event.target.closest("button[data-acao]");
  if (!botao) return;
  const { id, acao } = botao.dataset;
  if (acao === "aumentar") alterarQuantidade(id, 1);
  if (acao === "diminuir") alterarQuantidade(id, -1);
  if (acao === "remover") { carrinho = carrinho.filter(i => i.id !== id); salvarCarrinho(); renderizarCarrinho(); }
});
document.getElementById("abrir-carrinho").addEventListener("click", abrirCarrinho);
document.getElementById("fechar-carrinho").addEventListener("click", fecharCarrinho);
fundoPainel.addEventListener("click", fecharCarrinho);
document.getElementById("limpar-carrinho").addEventListener("click", () => {
  carrinho = []; salvarCarrinho(); renderizarCarrinho(); mostrarToast("CARRINHO ESVAZIADO.");
});
document.getElementById("ir-pagamento").addEventListener("click", () => {
  if (!carrinho.length) { mostrarToast("ADICIONE UM PRODUTO ANTES DE CONTINUAR."); return; }
  document.getElementById("total-checkout").textContent = moeda(total());
  document.getElementById("modal-pagamento").hidden = false;
});
document.getElementById("fechar-pagamento").addEventListener("click", () => {
  document.getElementById("modal-pagamento").hidden = true;
});
document.getElementById("form-pedido").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  if (!carrinho.length) { mostrarToast("SEU CARRINHO ESTÁ VAZIO."); return; }
  const nome = document.getElementById("nome-cliente").value.trim();
  const pagamento = document.getElementById("pagamento").value;
  if (nome.length < 2 || !pagamento) { mostrarToast("VERIFIQUE OS DADOS DO PEDIDO."); return; }
  const pedido = {
    nome, pagamento, total:total(),
    itens:carrinho.map(item => ({ ...item })),
    criadoEm:new Date().toISOString()
  };
  try {
    const historico = JSON.parse(localStorage.getItem("coffeefree-pedidos-v1") || "[]");
    historico.push(pedido);
    localStorage.setItem("coffeefree-pedidos-v1", JSON.stringify(historico));
  } catch { /* O pedido ainda pode ser confirmado mesmo se o histórico local falhar. */ }
  carrinho = []; salvarCarrinho(); renderizarCarrinho();
  document.getElementById("modal-pagamento").hidden = true;
  fecharCarrinho();
  form.reset();
  mostrarToast(`COMPRA REGISTRADA, ${nome.toUpperCase()}! PAGAMENTO: ${pagamento.toUpperCase()}.`);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    fecharCarrinho();
    document.getElementById("modal-pagamento").hidden = true;
  }
});

renderizarProdutos();
renderizarCarrinho();
