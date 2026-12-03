#!/usr/bin/env python3
"""Monta a app a partir dos ficheiros em fonte/ e escreve a versão publicável na raiz do repositório.

  python fonte/build.py

1. head.html + dados.js + art.js + logic.js  ->  fonte/dist/index.html  (versão completa para o claude.ai)
2. a mesma página + manifest, service worker, shim do Supabase e content.js  ->  raiz do repositório (GitHub Pages)

Nunca edites o index.html, o sw.js nem o content.js da raiz: são gerados. O config.js é teu e não é tocado.
Para acrescentar conteúdo: põe o ideias.json em fonte/ e volta a correr este script.
"""
import hashlib, json, re, subprocess, sys
from pathlib import Path

H = Path(__file__).parent
ROOT = H.parent
(H / "dist").mkdir(exist_ok=True)

# 1) montar a página
page = "".join((H / n).read_text(encoding="utf-8") for n in ("head.html", "dados.js", "art.js", "logic.js"))
page += "}\n</script>\n</body>\n</html>\n"
(H / "dist" / "index.html").write_text(page, encoding="utf-8")
js = re.findall(r"<script>(.*?)</script>", page, re.S)[-1]
tmp = H / "dist" / "_check.js"
tmp.write_text(js, encoding="utf-8")
r = subprocess.run(["node", "--check", str(tmp)], capture_output=True, text=True)
tmp.unlink()
if r.returncode:
    sys.exit("Erro de sintaxe no JavaScript:\n" + r.stderr)

# 2) versão instalável
ideias = H / "ideias.json"
content = json.loads(ideias.read_text(encoding="utf-8")) if ideias.exists() else None
if content is None and (ROOT / "content.js").exists():
    m = re.search(r"window\.FAISCA_CONTENT=(.*);\s*$", (ROOT / "content.js").read_text(encoding="utf-8"), re.S)
    content = json.loads(m.group(1)) if m else []
content = content or []
head = '''<meta name="theme-color" content="#d63a1b">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icons/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="icons/icon-180.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Faísca">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<style>@media (display-mode:standalone){html{background:var(--card)}html,body{height:100%}body{position:fixed;inset:0;height:auto}}
html.iosapp{background:var(--card);height:var(--app-h)}html.iosapp body{position:fixed;top:0;left:0;right:0;bottom:auto;height:var(--app-h)}</style>
<script>window.FAISCA_V="__PV__";addEventListener("DOMContentLoaded",function(){var w=document.querySelector("#settings .wrap");if(w){var p=document.createElement("p");p.className="note";p.textContent="Versão "+window.FAISCA_V;w.appendChild(p)}})</script>
<script>/* iPhone instalado com black-translucent: 100%/inset:0 ficam curtos na altura da barra de estado, deixando uma faixa por baixo da navegação */
(function(){var d=document.documentElement;if(!/iPhone|iPod/.test(navigator.userAgent)||!(navigator.standalone||matchMedia("(display-mode:standalone)").matches))return;
function f(){var s=screen,l=matchMedia("(orientation:landscape)").matches;d.style.setProperty("--app-h",(l?Math.min(s.width,s.height):Math.max(s.width,s.height))+"px");d.classList.add("iosapp")}
f();addEventListener("resize",f);addEventListener("orientationchange",function(){setTimeout(f,300)})})();</script>
<script src="config.js"></script>
<script src="content.js"></script>
<script src="shim.js"></script>
'''
assert "<title>Faísca</title>" in page
html = page.replace("<title>Faísca</title>", "<title>Faísca</title>\n" + head, 1)
html = html.replace("</body>", '<script>if("serviceWorker" in navigator)addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}))</script>\n</body>', 1)
(ROOT / "index.html").write_text(html, encoding="utf-8")
catf = H / "pipeline" / "categorias.json"
extra = []
if catf.exists():
    for c in json.loads(catf.read_text(encoding="utf-8")):
        if c.get("k") not in ("liv", "mod", "cie", "his", "cur") and c.get("c"):
            o = {"id": c["k"], "n": c["n"], "d": c.get("d", ""), "c": c["c"], "bg": c["bg"], "bgd": c["bgd"], "i": c.get("i", "cur")}
            if c.get("dark"): o["dark"] = True
            extra.append(o)
(ROOT / "content.js").write_text("window.FAISCA_CATS=" + json.dumps(extra, ensure_ascii=False) + ";\nwindow.FAISCA_CONTENT=" + json.dumps(content, ensure_ascii=False) + ";\n", encoding="utf-8")
shim = (H / "pwa-src" / "shim.js").read_text(encoding="utf-8")
(ROOT / "shim.js").write_text(shim, encoding="utf-8")
(ROOT / "supabase.sql").write_text((H / "pwa-src" / "supabase.sql").read_text(encoding="utf-8"), encoding="utf-8")
if not (ROOT / "config.js").exists():
    (ROOT / "config.js").write_text('window.FAISCA_CFG={\n  url:"COLA_AQUI_O_URL_DO_SUPABASE",\n  key:"COLA_AQUI_A_CHAVE_ANON"\n};\n', encoding="utf-8")
v = hashlib.md5((html + json.dumps(content) + json.dumps(extra) + shim).encode()).hexdigest()[:8]
(ROOT / "index.html").write_text(html.replace("__PV__", v), encoding="utf-8")
(ROOT / "sw.js").write_text((H / "pwa-src" / "sw.js").read_text(encoding="utf-8").replace("__V__", v), encoding="utf-8")
print(f"Pronto · {len(content)} ideias de conteúdo · versão {v}\nPublica com: git add -A && git commit -m \"...\" && git push")
