"""Assemble the final exact proof directory from original note packet bytes.
No optimizer: validate every original XZ and raw JSONL digest, encode losslessly,
and write a final manifest. Fetch paths specified in inputs-class-packets.json
to inputs/classN/LABEL/000.b64, 001.b64, ... (one file per manifest packet.files
entry by its order). Fetch source texts from inputs-texts.json to the listed
output names. This script only creates new files (or verifies identical ones).
"""
from pathlib import Path
from collections import Counter
import json,lzma,base64,hashlib
from codec import encode,decode
D=Path(__file__).resolve().parent
H=lambda x:hashlib.sha256(x).hexdigest()
M=json.loads((D/"inputs-class-packets.json").read_text(encoding="utf-8"))
T=json.loads((D/"inputs-texts.json").read_text(encoding="utf-8"))
assert M["G"]=="41/4"
done={"G":"41/4","format":"C4GX1 complete lossless integer certificate; canonical JSONL.XZ also provided","classes":[],"files":{}}
def get(path,meta):
 raw=path.read_bytes()
 assert len(raw)==meta["bytes"] and H(raw)==meta["sha256"],str(path)
 return raw
def save(name,data):
 p=D/name
 if p.exists():assert p.read_bytes()==data,name
 else:
    with p.open("xb") as f:f.write(data)
 done["files"][name]={"bytes":len(data),"sha256":H(data)}
for z in T["texts"]:
 name=z["output"]
 save(name,get(D/name,z))
for name in ("inputs-class-packets.json","inputs-texts.json"):
 save(name,(D/name).read_bytes())
base={0:221412,1:218363,2:222206,3:224668,4:213720,5:223083,6:223080}
for c in M["classes"]:
 cl=c["class"];rr=[]
 for packet in c["packets"]:
    A=[]
    for i,f in enumerate(packet["files"]):
       p=D/"inputs"/f"class{cl}"/packet["label"]/f"{i:03d}.b64"
       raw=get(p,f);lines=raw.decode("ascii").splitlines()
       assert len(lines)==f["lines"]
       A.extend(lines)
    assert len(A)==packet["lines"]
    enc=base64.b64decode("".join(A),validate=True)
    assert len(enc)==packet["xz_bytes"] and H(enc)==packet["xz_sha256"]
    raw=lzma.decompress(enc)
    assert len(raw)==packet["raw_bytes"] and H(raw)==packet["raw_sha256"]
    R=[json.loads(z) for z in raw.splitlines()]
    assert len(R)==packet["records"]
    rr.extend(R)
 packed=encode(cl,rr);idx,B=decode(packed);assert cl==idx
 counts=Counter(z["branch"][0] if z["kind"]=="branch" else "leaf" for z in B)
 L=counts["leaf"];S=len(B)-L;W=sum(len(z["cert"]["weights"]) for z in B if z["kind"]=="leaf")
 assert (L,S,W,dict(counts))==(c["leaves"],c["splits"],c["weights"],c["branch_counts"])
 jraw=("\n".join(json.dumps(z,separators=(",",":")) for z in B)+"\n").encode()
 binary=f"class{cl}.c4gx.xz";human=f"class{cl}.jsonl.xz"
 save(binary,lzma.compress(packed,preset=6));save(human,lzma.compress(jraw,preset=6))
 done["classes"].append({"class":cl,"base_rows_including_box":base[cl],"leaves":L,"splits":S,"weights":W,"holes":0,"records":len(B),"binary":binary,"binary_raw_bytes":len(packed),"binary_raw_sha256":H(packed),"jsonl":human,"jsonl_raw_bytes":len(jraw),"jsonl_raw_sha256":H(jraw),"branch_counts":dict(counts)})
 print("ASSEMBLED",cl,len(B),"binary xz",done["files"][binary]["bytes"],done["files"][binary]["sha256"],"JSONL xz",done["files"][human]["bytes"],done["files"][human]["sha256"],flush=True)
assert sorted(c["class"] for c in done["classes"])==list(range(7))
done["totals"]={k:sum(c[k] for c in done["classes"]) for k in ("leaves","splits","weights","holes")}
assert done["totals"]=={"leaves":19608,"splits":6015,"weights":1335815,"holes":0}
raw=(json.dumps(done,indent=2,sort_keys=True)+"\n").encode()
p=D/"manifest.json"
if p.exists():assert p.read_bytes()==raw
else:
 with p.open("xb") as f:f.write(raw)
print("manifest.json",len(raw),H(raw),flush=True)
