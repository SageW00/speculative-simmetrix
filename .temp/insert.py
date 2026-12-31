import json, subprocess, sys, os

PROJ = "/mnt/Windows/Copywriting/workshop/ws/simmetrix"
CLI = "/home/sagewoo/.local/share/webstudio-community-cli/node_modules/.bin/webstudio"
BODY = "5Loc9JqjJ3hais6Msctqi"
ENV = dict(os.environ)
ENV["PATH"] = "/home/sagewoo/.nvm/versions/node/v22.24.0/bin:" + ENV["PATH"]
ENV["NODE_EXTRA_CA_CERTS"] = "/home/sagewoo/webstudio-self-host/caddy-local-root.crt"

def ins(fname, parent, index, dry=False):
    frag = open(f"{PROJ}/.temp/{fname}").read()
    payload = {"parentInstanceId": parent, "fragment": frag, "insertIndex": index}
    if dry:
        payload["dryRun"] = True
    p = f"{PROJ}/.temp/{fname}.json"
    open(p, "w").write(json.dumps(payload))
    out = subprocess.run([CLI, "insert-fragment", "--input-file", p], capture_output=True, text=True, cwd=PROJ, env=ENV)
    txt = out.stdout; i = txt.find("{")
    try:
        d, _ = json.JSONDecoder().raw_decode(txt[i:])
        ok = d.get("ok"); roots = (d.get("data") or {}).get("rootInstanceIds")
        print(("DRY " if dry else "OK  ") + fname, ok, roots)
        return roots
    except Exception:
        print("FAIL", fname); print((out.stdout + out.stderr)[:2000]); sys.exit(1)

if __name__ == "__main__":
    dry = "--dry" in sys.argv
    # args after --dry: file:parent:index triples
    main_id = None
    for a in [x for x in sys.argv[1:] if not x.startswith("--")]:
        fname, parent, idx = a.split(":")
        if parent == "BODY":
            parent = BODY
        roots = ins(fname, parent, int(idx), dry)
        if fname == "00-main.jsx" and not dry:
            main_id = roots[0]
            print("main =", main_id)
