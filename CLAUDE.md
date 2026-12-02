# Faísca — instruções para o Claude Code

App de microaprendizagem em português de Portugal (PT-PT, nunca PT-BR), tipo Deepstash. Dono: Marco. Lê `fonte/HANDOFF.md` para o contexto completo.

## Estrutura
- `fonte/` é o código-fonte: `head.html` (CSS + HTML), `dados.js` (52 ideias iniciais e categorias base), `art.js` (ilustrações SVG), `logic.js` (toda a lógica), `pwa-src/` (shim do Supabase, service worker, SQL), `pipeline/` (geração de conteúdo com o Claude Code).
- A raiz (`index.html`, `sw.js`, `content.js`, `shim.js`, `supabase.sql`) é **gerada**. Nunca a edites à mão. O `config.js` é do Marco (URL e chave anon do Supabase): não o alterar nem o substituir.
- Para montar: `python fonte/build.py` (também valida a sintaxe com `node --check`). Depois `git add -A && git commit && git push`; o GitHub Pages publica sozinho.
- `fonte/dist/index.html` é a versão completa (com IA) para o claude.ai. Essa publicação faz-se no claude.ai e não por aqui.

## Regras
- Uma só fonte de código para as duas versões. O que usa IA (`.ai`, capacidade `sample`) só aparece no claude.ai; a versão instalada não tem IA ao vivo.
- Não gastar API paga: a geração de conteúdo usa o Claude Code (`claude -p`) no plano do Marco, ou o GitHub Copilot CLI (`generate.py --motor copilot`).
- Sincronização: nunca marcar um estado vazio como mais recente que o da nuvem (já causou perda de dados).
- Responder em português de Portugal, direto e prático.
