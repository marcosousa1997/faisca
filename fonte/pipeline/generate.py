#!/usr/bin/env python3
"""Gera ideias para a Faísca a partir de catalog.json e verifica-as na web.

Uso:
  Requer o Claude Code (comando: claude) ou o GitHub Copilot CLI (comando: copilot), com sessão iniciada.
  Não usa a API nem chave: gasta o limite de uso do teu plano (Claude) ou os pedidos premium do Copilot.
  python generate.py                # gera + verifica tudo o que falta (usa o claude se existir, senão o copilot)
  python generate.py --motor copilot             # força o GitHub Copilot CLI
  python generate.py --motor copilot --modelo X  # escolhe o modelo do Copilot (por omissão, o predefinido)
  python generate.py --limit 5      # só as 5 primeiras entradas (teste)
  python generate.py --batch 10     # processa no máximo 10 entradas novas e pára
  python generate.py --no-verify    # só gera (as ideias ficam por verificar)

Categorias: lê o categorias.json (exportado na app, Definições) ao lado do script; sem ele usa as 5 de origem.
Resultado: ideias.json (importa na app: Definições > Importar ideias).
O progresso fica guardado em cache/, por isso podes interromper e continuar.
"""
import argparse, json, re, sys, hashlib, shutil, subprocess, tempfile
from pathlib import Path

MODEL = "sonnet"
HERE = Path(__file__).parent
CACHE = HERE / "cache"
CACHE.mkdir(exist_ok=True)
PER_ENTRY = 4
MOTIFS = ("stairs curve votes duo scales layers iceberg way control sun yes tray quad hello sprout range echo "
          "bounce hub loop gift window hourglass target pareto mail risks clock fence board quiz forget octo venus "
          "shark brain ray tower moon sleep castle link quake timeline bug hat helmet banana honey cubes nums book").split()
DEFAULT_CATS = {
    "liv": ("Livro", "Ideias de livros de não ficção"),
    "mod": ("Modelo mental", "Modelos mentais para pensar e decidir melhor"),
    "cie": ("Ciência", "Ciência explicada de forma simples"),
    "his": ("História", "Momentos e processos da história"),
    "cur": ("Curiosidade", "Factos curiosos e surpreendentes"),
}


def load_cats(path):
    """categorias.json (exportado na app: Definições > Levar conteúdo) ou, se não existir, as 5 de origem."""
    p = Path(path) if path else HERE / "categorias.json"
    if p.exists():
        arr = json.loads(p.read_text(encoding="utf-8"))
        return {c["k"]: (c.get("n") or c["k"], c.get("d") or "") for c in arr if c.get("k")}
    return dict(DEFAULT_CATS)


CATS = dict(DEFAULT_CATS)
CLAUDE = shutil.which("claude") or shutil.which("claude.cmd")
COPILOT = shutil.which("copilot") or shutil.which("copilot.cmd")
ENGINE = {"motor": "claude", "modelo": None}
WORK = tempfile.mkdtemp(prefix="faisca-")  # pasta vazia: o assistente não vê os teus ficheiros


class LimitReached(Exception):
    pass


def ask(prompt, web=False, max_tokens=None):
    if ENGINE["motor"] == "copilot":
        return ask_copilot(prompt, web)
    if not CLAUDE:
        sys.exit("Claude Code não encontrado. Instala-o e corre `claude` uma vez para iniciar sessão.")
    cmd = [CLAUDE, "-p", "--model", MODEL, "--no-session-persistence", "--output-format", "text"]
    cmd += ["--tools", "WebSearch", "--allowedTools", "WebSearch"] if web else ["--tools", ""]
    r = subprocess.run(cmd, input=prompt, capture_output=True, text=True, encoding="utf-8", cwd=WORK, timeout=600)
    out = (r.stdout or "") + (r.stderr or "")
    if re.search(r"authentication|not logged in|please run /login|invalid api key", out, re.I) and not r.stdout.strip():
        sys.exit("O Claude Code não tem sessão iniciada. Corre `claude`, faz login com a tua conta e tenta de novo.")
    if r.returncode != 0 or re.search(r"usage limit|rate limit|limit reached|resets? at", out, re.I) and "{" not in r.stdout and "[" not in r.stdout:
        raise LimitReached(out.strip()[:300])
    return r.stdout


def ask_copilot(prompt, web=False):
    if not COPILOT:
        sys.exit("GitHub Copilot CLI não encontrado. Instala-o (npm install -g @github/copilot) e corre `copilot` uma vez para iniciar sessão.")
    # Sem shell nem escrita de ficheiros; a web só é permitida na verificação.
    cmd = [COPILOT, "-s", "--no-color", "--no-custom-instructions", "--deny-tool", "shell", "--deny-tool", "write"]
    cmd += ["--allow-all-urls"] if web else ["--deny-tool", "url"]
    if ENGINE["modelo"]:
        cmd += ["--model", ENGINE["modelo"]]
    if COPILOT.lower().endswith((".cmd", ".bat")):
        # No Windows, um .cmd estraga argumentos com quebras de linha, aspas ou |: o pedido vai num ficheiro.
        (Path(WORK) / "pedido.txt").write_text(prompt, encoding="utf-8")
        cmd += ["-p", "Le o ficheiro pedido.txt desta pasta e cumpre exatamente o que ele pede. Responde so com o resultado pedido, sem comentarios."]
    else:
        cmd += ["-p", prompt]
    r = subprocess.run(cmd, stdin=subprocess.DEVNULL, capture_output=True, text=True, encoding="utf-8", cwd=WORK, timeout=900)
    out = (r.stdout or "") + (r.stderr or "")
    if re.search(r"not (authenticated|logged in)|please (log ?in|authenticate)|copilot login|/login|no (active )?copilot", out, re.I) and not r.stdout.strip():
        sys.exit("O Copilot CLI não tem sessão iniciada. Corre `copilot`, faz /login com a tua conta GitHub e tenta de novo.")
    if r.returncode != 0 or re.search(r"rate limit|quota|premium request|limit reached|exceeded", out, re.I) and "{" not in r.stdout and "[" not in r.stdout:
        raise LimitReached(out.strip()[:300])
    return r.stdout


def parse(text, opener):
    closer = "]" if opener == "[" else "}"
    a, b = text.find(opener), text.rfind(closer)
    if a < 0 or b < a:
        raise ValueError("sem JSON")
    return json.loads(text[a:b + 1])


def gen_prompt(e):
    what = f"o livro «{e['title']}», de {e['author']}" if e.get("author") else f"o tema «{e['title']}»"
    return f"""És o editor de uma app de microaprendizagem em português de Portugal (nunca do Brasil).
Cria {PER_ENTRY} ideias distintas sobre {what}, para a categoria «{CATS[e['k']][0]}»{(' (' + CATS[e['k']][1] + ')') if CATS[e['k']][1] else ''}.
Cada ideia é um objeto JSON com:
t: título afirmativo e curto (máx. 90 caracteres);
b: explicação em 2 a 4 frases curtas, escritas por palavras tuas;
p: «na prática», uma frase com uma ação concreta (ou null);
s: fonte ({'livro · autor' if e.get('author') else 'área do conhecimento'});
q: pergunta de revisão; a: resposta curta;
x: contexto extra num parágrafo, para factos que precisem de contexto (ou null);
d: «saber mais», 3 a 4 parágrafos curtos (2 a 3 frases cada) que aprofundam a ideia: origem ou contexto, nuances, limites ou críticas, e um exemplo;
r: 2 a 3 sugestões «para continuar» (livros, autores ou temas reais para explorar a seguir), cada uma numa frase curta;
m: motivo de ilustração, um destes: {', '.join(MOTIFS)}.
Regras: só ideias bem estabelecidas e verificáveis; nada de números, datas, estudos ou citações de que não tenhas certeza; sem copiar frases do livro.
Responde só com um array JSON."""


def verify_prompt(idea):
    return f"""Verifica esta ideia de uma app de aprendizagem. Pesquisa na web para confirmar os factos concretos
(nomes, datas, números, atribuições a livros e autores).
Ideia: {json.dumps(idea, ensure_ascii=False)}
Responde só com um objeto JSON: {{"ok": true|false, "problemas": "o que está errado, ou vazio", "corrigir": {{campos a substituir, se for pequeno e certo}}, "fonte": "URL que confirma"}}.
Marca ok=false se algum facto estiver errado, não se conseguir confirmar, ou a atribuição ao livro for duvidosa."""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--limit", type=int)
    ap.add_argument("--no-verify", action="store_true")
    ap.add_argument("--cats", help="caminho para o categorias.json (por omissão, o que estiver ao lado do script)")
    ap.add_argument("--batch", type=int, help="máximo de entradas novas por corrida")
    ap.add_argument("--motor", choices=("claude", "copilot"), help="assistente a usar (por omissão: claude se existir, senão copilot)")
    ap.add_argument("--modelo", help="modelo a usar (Claude: por omissão sonnet; Copilot: por omissão o predefinido)")
    args = ap.parse_args()
    ENGINE["motor"] = args.motor or ("claude" if CLAUDE or not COPILOT else "copilot")
    ENGINE["modelo"] = args.modelo
    if args.modelo and ENGINE["motor"] == "claude":
        global MODEL
        MODEL = args.modelo
    print(f"A usar: {ENGINE['motor']}" + (f" · modelo {args.modelo}" if args.modelo else ""), flush=True)
    CATS.clear()
    CATS.update(load_cats(args.cats))
    cat = [e for e in json.loads((HERE / "catalog.json").read_text(encoding="utf-8")) if not e.get("feito")][: args.limit]
    bad = sorted({e["k"] for e in cat if e["k"] not in CATS})
    if bad:
        sys.exit(f"Categorias desconhecidas no catalog.json: {', '.join(bad)}.\nDisponíveis: {', '.join(CATS)}.\nExporta o categorias.json na app (Definições) e põe-no ao lado do script.")
    out, rejected = [], []
    done = 0
    for n, e in enumerate(cat, 1):
        h = hashlib.md5((e["k"] + e["title"]).encode()).hexdigest()[:10]
        f = CACHE / f"{h}.json"
        if f.exists():
            res = json.loads(f.read_text(encoding="utf-8"))
        else:
            if args.batch is not None and done >= args.batch:
                continue
            print(f"[{n}/{len(cat)}] {e['title']}", flush=True)
            try:
                ideas = parse(ask(gen_prompt(e)), "[")
            except LimitReached as ex:
                print("\nLimite do plano atingido. Espera que reponha e volta a correr; o progresso está guardado.\n", ex, file=sys.stderr)
                break
            except Exception as ex:
                print("  falhou a geração:", ex, file=sys.stderr)
                continue
            res = {"ok": [], "rejected": []}
            limit = False
            for i, o in enumerate(ideas[:PER_ENTRY]):
                if not all(isinstance(o.get(x), str) and o[x].strip() for x in "tbqa"):
                    continue
                idea = {"id": f"p{h}{i}", "k": e["k"], "s": (o.get("s") or e["title"]).strip(),
                        "t": o["t"].strip(), "b": o["b"].strip(), "p": o.get("p") or None,
                        "q": o["q"].strip(), "a": o["a"].strip(), "x": o.get("x") or None,
                        "d": [t.strip() for t in o.get("d", []) if isinstance(t, str) and t.strip()] if isinstance(o.get("d"), list) else None,
                        "r": [t.strip() for t in o.get("r", []) if isinstance(t, str) and t.strip()] if isinstance(o.get("r"), list) else None,
                        "m": o.get("m") if o.get("m") in MOTIFS else "book"}
                if args.no_verify:
                    idea["ver"] = False
                    res["ok"].append(idea)
                    continue
                try:
                    v = parse(ask(verify_prompt(idea), web=True), "{")
                except LimitReached:
                    limit = True
                    break
                except Exception as ex:
                    idea["motivo"] = f"verificação falhou: {ex}"
                    res["rejected"].append(idea)
                    continue
                if v.get("ok"):
                    for k2, val in (v.get("corrigir") or {}).items():
                        if (k2 in ("t", "b", "p", "q", "a", "x") and isinstance(val, str)) or (k2 in ("d", "r") and isinstance(val, list)):
                            idea[k2] = val
                    idea["ver"] = True
                    idea["fonte"] = v.get("fonte", "")
                    res["ok"].append(idea)
                else:
                    idea["motivo"] = v.get("problemas", "")
                    res["rejected"].append(idea)
            if limit:
                print("\nLimite do plano atingido a meio de uma entrada. Volta a correr mais tarde.", file=sys.stderr)
                break
            done += 1
            if not args.no_verify or res["ok"]:
                f.write_text(json.dumps(res, ensure_ascii=False, indent=1), encoding="utf-8")
        out += res["ok"]
        rejected += res["rejected"]
    (HERE / "ideias.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    (HERE / "rejeitadas.json").write_text(json.dumps(rejected, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"\n{len(out)} ideias em ideias.json · {len(rejected)} rejeitadas (ver rejeitadas.json)")


if __name__ == "__main__":
    main()
