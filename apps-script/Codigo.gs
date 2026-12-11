/**
 * Economia Matemática — "painel do professor" numa Folha Google.
 * ---------------------------------------------------------------
 * O site (GitHub Pages) lê esta folha através deste script.
 * Assim atualiza avisos, datas de provas e materiais a partir do
 * telemóvel ou do computador, sem mexer no GitHub.
 *
 * INSTALAÇÃO (uma vez) — ver LEIA-ME.md, passo B:
 *  1. Crie uma Folha Google nova → Extensões → Apps Script.
 *  2. Cole este ficheiro, guarde, e execute a função configurarFolha()
 *     (autorize quando pedir). Ela cria os separadores com os dados atuais.
 *  3. Implementar → Nova implementação → Tipo "Aplicação Web"
 *     Executar como: Eu · Quem tem acesso: Qualquer pessoa → Implementar.
 *  4. Copie o URL (termina em /exec) para APPS_SCRIPT_URL em dados/curso.js.
 *
 * OPCIONAL — pasta do Google Drive com uma subpasta por aula
 * ("Aula 05", "Aula 06"...). Tudo o que lá largar aparece no site
 * automaticamente (ficheiros com "professor" no nome são ignorados).
 */

const PASTA_DRIVE_ID = "";   // ID da pasta-mãe no Drive (o que vem depois de /folders/ no link). Deixe "" para não usar.
const FUSO = "Atlantic/Cape_Verde";
const CACHE_SEG = 300;       // o site vê as alterações em no máximo 5 min

function doGet() {
  const cache = CacheService.getScriptCache();
  let json = cache.get("dados");
  if (!json) {
    try { json = JSON.stringify(montarDados_()); }
    catch (e) { json = JSON.stringify({ erro: String(e) }); }
    cache.put("dados", json, CACHE_SEG);
  }
  return ContentService.createTextOutput(json).setMimeType(ContentService.MimeType.JSON);
}

/** Use depois de editar se quiser ver a mudança já (em vez de esperar 5 min). */
function limparCache() { CacheService.getScriptCache().remove("dados"); }

/** Limpa a cache sozinho sempre que a folha é editada. */
function onEdit() { limparCache(); }

function montarDados_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const aulas = ler_(ss, "Aulas").map(a => Object.assign(a, { n: Number(a.n), materiais: [] }));
  const porN = {};
  aulas.forEach(a => porN[a.n] = a);

  ler_(ss, "Materiais").forEach(m => {
    const a = porN[Number(m.aula)];
    if (a) a.materiais.push({ tipo: m.tipo, titulo: m.titulo, ficheiro: m.ficheiro, visivel: m.visivel });
  });

  if (PASTA_DRIVE_ID) materiaisDoDrive_(porN);

  return {
    atualizado: Utilities.formatDate(new Date(), FUSO, "yyyy-MM-dd HH:mm"),
    avisos: ler_(ss, "Avisos"),
    aulas: aulas,
    avaliacoes: ler_(ss, "Avaliacoes")
  };
}

function ler_(ss, nome) {
  const sh = ss.getSheetByName(nome);
  if (!sh || sh.getLastRow() < 2) return [];
  const v = sh.getDataRange().getValues();
  const cab = v.shift().map(h => String(h).trim());
  return v.filter(l => l.some(c => c !== "")).map(l => {
    const o = {};
    cab.forEach((h, i) => {
      let x = l[i];
      if (x instanceof Date) x = Utilities.formatDate(x, FUSO, h === "hora" ? "HH:mm" : "yyyy-MM-dd");
      o[h] = x;
    });
    return o;
  });
}

function tipoPeloNome_(n) {
  n = n.toLowerCase();
  if (/resol|solu/.test(n)) return "Resolução";
  if (/ficha|exerc/.test(n)) return "Ficha";
  if (/apre|slide|diapos|beamer/.test(n)) return "Diapositivos";
  if (/apont|notas|texto/.test(n)) return "Apontamentos";
  if (/\.(py|r|ipynb|ggb)$/.test(n)) return "Código";
  return "Material";
}

function materiaisDoDrive_(porN) {
  const pastas = DriveApp.getFolderById(PASTA_DRIVE_ID).getFolders();
  while (pastas.hasNext()) {
    const p = pastas.next();
    const m = p.getName().match(/(\d+)/);
    if (!m) continue;
    const n = Number(m[1]);
    if (!porN[n]) continue;                         // a aula tem de existir no separador "Aulas"
    const fs = p.getFiles();
    while (fs.hasNext()) {
      const f = fs.next();
      const nome = f.getName();
      if (/professor|docente|privad/i.test(nome)) continue;
      try { f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) {}
      porN[n].materiais.push({
        tipo: tipoPeloNome_(nome),
        titulo: nome.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " "),
        ficheiro: f.getUrl()
      });
    }
  }
}

/** Executar UMA vez: cria os separadores já preenchidos com o estado atual do curso. */
function configurarFolha() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const RAIZ = ""; // se os PDFs ficarem no GitHub, ponha aqui o endereço do site, ex.: "https://SEU-UTILIZADOR.github.io/economia-matematica/"
  const T = {
    Avisos: [["data", "titulo", "texto", "fixo", "visivel"],
      ["2026-12-05", "Materiais da Aula 4 disponíveis", "Apontamentos sobre limites, continuidade e derivada, e a Ficha 4.", "não", "sim"],
      ["2026-11-23", "Bem-vindos à Economia Matemática", "Façam a ficha de diagnóstico dos Pré-requisitos e a Ficha de exercícios.", "não", "sim"]],
    Aulas: [["n", "data", "titulo", "resumo", "tarefa", "visivel"],
      [1, "2026-11-23", "Apresentação da UC e pré-requisitos", "Objetivos, conteúdos, avaliação. Revisão de pré-requisitos.", "Ficha de diagnóstico e Ficha de exercícios.", "sim"],
      [2, "2026-11-24", "Modelos de equilíbrio e funções em economia", "Modelo, ponto comum, sistemas 2×2, mercado, imposto, modelo keynesiano.", "Resolver a Ficha 1.", "sim"],
      [3, "2026-11-30", "Álgebra linear mínima: matrizes, determinantes e equilíbrio", "Matrizes, determinante, inversa, Cramer. Mercado de atum no Mindelo.", "Exercícios de revisão.", "sim"],
      [4, "2026-12-05", "Limites, continuidade e o conceito de derivada", "Limites, continuidade, derivada, custo marginal.", "Resolver a Ficha 4.", "sim"]],
    Materiais: [["aula", "tipo", "titulo", "ficheiro", "visivel"],
      [1, "Diapositivos", "Pré-requisitos — apresentação", RAIZ + "materiais/aula-01/Aula01-Pre-requisitos-diapositivos.pdf", "sim"],
      [1, "Apontamentos", "Pré-requisitos — documento de revisão", RAIZ + "materiais/aula-01/Aula01-Pre-requisitos-apontamentos.pdf", "sim"],
      [2, "Diapositivos", "Modelos de equilíbrio", RAIZ + "materiais/aula-02/Aula02-Modelos-de-equilibrio-diapositivos.pdf", "sim"],
      [2, "Apontamentos", "Modelos de equilíbrio e funções em economia", RAIZ + "materiais/aula-02/Aula02-Modelos-de-equilibrio-apontamentos.pdf", "sim"],
      [2, "Diapositivos", "Funções reais de variável real", RAIZ + "materiais/aula-02/Aula02-Funcoes-reais-diapositivos.pdf", "sim"],
      [2, "Apontamentos", "Funções reais de variável real", RAIZ + "materiais/aula-02/Aula02-Funcoes-reais-apontamentos.pdf", "sim"],
      [2, "Ficha", "Ficha 1 — Modelos de equilíbrio", RAIZ + "materiais/aula-02/Ficha01-Modelos-de-equilibrio.pdf", "sim"],
      [3, "Apontamentos", "Matrizes, determinantes e equilíbrio", RAIZ + "materiais/aula-03/Aula03-Algebra-linear-apontamentos.pdf", "sim"],
      [3, "Resolução", "Mercado de atum no Mindelo — enunciado e resolução", RAIZ + "materiais/aula-03/Exercicio-Mercado-Atum-Mindelo-resolucao.pdf", "sim"],
      [4, "Apontamentos", "Limites, continuidade e derivada", RAIZ + "materiais/aula-04/Aula04-Limites-continuidade-derivada-apontamentos.pdf", "sim"],
      [4, "Ficha", "Ficha 4 — Limites", RAIZ + "materiais/aula-04/Ficha04-Limites.pdf", "sim"]],
    Avaliacoes: [["id", "nome", "data", "hora", "local", "materia", "peso"],
      ["T1", "Teste 1", "", "", "Presencial ou online (a confirmar)", "Álgebra linear e modelos de equilíbrio; funções de várias variáveis", "25%"],
      ["T2", "Teste 2", "", "", "Presencial ou online (a confirmar)", "Otimização livre e condicionada; dinâmica", "25%"],
      ["PF", "Prova final", "", "", "A confirmar", "Toda a matéria (mínimo de 8 valores)", "40%"],
      ["PT", "Participação e trabalhos", "", "", "", "Fichas, quadro, mini-trabalho com software", "10%"]]
  };
  Object.keys(T).forEach(nome => {
    const sh = ss.getSheetByName(nome) || ss.insertSheet(nome);
    sh.clear();
    const d = T[nome];
    sh.getRange(1, 1, d.length, d[0].length).setNumberFormat("@").setValues(d);
    sh.getRange(1, 1, 1, d[0].length).setFontWeight("bold").setBackground("#14213d").setFontColor("#ffffff");
    sh.setFrozenRows(1);
    sh.autoResizeColumns(1, d[0].length);
  });
  const s1 = ss.getSheetByName("Sheet1") || ss.getSheetByName("Página1") || ss.getSheetByName("Folha1");
  if (s1 && ss.getSheets().length > 1) ss.deleteSheet(s1);
  limparCache();
}
