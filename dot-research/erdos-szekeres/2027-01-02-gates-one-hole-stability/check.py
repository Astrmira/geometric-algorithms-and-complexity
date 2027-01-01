#!/usr/bin/env python3
from pathlib import Path
from itertools import combinations,combinations_with_replacement
from subprocess import run
from tempfile import TemporaryDirectory
import json,hashlib,base64,zlib,sys
P=Path(__file__).resolve().parent
M=json.loads((P/'manifest.json').read_text())
for k,h in M['files'].items():
    b=(P/k).read_bytes();assert len(b)==h['bytes'] and hashlib.sha256(b).hexdigest()==h['sha256'],k
W=[z for z in combinations_with_replacement(range(5),4) if all(1<=3+z[i]-i-1 and 3+z[i]-i<=5 for i in range(4))]
assert len(W)==54
def word(z):
    y=0;w=[]
    for i in z:w.extend([0]*(i-y));w.append(1);y=i
    w.extend([0]*(4-y));return tuple(w)
V=list(map(word,W));G={i for i,w in enumerate(V) if w[0]==w[-1]};B=set(range(54))-G;m0=sum(1<<i for i in G)
T=[[V.index(tuple((1-u if flip else u) for u in (w[::-1] if rev else w))) for w in V] for flip in (0,1) for rev in (0,1)]
def orbit(m):return {sum(1<<t[i] for i in range(54) if m>>i&1) for t in T}
M0=sorted({min(orbit(m0|(1<<b))) for b in B})
M1=sorted({min(orbit((m0^(1<<g))|(1<<x)|(1<<y))) for g in G for x,y in combinations(B,2)})
C=json.loads((P/'cover.json').read_text());assert len(M0)==C['h0_count']==10 and len(M1)==C['h1_count']==2478
F=C['base_cores'];assert len(F)==26
S={q for x in F for q in orbit(x)}
R=[m for m in sorted(set(M0+M1)) if not any((m&q)==q for q in S)]
assert R==C['residual'] and len(R)==18
A=json.loads((P/'metadata.json').read_text())
assert len(A)==18 and sorted(r['parent_case'] for r in A)==R
assert sum(r['kind']=='rank' for r in A)==15 and sum(r['kind']=='gate' for r in A)==3
assert all(r['mask']==sum(1<<i for i in r['labels']) and r['mask']&r['parent_case']==r['mask'] for r in A)
print('cases',len(M0),len(M1),'base',len(F),'residual',len(R),flush=True)
with TemporaryDirectory() as t:
    t=Path(t);p=t/'propagate';rup=t/'rup';export=t/'table-export'
    run(['g++','-std=c++17','-O3',str(P/'propagate.cpp'),'-o',str(p)],check=True)
    run([str(p)],input=''.join(str(q)+'\n' for q in F),text=True,check=True)
    run(['g++','-std=c++17','-O3',str(P/'rupcheck.cpp'),'-o',str(rup)],check=True)
    run(['g++','-std=c++17','-O3',str(P/'table-export.cpp'),'-o',str(export)],check=True)
    for r in A:
        cnf=t/'f.cnf';table=t/'table';m=r['mask']
        if r['kind']=='rank':run([sys.executable,str(P/'rank-build.py'),str(m),str(cnf)],stdout=__import__('subprocess').DEVNULL,check=True)
        else:
            with table.open('w') as f:run([str(export)],input=f'{m}\n',text=True,stdout=f,stderr=__import__('subprocess').DEVNULL,check=True)
            run([sys.executable,str(P/'gate-build.py'),str(m),str(table),str(cnf)],stdout=__import__('subprocess').DEVNULL,check=True)
        assert hashlib.sha256(cnf.read_bytes()).hexdigest()==r['CNF_sha256']
        b=(P/(r['id']+'.b64')).read_bytes();assert len(b)==r['packed_bytes'] and hashlib.sha256(b).hexdigest()==r['packed_sha256']
        raw=zlib.decompress(base64.b64decode(b));assert len(raw)==r['raw_bytes'] and hashlib.sha256(raw).hexdigest()==r['raw_sha256']
        res=run([str(rup),str(cnf)],input=raw,capture_output=True,check=True)
        assert res.stdout.decode().strip()==r['result']
        print(r['id'],'labels',len(r['labels']),r['result'],flush=True)
print('MATCH: all 18 smaller forbidden cores, all 2488 near-middle orbits; no 27 occupation with >=25 central labels.')

