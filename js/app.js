/* ItaEPI – funcionamento do site (vitrine + orçamento pelo WhatsApp) */
(function () {
  "use strict";

  const app = document.getElementById("app");
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const prodPorId = Object.fromEntries(PRODUTOS.map((p) => [p.id, p]));
  const catPorId = Object.fromEntries(CATEGORIAS.map((c) => [c.id, c]));
  const linkWhats = (texto) => "https://wa.me/" + LOJA.whatsapp + (texto ? "?text=" + encodeURIComponent(texto) : "");

  /* ---------- Armazenamento (fica salvo no navegador do cliente) ---------- */
  const ler = (k, padrao) => { try { return JSON.parse(localStorage.getItem(k)) ?? padrao; } catch (e) { return padrao; } };
  const gravar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  // Tira do carrinho produtos que saíram do catálogo (senão o contador fica errado)
  let carrinho = ler("itaepi_carrinho", []).filter((i) => i && prodPorId[i.id] && i.qtd > 0);
  gravar("itaepi_carrinho", carrinho);
  let dados = ler("itaepi_dados", { receber: "Entrega" });

  function salvarCarrinho() {
    gravar("itaepi_carrinho", carrinho);
    const total = carrinho.reduce((s, i) => s + i.qtd, 0);
    const c = $("#contador");
    c.textContent = total;
    c.classList.remove("pulo"); void c.offsetWidth; c.classList.add("pulo");
  }

  function adicionar(id, opcao, qtd = 1, kit = "") {
    const chave = id + "|" + (opcao || "") + "|" + kit;
    const existente = carrinho.find((i) => i.chave === chave);
    if (existente) existente.qtd += qtd;
    else carrinho.push({ chave, id, opcao: opcao || "", qtd, kit });
    salvarCarrinho();
  }

  /* ---------- Aviso rápido ---------- */
  let timerAviso;
  function avisar(msg) {
    const a = $("#aviso");
    a.innerHTML = esc(msg) + ' <a href="#/orcamento">Ver orçamento</a>';
    a.classList.add("on");
    clearTimeout(timerAviso);
    timerAviso = setTimeout(() => a.classList.remove("on"), 3200);
  }

  /* ---------- Pedaços reutilizáveis ---------- */
  const foto = (arquivo, alt, rotulo) =>
    `<div class="foto">${arquivo ? `<img src="img/${esc(arquivo)}" alt="${esc(alt)}" loading="lazy">` : `<span class="sem">Foto em breve${rotulo ? "<br>" + esc(rotulo) : ""}</span>`}</div>`;

  function seletor(tipo, valor, attrs = "") {
    const o = OPCOES[tipo];
    if (!o) return "";
    return `<select ${attrs} aria-label="${o.rotulo}">${o.valores.map((v) => `<option${v === (valor || o.padrao) ? " selected" : ""}>${v}</option>`).join("")}</select>`;
  }

  // CA do produto (alguns têm CA diferente por cor/tamanho)
  const caDe = (p, opcao) => (p.caPorOpcao && p.caPorOpcao[opcao]) || p.ca || "";
  const todosCAs = (p) => p.caPorOpcao ? [...new Set(Object.values(p.caPorOpcao))].join(" / ") : (p.ca || "");

  function descOpcao(p, opcao) {
    if (!opcao) return "";
    if (p.opcoes === "tamanho") return "tam. " + opcao;
    if (p.opcoes === "numero") return "nº " + opcao;
    if (p.opcoes === "cor") return opcao.toLowerCase();
    if (p.opcoes === "corGiroflex") return "cor " + opcao.toLowerCase();
    if (p.opcoes === "corLuva") return "cor " + opcao.toLowerCase();
    if (p.opcoes === "tamanhoMG") return "tam. " + opcao;
    if (p.opcoes === "lente2") return "lente " + opcao.toLowerCase();
    if (p.opcoes === "corCapacete") return "cor " + opcao.toLowerCase();
    return opcao;
  }

  /* ---------- Página inicial ---------- */
  function paginaInicio() {
    const contagem = (cat) => PRODUTOS.filter((p) => p.cat === cat).length;
    app.innerHTML = `
    <section class="hero">
      <div class="container hero-grade">
        <div class="hero-texto">
          <p class="selo">EPIs EM ITAÚNA – MG · ENVIO PARA TODO O BRASIL</p>
          <h1>Segurança a pronta entrega para a <span>sua equipe</span></h1>
          <p class="sub">Escolha os EPIs, informe tamanhos e quantidades e receba seu orçamento no WhatsApp. Atendemos construtoras, indústrias e profissionais.</p>
          <div class="hero-botoes">
            <a class="btn" href="#/produtos">Montar orçamento</a>
            <a class="btn btn-borda" href="${linkWhats()}" target="_blank" rel="noopener">Falar no WhatsApp</a>
          </div>
          <a class="link-ml" href="${LOJA.mercadolivre}" target="_blank" rel="noopener">Quer só 1 unidade? <b>Compre no Mercado Livre →</b></a>
          <div class="hero-checks"><span>✓ Nota fiscal</span><span>✓ Faturado para empresas</span><span>✓ Retirada na loja</span></div>
        </div>
        <div class="hero-mascote"><img src="img/mascote.webp" alt="Mascote da ItaEPI fazendo joinha" width="300" height="547"></div>
      </div>
      <div class="faixa"></div>
    </section>

    <section class="secao container" aria-labelledby="como-titulo">
      <h2 id="como-titulo">Como funciona o orçamento</h2>
      <div class="passos">
        <div class="passo"><span class="num">1</span><h3>Escolha os EPIs</h3><p>Navegue pelas categorias ou adicione um kit pronto para a função.</p></div>
        <div class="passo"><span class="num">2</span><h3>Informe tamanhos e quantidades</h3><p>Diga quantas unidades de cada item e os dados da sua empresa.</p></div>
        <div class="passo"><span class="num">3</span><h3>Receba no WhatsApp</h3><p>Sua lista chega pronta para a ItaEPI e você recebe o orçamento por lá.</p></div>
      </div>
    </section>

    <section class="secao container" aria-labelledby="cat-titulo" style="padding-top:0">
      <div class="secao-topo"><h2 id="cat-titulo">Categorias</h2><a class="link-mais" href="#/produtos">Ver todos os produtos →</a></div>
      <div class="cats">
        ${CATEGORIAS.map((c) => `
          <a class="cat" href="#/produtos?cat=${c.id}">
            ${foto(c.foto, "", c.nome)}
            <strong>${esc(c.nome)}</strong>
            <span>${contagem(c.id) > 1 ? contagem(c.id) + " modelos · " : ""}${esc(c.resumo)}</span>
          </a>`).join("")}
        <a class="cat cat-kits" href="#/" data-ir="kits">
          <strong>Kits por <em>função</em></strong>
          <span>Tudo que cada trabalhador precisa, em um clique.</span>
          <b>Ver kits →</b>
        </a>
      </div>
    </section>


    <section id="kits" class="secao container" aria-labelledby="kits-titulo" style="padding-top:0">
      <div class="secao-topo"><h2 id="kits-titulo">Kits por função</h2></div>
      <div class="kits">
        ${KITS.map((k) => `
          <div class="kit">
            <div class="kit-nome">${esc(k.nome)}</div>
            <ul>${k.itens.map((id) => `<li>${esc(prodPorId[id]?.nome || id)}</li>`).join("")}</ul>
            <button type="button" class="btn" data-kit="${k.id}">+ Adicionar kit</button>
          </div>`).join("")}
      </div>
    </section>

    <section class="diferenciais" aria-label="Diferenciais">
      <div class="faixa"></div>
      <div class="container dif-grade">
        <div><p>Pronta entrega</p><p>Entregamos em Itaúna e região.</p></div>
        <div><p>Todo o Brasil</p><p>Envio pelos Correios.</p></div>
        <div><p>Nota fiscal</p><p>Em todas as compras da sua empresa.</p></div>
        <div><p>Pagamento</p><p>Pix, cartão, boleto e faturado.</p></div>
        <div><p>Retirada</p><p>Busque direto na loja.</p></div>
      </div>
      <div class="faixa"></div>
    </section>

    <section id="sobre" class="secao container sobre" aria-labelledby="sobre-titulo">
      <div>
        <h2 id="sobre-titulo">Visite a ItaEPI</h2>
        <p>${esc(LOJA.endereco)}<br>${esc(LOJA.referencia)}</p>
        <div class="horarios">
          <div><strong>Segunda a sexta</strong><br>7h às 17h30</div>
          <div><strong>Sábado</strong><br>8h às 12h</div>
        </div>
        <iframe class="mapa" title="Mapa da loja ItaEPI" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps?q=${encodeURIComponent(LOJA.endereco)}&output=embed"></iframe>
      </div>
      <img class="fachada" src="img/fachada.webp" alt="Fachada da loja ItaEPI na Rua Joaquim Tavares, em Itaúna" loading="lazy">
    </section>`;

    $$("[data-kit]", app).forEach((b) => b.addEventListener("click", () => {
      const k = KITS.find((x) => x.id === b.dataset.kit);
      k.itens.forEach((id) => { const p = prodPorId[id]; if (p) adicionar(id, OPCOES[p.opcoes]?.padrao || "", 1, k.nome); });
      avisar(k.nome + " adicionado. Ajuste tamanhos e quantidades no orçamento.");
    }));
  }

  /* ---------- Catálogo ---------- */
  function paginaProdutos(params) {
    let filtro = params.get("cat") || "todos";
    let termo = "";
    app.innerHTML = `
    <div class="container">
      <p class="migalha"><a href="#/">Início</a> › Produtos</p>
      <div class="cat-topo">
        <h1>Produtos</h1>
        <div class="busca"><label for="busca">Buscar produto</label><input id="busca" type="search" placeholder="Ex.: luva, botina, óculos"></div>
      </div>
      <div class="filtros" role="group" aria-label="Filtrar por categoria">
        <button type="button" data-f="todos">Todos</button>
        ${CATEGORIAS.map((c) => { const n = PRODUTOS.filter((p) => p.cat === c.id).length; return `<button type="button" data-f="${c.id}">${esc(c.nome)}${n > 1 ? " · " + n : ""}</button>`; }).join("")}
      </div>
      <a class="faixa-ml" href="${LOJA.mercadolivre}" target="_blank" rel="noopener"><span>Quer só 1 unidade? Compre direto na nossa loja do Mercado Livre</span><b>Ir para o Mercado Livre →</b></a>
      <p class="contagem" id="contagem"></p>
      <div class="grade-prod" id="grade"></div>
      <div class="chamada">
        <div><p>Não achou o que precisa?</p><p>Fale com a gente: se não estiver no site, a gente busca para você.</p></div>
        <a class="btn btn-whats" href="${linkWhats("Olá! Vim pelo site e estou procurando um EPI que não achei lá.")}" target="_blank" rel="noopener">Falar no WhatsApp</a>
      </div>
    </div>`;

    const normal = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

    function desenhar() {
      $$("[data-f]", app).forEach((b) => b.setAttribute("aria-pressed", b.dataset.f === filtro));
      const lista = PRODUTOS.filter((p) => (filtro === "todos" || p.cat === filtro) &&
        (!termo || normal(p.nome + " " + p.desc + " " + todosCAs(p) + " " + catPorId[p.cat].nome).includes(normal(termo))));
      $("#contagem").textContent = `Mostrando ${lista.length} de ${PRODUTOS.length} produtos · Preços sob consulta`;
      $("#grade").innerHTML = lista.length ? lista.map((p) => `
        <article class="prod" data-prod="${p.id}">
          <a href="#/produto/${p.id}" class="prod-link" aria-label="Ver detalhes de ${esc(p.nome)}">${foto(p.foto, p.nome, p.nome)}</a>
          <span class="etiqueta">${esc(catPorId[p.cat].nome)}</span>
          <h2><a href="#/produto/${p.id}" class="prod-link">${esc(p.nome)}</a></h2>
          ${todosCAs(p) ? `<span class="ca">CA ${esc(todosCAs(p))}</span>` : ""}
          <p>${esc(p.desc)}</p>
          <a href="#/produto/${p.id}" class="ver-mais">Ver detalhes →</a>
          <div class="prod-acoes">
            ${seletor(p.opcoes, "", `data-op="${p.id}"`)}
            <button type="button" class="btn" data-add="${p.id}">+ Adicionar ao orçamento</button>
          </div>
        </article>`).join("")
        : `<div class="vazio">Nenhum produto encontrado. Tente outra palavra ou <a href="${linkWhats()}" target="_blank" rel="noopener">pergunte no WhatsApp</a>.</div>`;
    }

    app.addEventListener("click", cliqueCatalogo);
    function cliqueCatalogo(e) {
      const f = e.target.closest("[data-f]");
      if (f) { filtro = f.dataset.f; desenhar(); return; }
      const b = e.target.closest("[data-add]");
      if (b) {
        const p = prodPorId[b.dataset.add];
        const sel = $(`[data-op="${p.id}"]`, app);
        adicionar(p.id, sel ? sel.value : "");
        b.textContent = "✓ Adicionado"; b.classList.add("ok");
        setTimeout(() => { b.textContent = "+ Adicionar ao orçamento"; b.classList.remove("ok"); }, 1400);
        avisar(p.nome + (sel ? " (" + descOpcao(p, sel.value) + ")" : "") + " adicionado.");
      }
    }
    function trocaFoto(e) {
      const sel = e.target.closest("[data-op]"); if (!sel) return;
      const p = prodPorId[sel.dataset.op];
      const nova = p && p.fotoPorOpcao && p.fotoPorOpcao[sel.value];
      const img = nova && sel.closest(".prod").querySelector(".foto img");
      if (img) img.src = "img/" + nova;
    }
    app.addEventListener("change", trocaFoto);
    limparAoSair = () => { app.removeEventListener("click", cliqueCatalogo); app.removeEventListener("change", trocaFoto); };
    $("#busca").addEventListener("input", (e) => { termo = e.target.value.trim(); if (termo) filtro = "todos"; desenhar(); });
    desenhar();
  }

  /* ---------- Meu orçamento ---------- */
  function montarMensagem() {
    const linhas = ["NOVO ORÇAMENTO – SITE ITAEPI"];
    if (dados.empresa) linhas.push("Empresa: " + dados.empresa + (dados.cnpj ? " (CNPJ " + dados.cnpj + ")" : ""));
    else if (dados.cnpj) linhas.push("CNPJ: " + dados.cnpj);
    const local = [dados.cidade, dados.uf].filter(Boolean).join("/");
    linhas.push("Contato: " + [dados.nome || "(seu nome)", local, dados.receber].filter(Boolean).join(" – "));
    linhas.push("");
    const grupos = {};
    carrinho.forEach((i) => { (grupos[i.kit] = grupos[i.kit] || []).push(i); });
    Object.keys(grupos).sort().forEach((kit) => {
      if (kit) linhas.push("", "*" + kit + "*");
      grupos[kit].forEach((i) => {
        const p = prodPorId[i.id]; if (!p) return;
        const op = descOpcao(p, i.opcao);
        linhas.push("• " + i.qtd + "x " + p.nome + (op ? " – " + op : "") + (caDe(p, i.opcao) ? " – CA " + caDe(p, i.opcao) : ""));
      });
    });
    if (dados.obs) linhas.push("", "Obs.: " + dados.obs);
    return linhas.join("\n").replace(/\n{3,}/g, "\n\n");
  }

  // Guarda o pedido no banco (se falhar, o WhatsApp continua funcionando normalmente)
  function salvarPedido(mensagem) {
    if (!LOJA.supabaseUrl || !LOJA.supabaseKey) return;
    const itens = carrinho.map((i) => {
      const p = prodPorId[i.id] || {};
      return { id: i.id, nome: p.nome || i.id, cat: p.cat || "", ca: caDe(p, i.opcao), opcao: descOpcao(p, i.opcao), qtd: i.qtd, kit: i.kit || "" };
    }).slice(0, 200);
    const corpo = {
      nome: (dados.nome || "").slice(0, 120), empresa: (dados.empresa || "").slice(0, 160) || null, cnpj: (dados.cnpj || "").slice(0, 20) || null,
      cidade: (dados.cidade || "").slice(0, 80) || null, uf: (dados.uf || "").slice(0, 2) || null, receber: (dados.receber || "").slice(0, 30) || null,
      obs: (dados.obs || "").slice(0, 1000) || null, itens, mensagem: mensagem.slice(0, 12000)
    };
    try {
      fetch(LOJA.supabaseUrl + "/rest/v1/pedidos", {
        method: "POST", keepalive: true,
        headers: { apikey: LOJA.supabaseKey, "Content-Type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify(corpo)
      }).catch(() => {});
    } catch (e) {}
  }

  function paginaOrcamento() {
    if (!carrinho.length) {
      app.innerHTML = `
      <div class="container">
        <p class="migalha"><a href="#/">Início</a> › Meu orçamento</p>
        <div class="vazio" style="margin:20px 0 56px">
          <h1 style="font-size:40px;margin-bottom:10px">Seu orçamento está vazio</h1>
          <p>Escolha os EPIs ou um kit pronto e eles aparecem aqui.</p>
          <a class="btn" href="#/produtos">Ver produtos</a>
        </div>
      </div>`;
      return;
    }
    const total = carrinho.reduce((s, i) => s + i.qtd, 0);
    app.innerHTML = `
    <div class="container">
      <p class="migalha"><a href="#/">Início</a> › Meu orçamento</p>
      <h1 style="font-size:clamp(40px,6vw,56px);font-weight:900">Meu orçamento</h1>
      <p style="color:var(--cinza);margin:8px 0 0">Confira os itens, preencha seus dados e envie. A lista chega pronta no WhatsApp da ItaEPI.</p>
      <div class="orc-grade">
        <section class="caixa" aria-labelledby="itens-titulo">
          <h2 id="itens-titulo">Itens (${total})</h2>
          ${carrinho.map((i, n) => {
            const p = prodPorId[i.id]; if (!p) return "";
            return `
            <div class="item">
              ${foto((p.fotoPorOpcao && p.fotoPorOpcao[i.opcao]) || p.foto, "", "")}
              <div>
                <p class="item-nome">${esc(p.nome)}${caDe(p, i.opcao) ? ` <small class="ca">CA ${esc(caDe(p, i.opcao))}</small>` : ""}</p>
                ${i.kit ? `<div class="item-kit">${esc(i.kit)}</div>` : ""}
                ${seletor(p.opcoes, i.opcao, `data-opcao="${n}"`)}
              </div>
              <div class="item-dir">
                <div class="qtd" role="group" aria-label="Quantidade de ${esc(p.nome)}">
                  <button type="button" data-menos="${n}" aria-label="Diminuir">−</button>
                  <input type="number" min="1" inputmode="numeric" value="${i.qtd}" data-qtd="${n}" aria-label="Quantidade">
                  <button type="button" data-mais="${n}" aria-label="Aumentar">+</button>
                </div>
                <button type="button" class="remover" data-remover="${n}">Remover</button>
              </div>
            </div>`;
          }).join("")}
          <a class="mais" href="#/produtos">+ Adicionar mais produtos</a>
          <div class="previa">
            <p>Prévia da mensagem que chega no WhatsApp</p>
            <pre id="previa"></pre>
          </div>
        </section>

        <section class="caixa" aria-labelledby="dados-titulo">
          <h2 id="dados-titulo">Seus dados</h2>
          <form id="form" novalidate>
            <div class="form-campo"><label for="nome">Seu nome</label><input class="campo" id="nome" name="nome" autocomplete="name" required><div class="erro" hidden>Informe seu nome.</div></div>
            <div class="form-campo"><label for="empresa">Empresa <small>(se for compra para empresa)</small></label><input class="campo" id="empresa" name="empresa" autocomplete="organization"></div>
            <div class="form-campo"><label for="cnpj">CNPJ <small>(opcional)</small></label><input class="campo" id="cnpj" name="cnpj" inputmode="numeric" placeholder="00.000.000/0000-00" maxlength="18"></div>
            <div class="form-campo dupla">
              <div><label for="cidade">Cidade</label><input class="campo" id="cidade" name="cidade" autocomplete="address-level2" required><div class="erro" hidden>Informe a cidade.</div></div>
              <div><label for="uf">UF</label><input class="campo" id="uf" name="uf" maxlength="2" autocomplete="address-level1" required style="text-transform:uppercase"><div class="erro" hidden>UF</div></div>
            </div>
            <fieldset class="form-campo">
              <legend>Como prefere receber?</legend>
              <div class="radios">
                <label><input type="radio" name="receber" value="Entrega"> Entrega</label>
                <label><input type="radio" name="receber" value="Retirar na loja"> Retirar na loja</label>
              </div>
            </fieldset>
            <div class="form-campo"><label for="obs">Observações</label><textarea class="campo" id="obs" name="obs" rows="3" placeholder="Ex.: precisamos de nota fiscal, prazo de entrega…"></textarea></div>
            <button type="submit" class="btn btn-whats btn-enviar">
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-13.4 7.9L3 21l1.2-4.4A9 9 0 1 1 21 12z"/></svg>
              Enviar orçamento pelo WhatsApp
            </button>
            <p class="letra">Você será levado ao WhatsApp da ItaEPI com a lista pronta. Seus dados são usados só para responder este orçamento (<a href="#/privacidade">Política de privacidade</a>).</p>
          </form>
        </section>
      </div>
    </div>`;

    const form = $("#form");
    ["nome", "empresa", "cnpj", "cidade", "uf", "obs"].forEach((k) => { form[k].value = dados[k] || ""; });
    $$('[name="receber"]', form).forEach((r) => { r.checked = r.value === (dados.receber || "Entrega"); });
    const atualizarPrevia = () => { $("#previa").textContent = montarMensagem(); };

    form.addEventListener("input", (e) => {
      const t = e.target;
      if (t.name === "cnpj") {
        const d = t.value.replace(/\D/g, "").slice(0, 14);
        t.value = d.replace(/^(\d{2})(\d)/, "$1.$2").replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3").replace(/\.(\d{3})(\d)/, ".$1/$2").replace(/(\d{4})(\d)/, "$1-$2");
      }
      if (t.name === "uf") t.value = t.value.toUpperCase().replace(/[^A-Z]/g, "");
      if (t.name) { dados[t.name] = t.value.trim(); gravar("itaepi_dados", dados); }
      if (t.classList.contains("invalido") && t.value.trim()) { t.classList.remove("invalido"); t.parentElement.querySelector(".erro").hidden = true; }
      atualizarPrevia();
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let primeiro = null;
      ["nome", "cidade", "uf"].forEach((k) => {
        const c = form[k], vazio = !c.value.trim();
        c.classList.toggle("invalido", vazio);
        c.parentElement.querySelector(".erro").hidden = !vazio;
        if (vazio && !primeiro) primeiro = c;
      });
      if (primeiro) { primeiro.focus(); return; }
      const mensagem = montarMensagem();
      salvarPedido(mensagem);
      const url = linkWhats(mensagem);
      const janela = window.open(url, "_blank", "noopener");
      if (!janela) location.href = url;
    });

    app.onclick = (e) => {
      const t = e.target;
      const n = +(t.dataset.menos ?? t.dataset.mais ?? t.dataset.remover ?? -1);
      if (n < 0 || !carrinho[n]) return;
      if (t.dataset.remover !== undefined) { carrinho.splice(n, 1); salvarCarrinho(); paginaOrcamento(); return; }
      carrinho[n].qtd = Math.max(1, carrinho[n].qtd + (t.dataset.mais !== undefined ? 1 : -1));
      $(`[data-qtd="${n}"]`).value = carrinho[n].qtd;
      salvarCarrinho(); atualizarTitulo(); atualizarPrevia();
    };
    app.onchange = (e) => {
      const t = e.target;
      if (t.dataset.qtd !== undefined) { const i = carrinho[+t.dataset.qtd]; i.qtd = Math.max(1, parseInt(t.value, 10) || 1); t.value = i.qtd; salvarCarrinho(); atualizarTitulo(); atualizarPrevia(); }
      if (t.dataset.opcao !== undefined) { const i = carrinho[+t.dataset.opcao]; i.opcao = t.value; i.chave = i.id + "|" + i.opcao + "|" + i.kit; salvarCarrinho(); atualizarPrevia(); }
    };
    function atualizarTitulo() { $("#itens-titulo").textContent = "Itens (" + carrinho.reduce((s, i) => s + i.qtd, 0) + ")"; }
    limparAoSair = () => { app.onclick = null; app.onchange = null; };
    atualizarPrevia();
  }

  /* ---------- Página do produto ---------- */
  function paginaProduto(id) {
    const p = prodPorId[id];
    if (!p) { app.innerHTML = `<div class="container"><div class="vazio" style="margin:30px 0 56px">Produto não encontrado. <a href="#/produtos">Ver todos os produtos</a></div></div>`; return; }
    const d = (typeof DETALHES !== "undefined" && DETALHES[id]) || {};
    const c = catPorId[p.cat];
    const op = OPCOES[p.opcoes];
    const lista = (arr) => arr && arr.length ? `<ul>${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
    const fotoDe = (v) => (p.fotoPorOpcao && p.fotoPorOpcao[v]) || p.foto;
    const caTexto = p.caPorOpcao ? Object.entries(p.caPorOpcao).map(([k, v]) => `<li><b>${esc(k)}:</b> CA ${esc(v)}</li>`).join("") : (p.ca ? `<li>CA ${esc(p.ca)}</li>` : "");
    const relacionados = PRODUTOS.filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 4);
    app.innerHTML = `
    <div class="container">
      <p class="migalha"><a href="#/">Início</a> › <a href="#/produtos">Produtos</a> › <a href="#/produtos?cat=${c.id}">${esc(c.nome)}</a> › ${esc(p.nome)}</p>
      <div class="pp">
        <div class="pp-foto" id="pp-foto">${foto(fotoDe(op ? op.padrao : ""), p.nome, p.nome)}</div>
        <div class="pp-info">
          <span class="etiqueta">${esc(c.nome)}</span>
          <h1>${esc(p.nome)}</h1>
          <span class="ca" id="pp-ca" ${caDe(p, op ? op.padrao : "") ? "" : "hidden"}>CA ${esc(caDe(p, op ? op.padrao : ""))}</span>
          <p class="pp-desc">${esc(p.desc)}</p>
          ${op ? `<div class="form-campo"><label for="pp-op">${op.rotulo}</label>${seletor(p.opcoes, "", 'id="pp-op" class="campo"')}</div>` : ""}
          <div class="pp-compra">
            <div class="qtd" role="group" aria-label="Quantidade">
              <button type="button" id="pp-menos" aria-label="Diminuir">−</button>
              <input type="number" id="pp-qtd" min="1" value="1" inputmode="numeric" aria-label="Quantidade">
              <button type="button" id="pp-mais" aria-label="Aumentar">+</button>
            </div>
            <button type="button" class="btn" id="pp-add">+ Adicionar ao orçamento</button>
          </div>
          <div class="pp-links">
            <a class="btn btn-whats" href="${linkWhats("Olá! Tenho uma dúvida sobre: " + p.nome)}" target="_blank" rel="noopener">Tirar dúvida no WhatsApp</a>
            <a class="link-ml-claro" href="${LOJA.mercadolivre}" target="_blank" rel="noopener">Quer só 1 unidade? Veja no Mercado Livre →</a>
          </div>
          <p class="pp-selos">✓ Preço sob consulta &nbsp; ✓ Nota fiscal &nbsp; ✓ Faturado para empresas &nbsp; ✓ Envio para todo o Brasil</p>
        </div>
      </div>

      <div class="pp-secoes">
        ${d.sobre ? `<section class="caixa"><h2>Sobre o produto</h2><p>${esc(d.sobre)}</p></section>` : ""}
        ${d.uso ? `<section class="caixa"><h2>Indicado para</h2>${lista(d.uso)}</section>` : ""}
        ${d.detalhes ? `<section class="caixa"><h2>Características</h2>${lista(d.detalhes)}</section>` : ""}
        ${op ? `<section class="caixa"><h2>${op.rotulo === "Numeração" ? "Numerações" : "Opções"} disponíveis</h2><div class="pp-chips">${op.valores.map((v) => `<span>${esc(v)}</span>`).join("")}</div></section>` : ""}
        ${d.cuidados ? `<section class="caixa"><h2>Uso e cuidados</h2>${lista(d.cuidados)}</section>` : ""}
        <section class="caixa"><h2>Certificado de Aprovação (CA)</h2>
          ${caTexto ? `<ul>${caTexto}</ul><p class="letra">O CA é o registro do EPI no Ministério do Trabalho. Você pode conferir a validade no <a href="https://caepi.mte.gov.br/internet/ConsultaCAInternet.aspx" target="_blank" rel="noopener">site oficial de consulta de CA</a>.</p>` : `<p>Este produto não exige CA.</p>`}
        </section>
      </div>

      ${relacionados.length ? `<h2 class="pp-rel-titulo">Veja também em ${esc(c.nome)}</h2>
      <div class="cats pp-rel">${relacionados.map((r) => `<a class="cat" href="#/produto/${r.id}">${foto(r.foto, "", r.nome)}<strong>${esc(r.nome)}</strong><span>${esc(r.desc)}</span></a>`).join("")}</div>` : ""}
    </div>`;

    const sel = $("#pp-op"), qtd = $("#pp-qtd");
    if (sel) sel.addEventListener("change", () => {
      const ca = caDe(p, sel.value), el = $("#pp-ca");
      el.hidden = !ca; el.textContent = "CA " + ca;
      $("#pp-foto").innerHTML = foto(fotoDe(sel.value), p.nome, p.nome);
    });
    $("#pp-menos").addEventListener("click", () => { qtd.value = Math.max(1, (parseInt(qtd.value, 10) || 1) - 1); });
    $("#pp-mais").addEventListener("click", () => { qtd.value = (parseInt(qtd.value, 10) || 0) + 1; });
    $("#pp-add").addEventListener("click", (e) => {
      const n = Math.max(1, parseInt(qtd.value, 10) || 1);
      adicionar(p.id, sel ? sel.value : "", n);
      e.target.textContent = "✓ Adicionado"; e.target.classList.add("ok");
      setTimeout(() => { e.target.textContent = "+ Adicionar ao orçamento"; e.target.classList.remove("ok"); }, 1400);
      avisar(n + "x " + p.nome + (sel ? " (" + descOpcao(p, sel.value) + ")" : "") + " adicionado.");
    });
  }

  /* ---------- Política de privacidade ---------- */
  function paginaPrivacidade() {
    app.innerHTML = `
    <div class="container texto">
      <p class="migalha"><a href="#/">Início</a> › Política de privacidade</p>
      <h1>Política de privacidade</h1>
      <p>Os dados que você preenche no orçamento (nome, empresa, CNPJ, cidade e observações) ficam salvos no seu navegador, para você não precisar digitar de novo. Quando você clica em "Enviar orçamento pelo WhatsApp", eles são enviados para a ItaEPI pelo WhatsApp e também guardados em um sistema protegido da loja, que só a ItaEPI acessa, para organizarmos as cotações.</p>
      <p>Usamos essas informações só para responder o seu orçamento e emitir a nota fiscal, se você fechar a compra. Não vendemos nem compartilhamos seus dados com terceiros.</p>
      <p>Para pedir a exclusão dos seus dados, fale com a gente pelo WhatsApp ${esc(LOJA.whatsappTexto)} ou pelo e-mail ${esc(LOJA.email)}.</p>
      <p><a class="btn" href="#/">Voltar ao início</a></p>
    </div>`;
  }

  /* ---------- Navegação ---------- */
  let limparAoSair = null;
  function rotear() {
    if (limparAoSair) { limparAoSair(); limparAoSair = null; }
    $("#aviso").classList.remove("on");
    $("#menu").classList.remove("aberto"); $("#btn-menu").setAttribute("aria-expanded", "false");
    const [caminho, consulta] = (location.hash.slice(1) || "/").split("?");
    const params = new URLSearchParams(consulta || "");
    const rota = caminho.replace(/^\//, "");
    $$(".menu a").forEach((a) => a.classList.toggle("ativo", !a.dataset.ir && a.getAttribute("href") === "#/" + rota));
    if (rota.startsWith("produto/")) { const pid = decodeURIComponent(rota.slice(8)); paginaProduto(pid); document.title = ((prodPorId[pid] || {}).nome || "Produto") + " – ItaEPI"; }
    else if (rota === "produtos") { paginaProdutos(params); document.title = "Produtos – ItaEPI"; }
    else if (rota === "orcamento") { paginaOrcamento(); document.title = "Meu orçamento – ItaEPI"; }
    else if (rota === "privacidade") { paginaPrivacidade(); document.title = "Política de privacidade – ItaEPI"; }
    else { paginaInicio(); document.title = "ItaEPI – EPIs em Itaúna/MG com envio para todo o Brasil"; }
    const alvo = sessionStorage.getItem("itaepi_ir");
    sessionStorage.removeItem("itaepi_ir");
    if (alvo && document.getElementById(alvo)) document.getElementById(alvo).scrollIntoView();
    else window.scrollTo(0, 0);
  }

  // Links "Kits", "Sobre", "Contato": vão para a página inicial e rolam até a parte certa
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-ir]");
    if (!a) return;
    e.preventDefault();
    const alvo = a.dataset.ir;
    const naInicial = !location.hash || location.hash === "#/" || location.hash === "#";
    if (naInicial || alvo === "contato") { const el = document.getElementById(alvo); if (el) { el.scrollIntoView({ behavior: "smooth" }); return; } }
    sessionStorage.setItem("itaepi_ir", alvo);
    location.hash = "#/";
  });

  // Rodapé
  $("#rod-whats").href = linkWhats(); $("#rod-whats").target = "_blank"; $("#rod-whats").textContent = "WhatsApp " + LOJA.whatsappTexto;
  $("#rod-email").href = "mailto:" + LOJA.email; $("#rod-email").textContent = LOJA.email;
  $("#rod-ml").href = LOJA.mercadolivre;
  $("#rod-insta").href = "https://instagram.com/" + LOJA.instagram; $("#rod-insta").textContent = "Instagram @" + LOJA.instagram;
  $("#ano").textContent = new Date().getFullYear();

  // Menu do celular
  const btnMenu = $("#btn-menu"), menu = $("#menu");
  btnMenu.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    btnMenu.setAttribute("aria-expanded", aberto);
  });
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) { menu.classList.remove("aberto"); btnMenu.setAttribute("aria-expanded", "false"); } });

  window.addEventListener("hashchange", rotear);
  $("#contador").textContent = carrinho.reduce((s, i) => s + i.qtd, 0);
  rotear();
})();
