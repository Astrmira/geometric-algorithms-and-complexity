#!/usr/bin/env python3
"""Independent compact exact certificate replay. Requires only C++17 and Python standard library."""
from itertools import combinations_with_replacement
from subprocess import run
from pathlib import Path
from tempfile import TemporaryDirectory
import json,hashlib,re,sys
P=Path(__file__).resolve().parent
def closure(base):
    W=[z for z in combinations_with_replacement(range(5),4)
       if all(1<=3+z[i]-i-1 and 3+z[i]-i<=5 for i in range(4))]
    assert len(W)==54
    words=[]
    for z in W:
        y=0;w=[]
        for i in z:
            w.extend([0]*(i-y));w.append(1);y=i
        w.extend([0]*(4-y));assert len(w)==8;words.append(tuple(w))
    maps=[[words.index(tuple((1-u if flip else u) for u in (w[::-1] if rev else w)))
           for w in words] for flip in (0,1) for rev in (0,1)]
    A=sorted({tuple(sorted(T[i] for i in e)) for e in base for T in maps})
    return A
def main():
    manifest=json.loads((P/'manifest.json').read_text())
    for f,h in manifest['files'].items():
        x=(P/f).read_bytes();assert len(x)==h['bytes'] and hashlib.sha256(x).hexdigest()==h['sha256']
    base=json.loads((P/'base-cores.json').read_text());assert len(base)==1097
    assert sorted(base)==base and len({tuple(e) for e in base})==len(base)
    assert all(e==sorted(set(e)) and all(0<=i<54 for i in e) for e in base)
    full=closure(base);assert len(full)==3338
    if (P/'full-cores.json').exists():
        assert [list(e) for e in full]==json.loads((P/'full-cores.json').read_text())
    print('base cores',len(base),'unique symmetry-closed cores',len(full),flush=True)
    def inp(A):return ''.join(str(sum(1<<i for i in e))+'\n' for e in A)
    with TemporaryDirectory() as tmp:
        a=Path(tmp)/'propagate';b=Path(tmp)/'hit'
        run(['g++','-std=c++17','-O3',str(P/'propagate.cpp'),'-o',str(a)],check=True)
        run([str(a)],input=inp(base),text=True,check=True)
        run(['g++','-std=c++17','-O3',str(P/'hit.cpp'),'-o',str(b)],check=True)
        r=run([str(b),'15'],input=inp(full),text=True,capture_output=True,check=True)
        print(r.stdout.strip())
        s=r.stdout.split(' seconds ')[0].strip()
        assert s=='SAT 0 NODES 11939034 leaves 8278025 units 385519 degree 333572 pack 7919629',s
    print("MATCH: no 39 occupied labels; physical upper |Q|<=38")
if __name__=='__main__':main()

