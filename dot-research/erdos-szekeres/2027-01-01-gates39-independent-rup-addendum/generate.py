#!/usr/bin/env python3
"""Optional generator, not trusted by the independent verifier.
Reference version Python-SAT 1.9.dev28 / CaDiCaL 3.0.0.
Usage: python generate.py full-cores.json proof.b64
"""
import json,hashlib,zlib,base64,sys
from pysat.solvers import Solver
K=json.load(open(sys.argv[1]));assert len(K)==1512;N=54;H=15
L=[[i+1 for i in e] for e in K]
def S(i,k):return N+i*H+k
for i in range(N):
    L.append([-(i+1),S(i,1)])
    if i:
        for k in range(1,H+1):L.append([-S(i-1,k),S(i,k)])
        for k in range(2,H+1):L.append([-(i+1),-S(i-1,k-1),S(i,k)])
L.append([-S(N-1,H)])
with Solver(name='cadical300',bootstrap_with=L,with_proof=True) as s:
    assert not s.solve()
    P=s.get_proof();raw=('\n'.join(P)+'\n').encode()
print('input clauses',len(L),'variables',N+N*H,'raw records',len(P),'bytes',len(raw),'raw SHA256',hashlib.sha256(raw).hexdigest())
open(sys.argv[2],'wb').write(base64.b64encode(zlib.compress(raw,9)))

