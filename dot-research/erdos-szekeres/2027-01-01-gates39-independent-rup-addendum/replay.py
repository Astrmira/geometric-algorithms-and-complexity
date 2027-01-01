#!/usr/bin/env python3
"""Rebuild and independently verify the optional full outer RUP proof."""
import json,hashlib,zlib,base64,sys,tempfile,subprocess,pathlib
HERE=pathlib.Path(__file__).resolve().parent
# Usage: python replay.py <full-cores.json> <es_gate40_rup.b64>
p=pathlib.Path(sys.argv[1]);b64=pathlib.Path(sys.argv[2])
K=json.loads(p.read_text());assert len(K)==1512
assert hashlib.sha256(p.read_bytes()).hexdigest()=="8633e5ce53f0341fdec75fb18040fbf777cb7ddd9e89fa77dfbe7b3148e4f724"
N=54;H=15
L=[[i+1 for i in e] for e in K]
def S(i,k):return N+i*H+k
for i in range(N):
    L.append([-(i+1),S(i,1)])
    if i:
        for k in range(1,H+1):L.append([-S(i-1,k),S(i,k)])
        for k in range(2,H+1):L.append([-(i+1),-S(i-1,k-1),S(i,k)])
L.append([-S(N-1,H)])
assert len(L)==3104
packed=b64.read_bytes();assert len(packed)==20409088
raw=zlib.decompress(base64.b64decode(packed))
assert len(raw)==76090939 and hashlib.sha256(raw).hexdigest()=="447be3eaff36bb4bdf2317fa596674b0cbc6564dab315a9ea30f537bc0de549e"
with tempfile.TemporaryDirectory() as t:
    f=pathlib.Path(t)/'outer.cnf';f.write_text(f"p cnf {N+N*H} {len(L)}\n"+''.join(' '.join(map(str,c))+' 0\n' for c in L))
    binary=pathlib.Path(t)/'rup'
    subprocess.run(['g++','-std=c++17','-O3',str(HERE/'rupcheck.cpp'),'-o',str(binary)],check=True)
    r=subprocess.run([str(binary),str(f)],input=raw,capture_output=True,check=True)
    print(r.stderr.decode(),end="")
    print(r.stdout.decode(),end="")
    assert r.stdout.decode().strip()=="MATCH records 1459563 RUP 740878 RAT 0 deletions 718685"

