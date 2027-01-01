from pathlib import Path
from tempfile import TemporaryDirectory
from subprocess import run
from itertools import combinations_with_replacement
import hashlib,json,collections
P=Path(__file__).resolve().parent;M=json.loads((P/'manifest.json').read_text())
for k,v in M['files'].items():
 b=(P/k).read_bytes();assert len(b)==v['bytes']and hashlib.sha256(b).hexdigest()==v['sha256']
A=json.loads((P/'cores.json').read_text());assert len(A)==len(set(A))==1500
W=[z for z in combinations_with_replacement(range(5),4)if all(1<=3+z[i]-i-1 and 3+z[i]-i<=5 for i in range(4))]
def word(z):
 y=0;w=[]
 for i in z:w.extend([0]*(i-y));w.append(1);y=i
 w.extend([0]*(4-y));return tuple(w)
V=list(map(word,W));T=[[V.index(tuple((1-u if flip else u)for u in(w[::-1]if rev else w)))for w in V]for flip in(0,1)for rev in(0,1)]
Q={sum(1<<t[i]for i in range(54)if m>>i&1)for m in A for t in T}
assert all(0<m<(1<<54)for m in A)
print('base',len(A),'size histogram',dict(sorted(collections.Counter(m.bit_count()for m in A).items())),'sym union',len(Q),flush=True)
with TemporaryDirectory()as t:
 p=Path(t)/'verify'
 run(['g++','-O3','-std=c++17',str(P/'propagate.cpp'),'-o',str(p)],check=True)
 run([str(p)],input=''.join(str(m)+'\n'for m in A),text=True,check=True)
print('MATCH: all 1500 new arbitrary-label V2 forbidden cores independently reconstructed.')
