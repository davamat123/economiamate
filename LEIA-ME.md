# Site da UC Economia Matemática — guia do professor

O site é uma página estática (HTML + CSS + JS), alojada **gratuitamente no GitHub Pages**.
Os alunos só precisam do link — não há contas nem palavras-passe.

```
index.html            ← a página (não é preciso mexer)
assets/               ← estilo e lógica (não é preciso mexer)
dados/curso.js        ← O CONTEÚDO: aulas, materiais, avisos, datas de provas
materiais/aula-NN/    ← os PDFs de cada aula
materiais/geral/      ← programa e documentos gerais
apps-script/Codigo.gs ← (opcional) painel na Folha Google
```

---

## A. Publicar no GitHub Pages (uma vez, ~10 min)

1. Crie conta em <https://github.com> (se ainda não tiver).
2. **New repository** → nome `economia-matematica` → **Public** → *Create repository*.
3. Na página do repositório: **Add file → Upload files** → arraste **o conteúdo** desta pasta
   (index.html, assets, dados, materiais…) → *Commit changes*.
4. **Settings → Pages** → *Source*: **Deploy from a branch** → Branch **main** / pasta **/(root)** → *Save*.
5. Ao fim de 1–2 minutos o site fica em
   `https://SEU-UTILIZADOR.github.io/economia-matematica/` — é este o link a dar aos alunos.

> Alternativa sem linha de comandos e mais confortável: instale o **GitHub Desktop**,
> clone o repositório para o computador e passa a trabalhar numa pasta normal; no fim clica em *Commit* e *Push*.

---

## Rotina a cada aula (≈ 3 minutos)

1. Coloque os PDFs em `materiais/aula-05/` (nomes sem espaços nem acentos, ex.: `Aula05-Funcoes-varias-variaveis.pdf`).
2. Abra `dados/curso.js` e copie um bloco de aula, mudando os dados:

```js
{
  n: 5, data: "2026-12-14",
  titulo: "Funções de várias variáveis",
  resumo: "Derivadas parciais, elasticidades parciais…",
  tarefa: "Resolver a Ficha 5.",
  materiais: [
    { tipo: "Diapositivos", titulo: "Funções de várias variáveis", ficheiro: "materiais/aula-05/Aula05-diapositivos.pdf" },
    { tipo: "Ficha",        titulo: "Ficha 5",                    ficheiro: "materiais/aula-05/Ficha05.pdf" }
  ]
},
```

3. (Opcional) acrescente um aviso no topo da lista `avisos`.
4. Envie para o GitHub (*Upload files* ou *Commit + Push*). O site atualiza em 1–2 min.

**Tipos de material reconhecidos** (cada um tem a sua cor e filtro): `Diapositivos`, `Apontamentos`, `Ficha`, `Resolução`.
Pode usar outros (`Código`, `Dados`…) — aparecem a cinzento.

**Datas de provas:** preencha `data` (e `hora`) em `avaliacoes`. Enquanto estiver vazio, o site mostra “a confirmar”.
Quando houver data, aparece a contagem decrescente e o botão para os alunos adicionarem ao calendário.

**Anunciar a próxima aula antes de ter materiais:** crie a aula com data futura e `materiais: []` — aparece como “Em breve”.

**Publicar a resolução mais tarde:** acrescente a linha `{ tipo: "Resolução", … }` só quando quiser.
Atenção: um PDF que está no repositório pode ser descarregado por quem souber o link, mesmo com `visivel: false`.
Por isso a *Ficha do Professor (com resoluções)* **não** foi incluída no site.

---

## B. (Opcional) Painel na Folha Google + Apps Script

Útil se quiser atualizar **avisos e datas de provas a partir do telemóvel**, sem tocar no GitHub,
ou largar os PDFs numa pasta do Google Drive e eles aparecerem sozinhos.

1. Crie uma Folha Google → **Extensões → Apps Script** → cole `apps-script/Codigo.gs` → guarde.
2. Escolha a função `configurarFolha` → **Executar** (autorize). Ficam criados os separadores
   *Avisos, Aulas, Materiais, Avaliacoes* já preenchidos.
   Antes de executar, ponha em `RAIZ` o endereço do seu site GitHub (para os PDFs atuais continuarem a funcionar).
3. **Implementar → Nova implementação → Aplicação Web** · Executar como **Eu** · Acesso **Qualquer pessoa** → copie o URL `/exec`.
4. Em `dados/curso.js` ponha esse URL em `APPS_SCRIPT_URL` e envie para o GitHub (só esta vez).

A partir daí, o que escrever na folha aparece no site (até 5 min de atraso).
Se a folha falhar, o site usa automaticamente o `curso.js` como reserva.

**Drive automático:** crie no Drive uma pasta com subpastas `Aula 05`, `Aula 06`…, copie o ID da pasta-mãe
para `PASTA_DRIVE_ID` no script e volte a implementar (*Gerir implementações → editar → Nova versão*).
Basta a aula existir no separador *Aulas*; tudo o que largar na subpasta aparece no site, e o tipo é
adivinhado pelo nome (`ficha`, `resolucao`, `apresentacao`, `apontamentos`). Ficheiros com “professor”
no nome são ignorados. Se a conta institucional não permitir partilha pública, partilhe a pasta manualmente
com “Qualquer pessoa com o link”.

---

## Notas

* **Direitos de autor:** os livros da bibliografia aparecem só como referência. Não publique PDFs de manuais
  ou livros (Chiang, Simon & Blume, Sydsæter, manuais do secundário…) num site público — seria distribuição
  de obras protegidas. Para leituras, indique a biblioteca da UNICV ou partilhe excertos pelo Teams (acesso restrito à turma).
* **Limites do GitHub Pages:** cada ficheiro até 100 MB, site até ~1 GB — sobra muito para PDFs de aulas.
* **Privacidade:** o site é público. Não publique notas com nomes de alunos; use o Teams/Moodle para isso.
