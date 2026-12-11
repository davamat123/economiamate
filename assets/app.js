/* Lógica do site — normalmente não é preciso mexer aqui.
   O conteúdo está em dados/curso.js (ou na Folha Google, se configurada). */
(function () {
  "use strict";
  const FUSO = "Atlantic/Cape_Verde";
  const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  const DIAS = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
  const $ = (s) => document.querySelector(s);

  const hoje = (() => {
    try { return new Intl.DateTimeFormat("en-CA", { timeZone: FUSO }).format(new Date()); }
    catch (e) { return new Date().toISOString().slice(0, 10); }
  })();

  function el(tag, attrs, ...filhos) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === "class") n.className = v;
      else if (k === "html") n.innerHTML = v;
      else n.setAttribute(k, v);
    }
    for (const f of filhos.flat()) if (f != null && f !== "") n.append(f.nodeType ? f : String(f));
    return n;
  }
  const valida = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d || "");
  function parteData(d) { const [a, m, dd] = d.split("-").map(Number); return new Date(Date.UTC(a, m - 1, dd)); }
  function fmtData(d, comDia) {
    if (!valida(d)) return "a confirmar";
    const x = parteData(d);
    const s = `${x.getUTCDate()} ${MESES[x.getUTCMonth()]} ${x.getUTCFullYear()}`;
    return comDia ? `${DIAS[x.getUTCDay()]}, ${s}` : s;
  }
  function diasAte(d) { return Math.round((parteData(d) - parteData(hoje)) / 864e5); }
  function contagem(d) {
    if (!valida(d)) return { txt: "Data a confirmar", tbc: true };
    const n = diasAte(d);
    if (n === 0) return { txt: "Hoje" };
    if (n === 1) return { txt: "Amanhã" };
    if (n > 1) return { txt: `Daqui a ${n} dias · ${fmtData(d, true)}` };
    return { txt: `Realizado · ${fmtData(d)}` };
  }
  const visivel = (x) => x && x.visivel !== false && String(x.visivel).toLowerCase() !== "false" && String(x.visivel).toLowerCase() !== "não";

  /* ---------------- carregar dados ---------------- */
  async function carregar() {
    const base = window.CURSO || {};
    const url = (window.CONFIG || {}).APPS_SCRIPT_URL;
    if (!url) return base;
    try {
      const r = await fetch(url, { cache: "no-store" });
      const remoto = await r.json();
      if (remoto && !remoto.erro) {
        const out = Object.assign({}, base);
        for (const k of ["aulas", "avisos", "avaliacoes", "documentos"]) {
          if (Array.isArray(remoto[k]) && remoto[k].length) out[k] = remoto[k];
        }
        if (remoto.info) out.info = Object.assign({}, base.info, remoto.info);
        return out;
      }
    } catch (e) { console.warn("Folha Google indisponível; a usar dados locais.", e); }
    return base;
  }

  /* ---------------- render ---------------- */
  function cabecalho(c) {
    const i = c.info || {};
    document.title = `${i.uc || "Economia Matemática"} · ${i.curso || ""}`;
    $("#uc-ano").textContent = `Ano letivo ${i.anoLetivo || ""}`;
    $("#uc-curso").textContent = i.curso || "";
    $("#uc-escola").textContent = i.escola || "";
    const linhas = [
      ["Regente", i.regente], ["Assistente", i.assistente], ["Regime", i.regime], ["Carga", i.semestre]
    ];
    if (i.contacto) linhas.push(["Contacto", el("a", { href: "mailto:" + i.contacto }, i.contacto)]);
    if (i.linkTeams) linhas.push(["Online", el("a", { href: i.linkTeams, target: "_blank", rel: "noopener" }, "Entrar no Teams")]);
    const dl = $("#ficha-uc");
    linhas.filter((l) => l[1]).forEach(([k, v]) => { dl.append(el("dt", {}, k), el("dd", {}, v)); });
    $("#rodape").append(
      el("p", {}, `${i.uc} · ${i.curso} · ${i.escola}`),
      el("p", {}, `Última atualização dos dados: ${fmtData(ultimaData(c))}.`)
    );
  }
  function ultimaData(c) {
    const ds = [...(c.avisos || []).map((a) => a.data), ...(c.aulas || []).filter((a) => valida(a.data) && a.data <= hoje).map((a) => a.data)].filter(valida).sort();
    return ds[ds.length - 1] || hoje;
  }

  function proximo(c) {
    const box = $("#proximo");
    box.append(el("h3", {}, "Em destaque"));
    const futAulas = (c.aulas || []).filter((a) => valida(a.data) && a.data >= hoje).sort((a, b) => a.data.localeCompare(b.data));
    const passadas = (c.aulas || []).filter((a) => !valida(a.data) || a.data < hoje).sort((a, b) => (b.n || 0) - (a.n || 0));
    const provas = (c.avaliacoes || []).filter((a) => a.id !== "PT");
    const proxProva = provas.filter((a) => valida(a.data) && a.data >= hoje).sort((a, b) => a.data.localeCompare(b.data))[0]
      || provas.find((a) => !valida(a.data));
    function item(rot, tit, d, extra) {
      const k = contagem(d);
      return el("div", { class: "prox-item" }, el("div", { class: "prox-rot" }, rot), el("div", { class: "prox-tit" }, tit),
        el("div", { class: "prox-cont" + (k.tbc ? " tbc" : "") }, k.txt), extra || "");
    }
    if (futAulas[0]) box.append(item(`Próxima aula · Sessão ${futAulas[0].n}`, futAulas[0].titulo, futAulas[0].data));
    if (proxProva) box.append(item("Próxima avaliação", proxProva.nome, proxProva.data, proxProva.materia ? el("div", { class: "prox-rot" }, proxProva.materia) : ""));
    if (passadas[0]) box.append(el("div", { class: "prox-item" }, el("div", { class: "prox-rot" }, "Última aula"),
      el("div", { class: "prox-tit" }, el("a", { href: "#aula-" + passadas[0].n }, `Sessão ${passadas[0].n}: ${passadas[0].titulo}`))));
  }

  function avisos(c) {
    const lista = (c.avisos || []).filter(visivel).sort((a, b) => {
      const fa = a.fixo === true || String(a.fixo).toLowerCase() === "sim", fb = b.fixo === true || String(b.fixo).toLowerCase() === "sim";
      return fa !== fb ? (fa ? -1 : 1) : String(b.data).localeCompare(String(a.data));
    }).slice(0, 5);
    if (!lista.length) { $("#avisos-sec").hidden = true; return; }
    lista.forEach((a) => {
      const novo = valida(a.data) && diasAte(a.data) >= -7;
      $("#avisos").append(el("article", { class: "aviso" + (novo ? " novo" : "") },
        el("span", { class: "ad" }, fmtData(a.data, true)), el("b", {}, a.titulo || ""), a.texto ? el("p", {}, a.texto) : ""));
    });
  }

  let filtroTipo = "Todos";
  function aulas(c) {
    const cont = $("#lista-aulas");
    const lista = (c.aulas || []).filter(visivel).sort((a, b) => (b.n || 0) - (a.n || 0));
    const tipos = new Set();
    lista.forEach((a) => (a.materiais || []).filter(visivel).forEach((m) => tipos.add(m.tipo || "Outro")));
    const chips = $("#chips");
    ["Todos", ...["Diapositivos", "Apontamentos", "Ficha", "Resolução"].filter((t) => tipos.has(t)),
      ...[...tipos].filter((t) => !["Diapositivos", "Apontamentos", "Ficha", "Resolução"].includes(t))].forEach((t) => {
      const b = el("button", { class: "chip", type: "button", "aria-pressed": t === filtroTipo ? "true" : "false" }, t);
      b.onclick = () => { filtroTipo = t; chips.querySelectorAll(".chip").forEach((x) => x.setAttribute("aria-pressed", x === b)); filtrar(); };
      chips.append(b);
    });

    lista.forEach((a) => {
      const futura = valida(a.data) && a.data > hoje;
      const mats = (a.materiais || []).filter(visivel);
      const ul = el("ul", { class: "mats" }, mats.map((m) => {
        const ext = /^https?:/i.test(m.ficheiro || "");
        return el("li", { class: "mat", "data-tipo": m.tipo || "Outro", "data-txt": `${m.titulo} ${m.tipo}`.toLowerCase() },
          el("a", { href: m.ficheiro, target: "_blank", rel: "noopener", download: ext ? null : "" },
            el("span", { class: "tag " + String(m.tipo || "Outro").split(" ")[0] }, m.tipo || "Outro"),
            el("span", { class: "mt" }, m.titulo || m.ficheiro),
            el("span", { class: "dl", "aria-hidden": "true" }, ext ? "↗" : "↓")));
      }));
      const art = el("article", { class: "aula", id: "aula-" + a.n, "data-txt": `${a.titulo} ${a.resumo || ""} sessão ${a.n}`.toLowerCase() },
        el("div", { class: "aula-num" }, el("span", {}, "Sessão"), el("b", {}, a.n), el("small", {}, fmtData(a.data))),
        el("div", { class: "aula-corpo" },
          el("h3", {}, a.titulo, futura ? el("small", { style: "font:600 12px var(--sans);color:var(--sol);margin-left:8px" }, "EM BREVE") : ""),
          a.resumo ? el("p", { class: "res" }, a.resumo) : "",
          a.tarefa ? el("p", { class: "tarefa" }, el("b", {}, "Tarefa: "), a.tarefa) : "",
          mats.length ? ul : el("p", { class: "vazio" }, futura ? "Os materiais serão publicados antes da aula." : "Sem materiais.")));
      cont.append(art);
    });
    $("#pesquisa").addEventListener("input", filtrar);
  }
  function filtrar() {
    const q = $("#pesquisa").value.trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "");
    let algum = false;
    document.querySelectorAll(".aula").forEach((art) => {
      const txtAula = norm(art.dataset.txt);
      let vis = 0;
      art.querySelectorAll(".mat").forEach((m) => {
        const ok = (filtroTipo === "Todos" || m.dataset.tipo === filtroTipo) && (!q || norm(m.dataset.txt).includes(q) || txtAula.includes(q));
        m.hidden = !ok; if (ok) vis++;
      });
      const semMats = !art.querySelector(".mat");
      const mostra = vis > 0 || (semMats && filtroTipo === "Todos" && (!q || txtAula.includes(q)));
      art.hidden = !mostra; if (mostra) algum = true;
    });
    $("#sem-resultados").hidden = algum;
  }

  function avaliacao(c) {
    (c.avaliacoes || []).forEach((a) => {
      const temData = valida(a.data);
      $("#avaliacoes").append(el("div", { class: "av" },
        el("span", { class: "peso" }, a.peso || ""), el("b", {}, `${a.nome}${a.id && a.id !== a.nome ? " (" + a.id + ")" : ""}`),
        a.id === "PT" ? "" : el("p", { class: "dt" + (temData ? "" : " tbc") }, temData ? `${fmtData(a.data, true)}${a.hora ? " · " + a.hora : ""}` : "Data a confirmar"),
        a.local ? el("p", {}, a.local) : "", a.materia ? el("p", {}, a.materia) : ""));
    });
  }

  function calendario(c) {
    const ev = [];
    (c.aulas || []).filter(visivel).forEach((a) => ev.push({ d: a.data, o: `Sessão ${a.n}`, det: a.titulo, prova: false }));
    (c.avaliacoes || []).filter((a) => a.id !== "PT").forEach((a) => ev.push({ d: a.data, o: a.nome, det: [a.hora, a.local, a.materia].filter(Boolean).join(" · "), prova: true }));
    ev.sort((x, y) => (valida(x.d) ? x.d : "9999") .localeCompare(valida(y.d) ? y.d : "9999"));
    ev.forEach((e) => $("#cal-corpo").append(el("tr", { class: (e.prova ? "prova " : "") + (valida(e.d) && e.d < hoje ? "passado" : "") },
      el("td", {}, fmtData(e.d, true)), el("td", {}, e.o), el("td", {}, e.det || ""))));

    $("#ics").addEventListener("click", (ev2) => {
      ev2.preventDefault();
      const com = (c.avaliacoes || []).filter((a) => valida(a.data));
      if (!com.length) { alert("Ainda não há datas de avaliação confirmadas."); return; }
      const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//UNICV//Economia Matematica//PT"];
      com.forEach((a) => {
        const d = a.data.replace(/-/g, "");
        const fim = new Date(parteData(a.data).getTime() + 864e5).toISOString().slice(0, 10).replace(/-/g, "");
        L.push("BEGIN:VEVENT", `UID:${a.id}-${d}@economia-matematica`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
          `DTSTART;VALUE=DATE:${d}`, `DTEND;VALUE=DATE:${fim}`, `SUMMARY:Economia Matemática — ${a.nome}`,
          `DESCRIPTION:${[a.hora, a.local, a.materia].filter(Boolean).join(" · ")}`, "END:VEVENT");
      });
      L.push("END:VCALENDAR");
      const a = el("a", { href: URL.createObjectURL(new Blob([L.join("\r\n")], { type: "text/calendar" })), download: "economia-matematica-avaliacoes.ics" });
      document.body.append(a); a.click(); a.remove();
    });
  }

  function programa(c) {
    (c.plano || []).forEach((p) => $("#plano").append(el("li", {}, el("span", { class: "s" }, `Sessão ${p.sessoes}`), el("span", {}, p.tema))));
    (c.documentos || []).filter(visivel).forEach((m) => $("#documentos").append(el("li", { class: "mat" },
      el("a", { href: m.ficheiro, target: "_blank", rel: "noopener" }, el("span", { class: "tag Programa" }, m.tipo || "Doc"), el("span", { class: "mt" }, m.titulo), el("span", { class: "dl" }, "↓")))));
    const b = c.bibliografia || {};
    (b.principal || []).forEach((t) => $("#bib-principal").append(el("li", { html: t })));
    (b.complementar || []).forEach((t) => $("#bib-comp").append(el("li", { html: t })));
  }

  carregar().then((c) => {
    cabecalho(c); proximo(c); avisos(c); aulas(c); avaliacao(c); calendario(c); programa(c);
  });
})();
