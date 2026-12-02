# Faísca — documento de continuidade (para outra IA ou para retomar mais tarde)

Dono do projeto: **Marco** (PT-PT; engenheiro de testes de hardware; Python/JS; já tem uma PWA de finanças no GitHub Pages + Supabase). Responder sempre em **português de Portugal**, direto e prático. Não gastar API paga: usa o plano Pro do Claude (Claude Code incluído).

## 1. Objetivo
App de microaprendizagem em português, tipo Deepstash, para trocar scroll inútil por aprendizagem: feed diário **finito** (10 ideias/dia) de cartões vindos de livros, modelos mentais, ciência, história e curiosidades; com biblioteca, revisão espaçada, áudio, "Saber mais", ilustrações SVG por ideia e Definições para gerir categorias.

## 2. Estado atual (tudo funcional)
**Versão A — artefacto no claude.ai** (completa, com IA): https://claude.ai/artifact/7nfqDUxzR756W2YXpcJQTK (slug `36f73b74-86bf-4b26-ab30-cef0d258da6a`). Publicada via ferramenta de artefactos (publish_files com base_version = última versão). Usa capacidades do Claude: `sample` (IA), `tts` (voz), `db`+`user` (sincronização). Só funciona dentro do claude.ai (desktop; no telemóvel o Marco não consegue instalar como app).

**Versão B — PWA instalável** (sem IA ao vivo): pasta `pwa/` (zip `faisca-pwa.zip`), para GitHub Pages, com sincronização via Supabase (tabela `faisca_state`, RLS por utilizador, login email+palavra-passe, API REST/GoTrue por `fetch`, sem SDK). Faz-se a partir do mesmo código com `build_pwa.py`. Ainda **não foi testada com o Supabase/GitHub reais** do Marco (só com um servidor simulado).

**Pipeline de conteúdo**: `pipeline/generate.py` + `pipeline/catalog.json` (57 entradas: livros, modelos mentais, temas). Gera ideias (4 por entrada, com campos t,b,p,s,q,a,x,d,r,m), verifica na web e escreve `ideias.json` (+ `rejeitadas.json`). Usa o **Claude Code** (`claude -p`, plano do Marco, sem API). Retoma (pasta `cache/`), `--limit`, `--batch N`, `--no-verify`. **Nunca foi corrido com o Claude real** (o sandbox não tinha sessão); foi testado com um `claude` simulado.

## 3. Ficheiros (pasta de trabalho `faisca/`)
- `head.html` — CSS + HTML estático (header, vistas, Definições, nav, sheet); termina com `<script>{`.
- `index.prev.html` — **fonte dos dados**: linhas `const K=…` até `C.forEach(c=>{if(X[…` (52 ideias iniciais escritas à mão em `C`, contexto em `X`, categorias base em `K`). Nunca editar o `index.html` diretamente.
- `art.js` — sistema de ilustrações SVG (`MOT` motivos, mapa `ART` id→motivo, função `art(c)`).
- `logic.full.js` — **toda a lógica atual** (inclui o conteúdo de `settings.js`). `logic.js` e `settings.js` são antigos: ignorar.
- `build_pwa.py`, `pwa-src/` (shim.js do Supabase, sw.js, supabase.sql), `icon.svg`, `pwa/` (saída), `pipeline/`.
- **Montar o artefacto**:
  `S=$(grep -n "^const K=" index.prev.html|cut -d: -f1); E=$(grep -n "C.forEach(c=>{if(X\[" index.prev.html|cut -d: -f1); { cat head.html; sed -n "${S},${E}p" index.prev.html; cat art.js logic.full.js; printf '}\n</script>\n</body>\n</html>\n'; } > index.html`
  depois `node --check` do script, e `python3 build_pwa.py` para a PWA (lê `ideias.json` se existir; gera `pwa/`).
- Testes: Playwright (python) com `/usr/bin/google-chrome` e um `window.claude` simulado.

## 4. Conceitos técnicos importantes
- Restrições do artefacto: CSP sem imagens/`fetch` remotos (só SVG inline e data URIs; Google Fonts permitido). Capacidades declaradas: sample, tts, db, user. Estado em `localStorage "faisca"` + doc `data/users/<id>/state` com `{s: JSON}`.
- Estado `S`: saved, seen, known, deep, streak, day, feed, t, **off** (categorias desligadas), **cats** (categorias do utilizador), **gen** (ideias geradas/importadas). `applyCustom()` junta cats/gen a `K`/`C`/`byId`/`ART`.
- Repetição espaçada `GAPS=[1,3,7,16,35,90]`; feed `PER=10`; `build()` mistura categorias.
- Ideias geradas/importadas sem `ver:true` mostram o selo "IA · por verificar". Campo `d` (array de parágrafos) + `r` (leituras seguintes) = "Saber mais" **pré-gerado**, funciona sem IA; perguntas livres só com IA.
- Importar ideias: Definições → "Importar ideias" (JSON do pipeline); entra em `S.gen`. A PWA também carrega `content.js` (`window.FAISCA_CONTENT`) ao arrancar.
- `pwa-src/shim.js` imita `window.claude.use("db"|"user")` sobre o Supabase; `sample`/`tts` devolvem null (voz = Web Speech do telemóvel).
- Categorias novas têm hoje **ID aleatório** (`x…`).

## 5. Decisões do Marco / preferências
- Plano Pro, **sem custos de API**; está no limite semanal (revalida às 22h).
- Quer conteúdo gerado "em massa" e transferido para a app (ficheiros), e a app instalável (GitHub Pages + Supabase) como as finanças.
- Aprovou: **tornar as categorias legíveis e partilhadas entre app e script** — botão "Exportar categorias" (`categorias.json` com chave, nome, descrição), `generate.py` a ler esse ficheiro em vez do dicionário fixo (`CATS`), e chaves de categoria legíveis (ex.: `economia`) em vez de IDs aleatórios. **Implementado** (ver abaixo).
- Proposta mais recente do Marco (a avaliar/implementar): fluxo **design e funcionalidades → feitos no Claude (código) ; botão nas Definições para sincronizar o conteúdo com o Supabase ; PWA no GitHub Pages vai buscar o conteúdo automaticamente ao Supabase**. Ver secção 6.

## 6. Plano proposto para o fluxo de conteúdo
Limitação: o artefacto **não consegue chamar o Supabase** (CSP bloqueia `fetch` externo). Por isso:
1. Na app (artefacto): botão **"Exportar conteúdo"** → descarrega `conteudo.json` (categorias + ideias geradas/importadas + `ver`, `d`, `r`).
2. Um pequeno script no PC, `publicar.py` (login Supabase do Marco, REST `fetch`), envia esse JSON para uma tabela partilhada `faisca_content` (RLS: ler autenticado; escrever só o dono).
3. A PWA, ao arrancar (e botão "Sincronizar conteúdo"), lê `faisca_content` e junta ao catálogo (sem duplicar; guarda cache offline).
Alternativa mais simples: carregar o `conteudo.json` diretamente em Definições → Importar (já existe para ideias).
- O artefacto faz **parte** do que o `generate.py` faz: "Gerar 6 ideias" por categoria (um modelo, sem pesquisa web garantida, sem verificação, ideias ficam "por verificar"; falta pedir `d`/`r`). Para volume e verificação continuar a usar `generate.py` (Claude Code).
- **Uma só fonte de código**: manter o código no repositório e gerar tanto o artefacto como a PWA a partir dele, para as duas versões não divergirem.

## 6b. Implementado a 2026-12-02 (depois do plano acima)
- Categorias novas têm chave legível (slug do nome, ex.: `saude-bem-estar`); as antigas `x…` mantêm-se.
- Definições → "Levar conteúdo para a app instalável": descarregar/copiar `conteudo.json` (`{v,cats,ideas}`, ideias com `ver`,`d`,`r`) e `categorias.json` (`[{k,n,d}]`). "Importar ideias" aceita array (pipeline) ou o objeto do `conteudo.json` (cria também as categorias em falta).
- `pipeline/generate.py --motor copilot [--modelo X]` usa o GitHub Copilot CLI (`copilot -p`, sem shell nem escrita; URLs só na verificação) em vez do Claude Code; por omissão usa o `claude` se existir, senão o `copilot`. Ainda não testado com o Copilot real.
- `pipeline/generate.py` lê `categorias.json` ao lado do script (senão as 5 de origem) e falha com mensagem clara se o catálogo usar uma chave desconhecida.
- `pipeline/publicar.py conteudo.json [ideias.json]` → login Supabase (email/palavra-passe) → upsert na tabela `faisca_content` (`user_id`, `content jsonb`; RLS por utilizador). Usa só a biblioteca padrão.
- PWA: capacidade `content` no shim; ao abrir (após o login) e no botão "Sincronizar conteúdo" lê `faisca_content`, junta categorias (marcadas `remote`, não apagáveis) e ideias ao catálogo (sem as guardar no estado) e guarda cache em `localStorage "faisca-content"` para offline. `supabase.sql` cria as duas tabelas.
- "Gerar 6 ideias" no artefacto já pede `d` e `r`.
- Testado só com Supabase e Claude simulados (servidor local); falta testar com o Supabase/GitHub Pages reais e `generate.py` com o Claude Code real.

## 7. Próximos passos (por ordem)
1. (feito: ver 6b)
4. Correr `generate.py --limit 2` no PC do Marco com o Claude Code real; afinar tom e qualidade; depois `--batch 5/10` por sessão.
5. Verificar os 52 cartões escritos à mão (ex.: Buffett 96%, altura do Napoleão) com o mesmo verificador.
6. Testar a PWA com o Supabase e o GitHub Pages reais (README em `pwa/LEIA-ME.md`).
7. Mais motivos de ilustração (as ideias novas reutilizam os 51 existentes ou "livro").

## 8. Armadilhas
- Não editar `index.html`/`pwa/index.html` à mão: são gerados.
- O artefacto publica-se com `base_version` = versão atual (ver `get_artifact`).
- Chaves/URL do Supabase vão no `pwa/config.js` (a chave anon é pública; a proteção é a RLS). Nunca pôr chaves secretas no repositório.
- Idioma: PT-PT, nunca PT-BR.
