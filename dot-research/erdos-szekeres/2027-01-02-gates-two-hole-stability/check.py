from pathlib import Path
from itertools import combinations,combinations_with_replacement
from subprocess import run,DEVNULL
from tempfile import TemporaryDirectory
import hashlib,json,base64,zlib,sys
P=Path(__file__).resolve().parent
M=json.loads((P/'manifest.json').read_text());mode=M['mode']
for k,v in M['files'].items():
 b=(P/k).read_bytes();assert len(b)==v['bytes']and hashlib.sha256(b).hexdigest()==v['sha256']
D=json.loads((P/'cover.json').read_text())
W=[z for z in combinations_with_replacement(range(5),4)if all(1<=3+z[i]-i-1 and 3+z[i]-i<=5 for i in range(4))]
assert len(W)==54
def word(z):
 y=0;w=[]
 for i in z:w.extend([0]*(i-y));w.append(1);y=i
 w.extend([0]*(4-y));return tuple(w)
V=list(map(word,W));G=sorted(i for i,w in enumerate(V)if w[0]==w[-1]);B=sorted(set(range(54))-set(G))
assert len(G)==26 and len(B)==28
def mask(C):return sum(1<<i for i in C)
GM=mask(G);BM=mask(B)
T=[[V.index(tuple((1-u if flip else u)for u in(w[::-1]if rev else w)))for w in V]for flip in (0,1)for rev in (0,1)]
def orb(m):return {mask(t[i]for i in range(54)if m>>i&1)for t in T}
A=D['proofs'];F={e for m in D['base']+[r['mask']for r in A]for e in orb(m)}
assert len(D['base'])==207 and len(A)==196
assert sum(r['kind']=='rank'for r in A)==157 and sum(r['kind']=='gate'for r in A)==39
assert all(r['mask']==mask(r['labels'])for r in A)
for h,expected in enumerate((28,9828,1064700)):
 H=[mask(q)for q in combinations(G,h)]
 BC=list(combinations(B,h+1));U=[(1<<len(H))-1]*len(BC)
 ix={}
 for i,q in enumerate(BC):
  for k in range(h+2):
   for z in combinations(q,k):ix.setdefault(mask(z),[]).append(i)
 # Each core e is contained exactly when its bad labels are chosen and
 # none of its good labels are among the holes.
 cache={}
 for e in F:
  b=e&BM;g=e&GM
  if b not in ix:continue
  if g not in cache:cache[g]=sum(1<<i for i,q in enumerate(H)if (g&q)==0)
  m=~cache[g]
  for i in ix[b]:U[i]&=m
 assert len(H)*len(BC)==expected and not any(U)
 print('coverage h',h,'labeled cases',expected,'uncovered',sum(q.bit_count()for q in U),flush=True)
print('base',len(D['base']),'proof cores',len(A),'full distinct orbit cores',len(F),flush=True)
if mode=='regenerate':
 from pysat.formula import CNF
 from pysat.solvers import Solver
with TemporaryDirectory()as t:
 t=Path(t);p=t/'propagate';r=t/'rup';e=t/'export'
 run(['g++','-std=c++17','-O3',str(P/'propagate.cpp'),'-o',str(p)],check=True)
 run([str(p)],input=''.join(str(q)+'\n'for q in D['base']),text=True,check=True)
 run(['g++','-std=c++17','-O3',str(P/'rupcheck.cpp'),'-o',str(r)],check=True)
 run(['g++','-std=c++17','-O3',str(P/'table-export.cpp'),'-o',str(e)],check=True)
 refs=0
 for z in A:
  f=t/'case.cnf';table=t/'table';m=z['mask']
  if z['kind']=='rank':run([sys.executable,str(P/'rank-build.py'),str(m),str(f)],stdout=DEVNULL,check=True)
  else:
   with table.open('w')as o:run([str(e)],input=f'{m}\n',text=True,stdout=o,stderr=DEVNULL,check=True)
   run([sys.executable,str(P/'gate-build.py'),str(m),str(table),str(f)],stdout=DEVNULL,check=True)
  assert hashlib.sha256(f.read_bytes()).hexdigest()==z['CNF_sha256']
  if mode=='packed':
   b=(P/(z['id']+'.b64')).read_bytes();assert len(b)==z['packed_bytes']and hashlib.sha256(b).hexdigest()==z['packed_sha256']
   raw=zlib.decompress(base64.b64decode(b));assert len(raw)==z['raw_bytes']and hashlib.sha256(raw).hexdigest()==z['raw_sha256']
  else:
   c=CNF(from_file=str(f))
   with Solver(name='cadical300',bootstrap_with=c.clauses,with_proof=True)as s:
    assert not s.solve()
    raw=('\n'.join(s.get_proof())+'\n').encode()
  q=run([str(r),str(f)],input=raw,capture_output=True,check=True)
  h=hashlib.sha256(raw).hexdigest();same=h==z['raw_sha256']
  if same:
   refs+=1;assert len(raw)==z['raw_bytes']and q.stdout.decode().strip()==z['result']
  elif mode=='packed':raise AssertionError
  print(z['id'],z['kind'],len(z['labels']),q.stdout.decode().strip(),'reference_exact',same,flush=True)
print('MATCH: all',len(A),'core proof replays;',refs,'reference-exact; all 1074556 labeled h≤2 cases excluded.')
