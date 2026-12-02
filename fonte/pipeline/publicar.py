#!/usr/bin/env python3
"""Envia o conteudo.json (exportado na app) para o teu Supabase, para a app instalável o buscar.

Uso:
  python publicar.py conteudo.json
  python publicar.py conteudo.json ideias.json    # junta também as ideias do generate.py

Lê o URL e a chave do config.js da PWA (procura em ./config.js e ../pwa/config.js).
Pede o email e a palavra-passe da tua conta Supabase (ou usa FAISCA_EMAIL / FAISCA_PASSWORD).
Só usa a biblioteca padrão do Python; não gasta IA nem API.
"""
import getpass, json, os, re, sys, urllib.request, urllib.error
from pathlib import Path

HERE = Path(__file__).parent


def config():
    for p in (HERE / "config.js", HERE.parent / "pwa" / "config.js", Path("config.js")):
        if p.exists():
            t = p.read_text(encoding="utf-8")
            u = re.search(r'url\s*:\s*"([^"]+)"', t)
            k = re.search(r'key\s*:\s*"([^"]+)"', t)
            if u and k and "COLA_AQUI" not in u.group(1) + k.group(1):
                return u.group(1).rstrip("/"), k.group(1)
    sys.exit("Não encontrei o URL/chave do Supabase. Preenche o config.js da PWA.")


def call(url, key, path, body=None, token=None, method="POST", extra=None):
    h = {"apikey": key, "Authorization": "Bearer " + (token or key), "Content-Type": "application/json"}
    h.update(extra or {})
    req = urllib.request.Request(url + path, data=json.dumps(body).encode() if body is not None else None, headers=h, method=method)
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            raw = r.read()
            return json.loads(raw) if raw else {}
    except urllib.error.HTTPError as e:
        sys.exit(f"Erro {e.code}: {e.read().decode(errors='replace')[:300]}")


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    cats, ideas = [], []
    for f in sys.argv[1:]:
        d = json.loads(Path(f).read_text(encoding="utf-8"))
        if isinstance(d, list):
            ideas += d
        else:
            cats += d.get("cats", [])
            ideas += d.get("ideas", [])
    seen, uniq = set(), []
    for o in ideas:
        key = (o.get("t") or "").strip().lower()
        if key and key not in seen:
            seen.add(key)
            uniq.append(o)
    url, key = config()
    email = os.environ.get("FAISCA_EMAIL") or input("Email Supabase: ")
    pw = os.environ.get("FAISCA_PASSWORD") or getpass.getpass("Palavra-passe: ")
    s = call(url, key, "/auth/v1/token?grant_type=password", {"email": email, "password": pw})
    call(url, key, "/rest/v1/faisca_content", {"user_id": s["user"]["id"], "content": {"v": 1, "cats": cats, "ideas": uniq}},
         token=s["access_token"], extra={"Prefer": "resolution=merge-duplicates,return=minimal"})
    print(f"Enviado: {len(cats)} categorias, {len(uniq)} ideias. Na app instalável: Definições > Sincronizar conteúdo.")


if __name__ == "__main__":
    main()
