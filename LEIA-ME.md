# Faísca (app instalável)

## 1. Supabase (5 min)
1. Abre o teu projeto Supabase (pode ser o das finanças) > **SQL Editor** > cola o conteúdo de `supabase.sql` > **Run**.
2. **Authentication > Providers > Email**: confirma que está ativo. Para entrares logo, sem email de confirmação, desativa "Confirm email" (opcional).
3. **Project Settings > API**: copia o *Project URL* e a chave *anon public*.
4. Abre `config.js` e cola os dois valores. (A chave anon é pública por desenho; quem protege os dados é a regra por utilizador criada no passo 1.)

## 2. GitHub Pages
1. Cria um repositório (ex.: `faisca`) e põe lá **o conteúdo desta pasta** na raiz (index.html, sw.js, etc.).
2. **Settings > Pages > Deploy from a branch > main / (root)**.
3. Passado um minuto a app abre em `https://O_TEU_UTILIZADOR.github.io/faisca/`.

## 3. Instalar no telemóvel
- **iPhone (Safari):** Partilhar > Adicionar ao ecrã principal.
- **Android (Chrome):** menu ⋮ > Instalar app.
Na primeira abertura entra com email e palavra-passe (ou "Criar conta").

## Fluxo de conteúdo (recomendado)
1. No claude.ai (versão com IA): cria categorias e gera ideias. Em Definições > "Levar conteúdo para a app instalável", descarrega o `conteudo.json`.
2. No PC: `python publicar.py conteudo.json` (ficheiro `publicar.py` na pasta `pipeline/`; usa o `config.js` desta pasta). Pode juntar o `ideias.json` do gerador: `python publicar.py conteudo.json ideias.json`.
3. Na app instalável: Definições > **Sincronizar conteúdo** (também sincroniza sozinha ao abrir).
O `supabase.sql` já cria as duas tabelas necessárias (`faisca_state` e `faisca_content`); se já o correste antes, corre-o outra vez, é seguro.

## Outras formas de atualizar conteúdo
- **Mais simples:** Definições > Importar ideias > escolhe o `ideias.json`. Fica guardado na tua conta e sincroniza.
- **Para todos os dispositivos de raiz:** corre `python atualizar_conteudo.py caminho/ideias.json` nesta pasta e faz push.

## Gerar ideias no PC (Claude ou Copilot)
Na pasta `fonte/pipeline/`: `python generate.py --limit 2` (usa o Claude Code se estiver instalado). Para usar o GitHub Copilot CLI: `python generate.py --motor copilot --limit 2` (opcional: `--modelo NOME`). Cada pedido gasta pedidos premium do Copilot. O resultado é o `ideias.json`.

## O que não existe aqui
Saber mais, sugestões de categorias e geração de ideias precisam do Claude e só funcionam na versão dentro do claude.ai. O áudio usa a voz do telemóvel.
