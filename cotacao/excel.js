/* ItaEPI – gera a cotação em Excel no modelo da loja (sem perder o cabeçalho) */
const MAX_LINHAS = 20;
const xesc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const celTexto = (ref, s, t) => `<c r="${ref}" s="${s}" t="inlineStr"><is><t>${xesc(t)}</t></is></c>`;
const celNum = (ref, s, v) => `<c r="${ref}" s="${s}"><v>${v}</v></c>`;
const celVazia = (ref, s) => `<c r="${ref}" s="${s}"/>`;

// lista: [{desc, unid, qtd}]  ·  cliente: texto da faixa azul
async function gerarExcel(lista, cliente) {
    const resp = await fetch("modelo-cotacao.xlsx", { cache: "no-store" });
    const zip = await JSZip.loadAsync(await resp.arrayBuffer());
    let s = await zip.file("xl/worksheets/sheet1.xml").async("string");
    lista = lista.filter((i) => String(i.desc).trim() && i.qtd > 0);

    // Faixa azul (linha 3): cliente e data
    cliente = (cliente || "").trim();
    if (cliente) s = s.replace(/<c r="A3" s="(\d+)"\/>/, (m, st) => celTexto("A3", st, cliente));

    // Linhas 5 a 24
    for (let r = 5; r <= 24; r++) {
      s = s.replace(new RegExp(`(<row r="${r}"[^>]*>)([\\s\\S]*?)(</row>)`), (m, ini, corpo, fim) => {
        const st = {};
        "ABCDE".split("").forEach((c) => { const x = corpo.match(new RegExp(`<c r="${c}${r}" s="(\\d+)"`)); st[c] = x ? x[1] : "0"; });
        const fm = corpo.match(new RegExp(`<c r="F${r}"[\\s\\S]*?</c>`));
        const fcel = fm ? fm[0].replace(/<v>[^<]*<\/v>/, "") : "";
        const resto = fm ? corpo.slice(corpo.indexOf(fm[0]) + fm[0].length) : "";
        const i = lista[r - 5];
        const novo = celNum(`A${r}`, st.A, r - 4) + (i
          ? celTexto(`B${r}`, st.B, i.desc) + celTexto(`C${r}`, st.C, i.unid) + celNum(`D${r}`, st.D, i.qtd) + celVazia(`E${r}`, st.E)
          : ["B", "C", "D", "E"].map((c) => celVazia(`${c}${r}`, st[c])).join(""));
        return ini + novo + fcel + resto + fim;
      });
    }
    // Mais de 20 itens: cria linhas extras e empurra o TOTAL para baixo
    const extra = Math.max(0, lista.length - MAX_LINHAS);
    if (extra) {
      const mover = (ref) => ref.replace(/([A-Z]+)(\d+)/g, (m, c, n) => (+n >= 25 ? c + (+n + extra) : m));
      s = s.replace(/<row r="(\d+)"([^>]*)>([\s\S]*?)<\/row>/g, (m, n, at, corpo) => {
        if (+n < 25) return m;
        corpo = corpo.replace(/ r="([A-Z]+\d+)"/g, (x, ref) => ` r="${mover(ref)}"`);
        return `<row r="${+n + extra}"${at}>${corpo}</row>`;
      });
      const modelo = s.match(/<row r="24"([^>]*)>([\s\S]*?)<\/row>/);
      const st = {};
      "ABCDEF".split("").forEach((c) => { const x = modelo[2].match(new RegExp(`<c r="${c}24" s="(\\d+)"`)); st[c] = x ? x[1] : "0"; });
      let novas = "";
      for (let k = 0; k < extra; k++) {
        const r = 25 + k, i = lista[MAX_LINHAS + k];
        novas += `<row r="${r}"${modelo[1]}>` + celNum(`A${r}`, st.A, r - 4) + celTexto(`B${r}`, st.B, i.desc) + celTexto(`C${r}`, st.C, i.unid) +
          celNum(`D${r}`, st.D, i.qtd) + celVazia(`E${r}`, st.E) + `<c r="F${r}" s="${st.F}"><f>D${r}*E${r}</f></c></row>`;
      }
      s = s.replace(/(<row r="24"[\s\S]*?<\/row>)/, "$1" + novas);
      s = s.replace(/SUM\(F5:F24\)/, `SUM(F5:F${24 + extra})`);
      s = s.replace(/<mergeCell ref="([A-Z]+\d+):([A-Z]+\d+)"\/>/g, (m, a, b) => `<mergeCell ref="${mover(a)}:${mover(b)}"/>`);
      s = s.replace(/<dimension ref="([A-Z]+\d+):([A-Z]+)(\d+)"\/>/, (m, a, c, n) => `<dimension ref="${a}:${c}${+n + extra}"/>`);
    }
    s = s.replace(/(<c r="F\d+"[^>]*>(?:(?!<\/c>)[\s\S])*?SUM\(F5[\s\S]*?)<v>[^<]*<\/v>/, "$1");

    // Remove a cadeia de cálculo antiga (o Excel recria sozinho)
    if (zip.file("xl/calcChain.xml")) {
      zip.remove("xl/calcChain.xml");
      let rel = await zip.file("xl/_rels/workbook.xml.rels").async("string");
      zip.file("xl/_rels/workbook.xml.rels", rel.replace(/<Relationship[^>]*calcChain[^>]*\/>/, ""));
      let ct = await zip.file("[Content_Types].xml").async("string");
      zip.file("[Content_Types].xml", ct.replace(/<Override[^>]*calcChain[^>]*\/>/, ""));
    }
    zip.file("xl/worksheets/sheet1.xml", s);

    let wb = await zip.file("xl/workbook.xml").async("string");
    wb = wb.replace(/<calcPr([^>]*?)\/>/, (m, a) => a.includes("fullCalcOnLoad") ? m : `<calcPr${a} fullCalcOnLoad="1"/>`);
    zip.file("xl/workbook.xml", wb);

    const blob = await zip.generateAsync({ type: "blob", mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", compression: "DEFLATE" });

  const base = (cliente.replace(/^CLIENTE:\s*/i, "").split(/\s+[–·-]\s+/)[0] || "cliente").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w]+/g, "_").slice(0, 40);
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `COTACAO_ITAEPI_${base}_${new Date().toISOString().slice(0, 10)}.xlsx`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

// Junta itens iguais (mesmo produto e CA) numa linha só, somando as quantidades
function agruparItens(itens) {
  const grupos = new Map();
  itens.forEach((i) => {
    const desc = String(i.nome).toUpperCase() + (i.ca ? " - CA " + i.ca : "");
    const unid = i.cat === "calcados" || i.cat === "luvas" ? "PAR" : "UN";
    const g = grupos.get(desc);
    if (g) g.qtd += i.qtd; else grupos.set(desc, { desc, unid, qtd: i.qtd });
  });
  return [...grupos.values()];
}
