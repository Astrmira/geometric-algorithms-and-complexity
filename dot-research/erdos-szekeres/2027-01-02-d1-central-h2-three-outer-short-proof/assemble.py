import json,hashlib,pathlib
M=json.load(open("manifest.json"))
for group in M["raw_proofs_and_units"].values():
 s=group["gzip"]; chunks=[]
 for p in s["parts"]:
  b=pathlib.Path(p["path"]).read_bytes()
  assert len(b)==p["bytes"] and hashlib.sha256(b).hexdigest()==p["sha256"]
  chunks.append(b)
 b=b"".join(chunks);assert len(b)==s["size"] and hashlib.sha256(b).hexdigest()==s["sha256"]
 pathlib.Path(s["path"]).write_bytes(b);print("MATCH",s["path"],len(b))
