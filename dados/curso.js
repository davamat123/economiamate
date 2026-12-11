/* =====================================================================
   CONTEÚDO DO SITE — é ESTE o ficheiro que se edita a cada aula.
   ---------------------------------------------------------------------
   • Datas no formato AAAA-MM-DD (ex.: "2026-12-14").
   • "ficheiro" pode ser um caminho no site (materiais/aula-05/x.pdf)
     ou um link completo (Google Drive, OneDrive, Teams...).
   • Para esconder algo sem o apagar: visivel: false
   • Se usar a Folha Google + Apps Script (ver LEIA-ME), preencha
     APPS_SCRIPT_URL: os dados da folha substituem os deste ficheiro.
   ===================================================================== */

window.CONFIG = {
  APPS_SCRIPT_URL: ""   // ex.: "https://script.google.com/macros/s/AKfy.../exec"
};

window.CURSO = {
  info: {
    uc: "Economia Matemática",
    curso: "Mestrado em Economia Aplicada",
    escola: "Escola de Negócios e Governação (ENG) · Universidade de Cabo Verde",
    anoLetivo: "2026/2027",
    semestre: "1.º ano · 1.º semestre · 8 ECTS · 38 h",
    regente: "João Felisberto Semedo, PhD",
    assistente: "João Dantas Gomes Vaz",
    regime: "Híbrido — Ed. 7, Sala 204 e Microsoft Teams",
    contacto: "",          // ex.: "dantas.vaz@unicv.edu.cv"
    linkTeams: ""          // link da equipa/reunião Teams, se quiser mostrar
  },

  /* ---------- AVISOS (o mais recente aparece primeiro) ---------- */
  avisos: [
    {
      data: "2026-12-05",
      titulo: "Materiais da Aula 4 disponíveis",
      texto: "Apontamentos sobre limites, continuidade e derivada, e a Ficha 4. Resolvam a Parte A antes da próxima sessão.",
      fixo: false
    },
    {
      data: "2026-11-23",
      titulo: "Bem-vindos à Economia Matemática",
      texto: "Façam a ficha de diagnóstico do documento de Pré-requisitos, revejam as secções em que erraram e resolvam a Ficha de exercícios.",
      fixo: false
    }
  ],

  /* ---------- AVALIAÇÕES ---------- */
  avaliacoes: [
    { id: "T1", nome: "Teste 1", data: "", hora: "", local: "Presencial ou online (a confirmar)",
      materia: "Álgebra linear e modelos de equilíbrio; funções de várias variáveis", peso: "25%" },
    { id: "T2", nome: "Teste 2", data: "", hora: "", local: "Presencial ou online (a confirmar)",
      materia: "Otimização livre e condicionada; dinâmica", peso: "25%" },
    { id: "PF", nome: "Prova final", data: "", hora: "", local: "A confirmar",
      materia: "Toda a matéria (mínimo de 8 valores)", peso: "40%" },
    { id: "PT", nome: "Participação e trabalhos", data: "", hora: "", local: "",
      materia: "Fichas, quadro, mini-trabalho com software", peso: "10%" }
  ],

  /* ---------- AULAS (acrescente uma entrada nova a cada sessão) ---------- */
  aulas: [
    {
      n: 1, data: "2026-11-23",
      titulo: "Apresentação da UC e pré-requisitos",
      resumo: "Objetivos, conteúdos, avaliação e funcionamento híbrido. Revisão: lógica, conjuntos, álgebra, equações, desigualdades, somatórios, percentagens e funções.",
      tarefa: "Ficha de diagnóstico (última secção dos Pré-requisitos) e Ficha de exercícios.",
      materiais: [
        { tipo: "Diapositivos",  titulo: "Pré-requisitos — apresentação", ficheiro: "materiais/aula-01/Aula01-Pre-requisitos-diapositivos.pdf" },
        { tipo: "Apontamentos",  titulo: "Pré-requisitos — documento de revisão", ficheiro: "materiais/aula-01/Aula01-Pre-requisitos-apontamentos.pdf" }
      ]
    },
    {
      n: 2, data: "2026-11-24",
      titulo: "Modelos de equilíbrio e funções em economia",
      resumo: "O que é um modelo; ponto comum de duas funções; sistemas 2×2; mercado de um bem; estática comparativa; imposto; modelo keynesiano. Revisão de funções reais de variável real.",
      tarefa: "Resolver a Ficha 1.",
      materiais: [
        { tipo: "Diapositivos", titulo: "Modelos de equilíbrio", ficheiro: "materiais/aula-02/Aula02-Modelos-de-equilibrio-diapositivos.pdf" },
        { tipo: "Apontamentos", titulo: "Modelos de equilíbrio e funções em economia", ficheiro: "materiais/aula-02/Aula02-Modelos-de-equilibrio-apontamentos.pdf" },
        { tipo: "Diapositivos", titulo: "Funções reais de variável real", ficheiro: "materiais/aula-02/Aula02-Funcoes-reais-diapositivos.pdf" },
        { tipo: "Apontamentos", titulo: "Funções reais de variável real", ficheiro: "materiais/aula-02/Aula02-Funcoes-reais-apontamentos.pdf" },
        { tipo: "Ficha",        titulo: "Ficha 1 — Modelos de equilíbrio", ficheiro: "materiais/aula-02/Ficha01-Modelos-de-equilibrio.pdf" }
        // Quando quiser publicar a resolução:
        // { tipo: "Resolução", titulo: "Ficha 1 — resolução", ficheiro: "materiais/aula-02/Ficha01-resolucao.pdf" }
      ]
    },
    {
      n: 3, data: "2026-11-30",
      titulo: "Álgebra linear mínima: matrizes, determinantes e equilíbrio",
      resumo: "Matrizes e vetores, operações, sistemas na forma matricial, determinante, inversa e regra de Cramer. Aplicação: o mercado de atum fresco no Mindelo.",
      tarefa: "Exercícios de revisão dos apontamentos.",
      materiais: [
        { tipo: "Apontamentos", titulo: "Matrizes, determinantes e equilíbrio", ficheiro: "materiais/aula-03/Aula03-Algebra-linear-apontamentos.pdf" },
        { tipo: "Resolução",    titulo: "Mercado de atum no Mindelo — enunciado e resolução", ficheiro: "materiais/aula-03/Exercicio-Mercado-Atum-Mindelo-resolucao.pdf" }
      ]
    },
    {
      n: 4, data: "2026-12-05",
      titulo: "Limites, continuidade e o conceito de derivada",
      resumo: "A ideia de limite, cálculo de limites, limites no infinito, continuidade e existência de equilíbrio, derivada como limite e custo marginal.",
      tarefa: "Resolver a Ficha 4.",
      materiais: [
        { tipo: "Apontamentos", titulo: "Limites, continuidade e derivada", ficheiro: "materiais/aula-04/Aula04-Limites-continuidade-derivada-apontamentos.pdf" },
        { tipo: "Ficha",        titulo: "Ficha 4 — Limites", ficheiro: "materiais/aula-04/Ficha04-Limites.pdf" }
      ]
    }
  ],

  /* ---------- PLANO DAS SESSÕES (do programa) ---------- */
  plano: [
    { sessoes: "0",       tema: "Pré-requisitos (com Ficha de exercícios)" },
    { sessoes: "1",       tema: "Introdução à Economia Matemática e modelos económicos" },
    { sessoes: "2 a 4",   tema: "Álgebra linear e modelos de equilíbrio" },
    { sessoes: "4 a 6",   tema: "Funções de várias variáveis e estática comparativa" },
    { sessoes: "7 e 8",   tema: "Otimização livre" },
    { sessoes: "9 a 11",  tema: "Otimização condicionada (Lagrange, Kuhn-Tucker)" },
    { sessoes: "11 e 12", tema: "Introdução à dinâmica económica" },
    { sessoes: "7 e 13",  tema: "Testes T1 e T2" },
    { sessoes: "Bónus",   tema: "Seminário: otimização de carteiras — teoria de Markowitz" }
  ],

  /* ---------- DOCUMENTOS GERAIS ---------- */
  documentos: [
    { tipo: "Programa", titulo: "Apresentação da UC e programa", ficheiro: "materiais/geral/Programa-Economia-Matematica.pdf" }
  ],

  /* ---------- BIBLIOGRAFIA (só referências; não publicar PDFs de livros) ---------- */
  bibliografia: {
    principal: [
      "Knut Sydsæter et al. <i>Essential Mathematics for Economic Analysis</i>. 6.ª ed. Harlow: Pearson, 2021.",
      "Alpha C. Chiang e Kevin Wainwright. <i>Matemática para Economistas</i>. Trad. da 4.ª ed. Rio de Janeiro: Elsevier/Campus, 2006.",
      "Carl P. Simon e Lawrence Blume. <i>Matemática para Economistas</i>. Porto Alegre: Bookman, 2004."
    ],
    complementar: [
      "Alpha C. Chiang e Kevin Wainwright. <i>Fundamental Methods of Mathematical Economics</i>. 4.ª ed. McGraw-Hill/Irwin, 2005.",
      "Knut Sydsæter et al. <i>Further Mathematics for Economic Analysis</i>. Harlow: Pearson, 2005.",
      "Michael Hoy et al. <i>Mathematics for Economics</i>. 2.ª ed. MIT Press, 2001.",
      "Mike Rosser e Piotr Lis. <i>Basic Mathematics for Economists</i>. 3.ª ed. Routledge, 2016.",
      "James Bergin. <i>Mathematics for Economists with Applications</i>. Routledge, 2015.",
      "Guoqiang Tian. <i>Lecture Notes for Mathematical Economics (ECON 460/660)</i>. Texas A&amp;M University, 2026.",
      "Cuong Le Van e Ngoc-Sang Pham. <i>Lecture Notes: Mathematics for Economics</i>. HAL, halshs-03328380, 2021.",
      "Boris Demidovitch (ed.). <i>Problemas e Exercícios de Análise Matemática</i>. Moscovo: Mir, 1987.",
      "Tamara Todorova. <i>Problem Book to Accompany Mathematics for Economists</i>. Wiley, 2010."
    ]
  }
};
