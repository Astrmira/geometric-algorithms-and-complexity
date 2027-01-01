import json,hashlib,pathlib
m=json.load(open("manifest.json"))["files"]["certificate.json"]
b=b"".join(pathlib.Path(x["path"]).read_bytes() for x in m["chunks"])
assert len(b)==m["bytes"] and hashlib.sha256(b).hexdigest()==m["sha256"]
pathlib.Path("certificate.json").write_bytes(b)
print("MATCH certificate")
