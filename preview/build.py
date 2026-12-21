"""Gera preview/index.html (artifact web) a partir do template e de src/data/jokes.json."""
import json, pathlib
root = pathlib.Path(__file__).resolve().parent
data = json.loads((root.parent / "src/data/jokes.json").read_text(encoding="utf-8"))
payload = json.dumps(data, ensure_ascii=False).replace("</", "<\\/")
html = (root / "template.html").read_text(encoding="utf-8").replace("__DATA__", payload)
(root / "index.html").write_text(html, encoding="utf-8")
print("ok", len(html))
