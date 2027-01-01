import json,hashlib,pathlib
M=json.load(open("manifest.json"))
for rec in M["records"]:
 spec=rec["files"]["rup.gz"]
 chunks=[]
 for p in spec["parts"]:
  b=pathlib.Path(p["path"]).read_bytes()
  assert len(b)==p["bytes"] and hashlib.sha256(b).hexdigest()==p["sha256"]
  chunks.append(b)
 b=b"".join(chunks)
 assert len(b)==spec["size"] and hashlib.sha256(b).hexdigest()==spec["sha256"]
 pathlib.Path(spec["path"]).write_bytes(b)
 print("MATCH",spec["path"],len(b))
