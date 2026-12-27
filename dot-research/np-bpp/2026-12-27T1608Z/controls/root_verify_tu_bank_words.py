from pathlib import Path
import hashlib, json, collections
root = Path(__file__).resolve().parent
manifest = json.loads(next(root.glob("*-result.json")).read_text())
for s in manifest["stocks"]:
    raw = (root / s["newRawCopy"]).read_bytes()
    assert hashlib.sha256(raw).hexdigest() == s["rawSHA256"]
    rows = json.loads(raw)["rows"]
    r = s["result"]
    assert len(rows) == r["m"] == s["m"]
    assert all(len(row)==3 and len({v for v,b in row})==3 for row in rows)
    reference = list(map(int, r["reference"]))
    word = list(map(int, r["word"]))
    assert len(word) == len(reference) == s["n"]
    def loss(w): return sum(all(w[v] != b for v,b in row) for row in rows)
    assert loss(reference) == r["quadraticCEmbReferenceLoss"]
    assert loss(word) == r["bestLoss"]
    print(s["n"], s["m"], "verified reference", loss(reference), "final", loss(word), "status", r["status"])
