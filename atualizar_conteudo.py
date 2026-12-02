#!/usr/bin/env python3
"""Uso: python atualizar_conteudo.py caminho/para/ideias.json
Atualiza content.js (e a versão da cache em sw.js). Depois faz push desta pasta."""
import json, re, sys, time
from pathlib import Path
H = Path(__file__).parent
ideias = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
(H / "content.js").write_text("window.FAISCA_CONTENT=" + json.dumps(ideias, ensure_ascii=False) + ";\n", encoding="utf-8")
sw = (H / "sw.js").read_text(encoding="utf-8")
(H / "sw.js").write_text(re.sub(r'const V="faisca-[^"]*"', f'const V="faisca-{int(time.time())}"', sw, 1), encoding="utf-8")
print(f"{len(ideias)} ideias em content.js")
