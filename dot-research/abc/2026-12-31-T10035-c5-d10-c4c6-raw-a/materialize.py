import json,hashlib
from pathlib import Path
root=Path(__file__).resolve().parent
count=0
for pack in sorted(root.glob("raw-packs/*.json")):
    for name,data in json.loads(pack.read_text(encoding="utf-8")).items():
        path=Path(name)
        if path.is_absolute() or ".." in path.parts or len(path.parts)!=2 or not path.parts[0].startswith("case-") or not path.name.startswith("proof-") or path.suffix!=".b64":
            raise ValueError(f"unexpected path: {name}")
        dest=root/path
        m=json.loads((dest.parent/"manifest.json").read_text(encoding="utf-8"))
        row=next(x for x in m["chunks"] if x["file"]==path.name)
        raw=data.encode("ascii")
        assert len(raw)==row["length"] and hashlib.sha256(raw).hexdigest()==row["sha256"],name
        if dest.exists():
            if dest.read_bytes()!=raw:raise ValueError(f"refusing to overwrite differing file {name}")
        else:
            dest.write_bytes(raw)
        count+=1
for man in root.glob("case-*/manifest.json"):
    for row in json.loads(man.read_text(encoding="utf-8"))["chunks"]:
        p=man.parent/row["file"];raw=p.read_bytes()
        assert len(raw)==row["length"] and hashlib.sha256(raw).hexdigest()==row["sha256"],str(p)
print(f"Verified and materialized {count} original proof fragments")
