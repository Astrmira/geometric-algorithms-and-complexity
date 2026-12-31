#!/usr/bin/env python3
"""Full independent partial-tree replay from canonical XZ packet files.
The expected unknown holes are part of this snapshot, NOT a complete G11 proof.
"""
import base64,hashlib,json,lzma,re,subprocess,sys
from pathlib import Path
assert __debug__, "Run with assertions enabled"
D=Path(__file__).resolve().parent
manifest=json.loads((D/"manifest.json").read_text())
assert manifest["target"]=="11" and manifest["global_claim"] is False
sha=lambda x:hashlib.sha256(x).hexdigest()
for s in manifest["sources"]:
 x=(D/s["file"]).read_bytes();assert len(x)==s["bytes"] and sha(x)==s["sha256"],s["file"]
headers=[];expected={};total=[0,0,0,0]
for C in manifest["classes"]:
 cl=C["class"];assert cl not in expected
 e=C["expected"];expected[cl]=C
 assert sum(p["records"] for p in C["packets"])==e["leaves"]+e["splits"]
 headers.append((str(cl)+" "+" ".join(str(p["b64_lines"]) for p in C["packets"])+"\n").encode())
 for p in C["packets"]:
  if (D/p["file"]).is_file():
   z=(D/p["file"]).read_bytes()
  else:
   all_lines=[]
   for bpart in p["b64_parts"]:
    assert len(all_lines)==bpart["first_line"]
    bb=(D/bpart["file"]).read_bytes()
    lines=bb.splitlines()
    assert [len(a) for a in lines]==bpart["line_lengths"]
    all_lines.extend(lines);assert len(all_lines)-1==bpart["last_line"]
   assert len(all_lines)==p["b64_lines"]
   z=base64.b64decode(b"".join(all_lines),validate=True)
  assert len(z)==p["xz_bytes"] and sha(z)==p["xz_sha256"],p["file"]
  raw=lzma.decompress(z)
  assert len(raw)==p["raw_bytes"] and sha(raw)==p["raw_sha256"],p["file"]
  assert len(raw.splitlines())==p["records"]
  b=base64.b64encode(z)
  lines=[b[i:i+12000] for i in range(0,len(b),12000)];assert len(lines)==p["b64_lines"]
  headers.append(b"\n".join(lines)+b"\n")
 for i,k in enumerate(("leaves","splits","positive_weights","unknown_holes")):total[i]+=e[k]
assert set(expected)=={2}
assert total==[manifest["totals"][k] for k in ("leaves","splits","positive_weights","unknown_holes")]
headers.append(b"-1\n")
run=subprocess.run([sys.executable,"-u",str(D/"global-audit.py")],input=b"".join(headers),capture_output=True,check=True)
seen=set();holes_seen=set()
for line in run.stdout.decode().splitlines():
 if line.startswith("AUDIT "):
  q=re.fullmatch(r"AUDIT (\d+) (\d+) leaves (\d+) splits (\d+) weights (\d+) holes (\d+)",line)
  assert q
  cl,base,leaves,splits,weights,holes=map(int,q.groups())
  assert cl not in seen;seen.add(cl);e=expected[cl]["expected"]
  assert (base,leaves,splits,weights,holes)==tuple(e[k] for k in ("base_rows","leaves","splits","positive_weights","unknown_holes"))
  print(line)
 elif line.startswith("HOLES "):
  _,cl,z=line.split();cl=int(cl);assert cl not in holes_seen
  holes_seen.add(cl);p=json.loads(lzma.decompress(base64.b64decode(z,validate=True)))
  assert len(p)==len(set(p))==expected[cl]["expected"]["unknown_holes"]
  assert sha(("\n".join(sorted(p))+"\n").encode())==expected[cl]["hole_sha256"]
assert seen==holes_seen=={2}
print("CLASS 2 PARTIAL COUNTS AND HOLE SHA MATCH; NOT A GLOBAL G11 EXCLUSION.")
