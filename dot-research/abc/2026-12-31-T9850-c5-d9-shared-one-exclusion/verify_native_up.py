
from itertools import combinations as C
import collections,time,hashlib,json,base64,gzip,sys
from pysat.card import CardEnc,EncType
from pathlib import Path
p=Path(sys.argv[1]if len(sys.argv)>1 else 'manifest.json');MAN=json.loads(p.read_text());root=p.parent
b=''.join((root/c['file']).read_text().strip()for c in MAN['chunks'])
for c in MAN['chunks']:
 q=(root/c['file']).read_text().strip();assert len(q)==c['length'] and hashlib.sha256(q.encode()).hexdigest()==c['sha256']
assert len(b)==MAN['base64_length'];raw=gzip.decompress(base64.b64decode(b,validate=True));assert len(raw)==MAN['raw_bytes'] and hashlib.sha256(raw).hexdigest()==MAN['raw_sha256']
REC=json.loads(raw);assert REC['case']==MAN['case'];want={i for i,c in REC['mapped_core']};SAVE={}
hh=hashlib.sha256();hf=hashlib.sha256(('p cnf %d %d\n'%(REC['base_vars'],REC['base_clauses'])).encode())
BANK_RAW=(root/'bank.json').read_bytes();assert hashlib.sha256(BANK_RAW).hexdigest()=='6992bca105b727428694e96db235e33eb4bbd64d087a7db13310ec56828afc10';BANK=json.loads(BANK_RAW)
V=tuple(range(16));P={k:list(C(V,k))for k in (2,3,4,5)}
ci=REC['case'];st=BANK[ci];badQ=[tuple(q)for q in st['F']];K=len(badQ);badT={tuple(sorted(set(badQ[i])&set(badQ[(i+1)%K])))for i in range(K)}
tt=[tuple(x for x in q if not(x in badQ[(i-1)%K]and x in badQ[(i+1)%K]))for i,q in enumerate(badQ)];FA=dict(zip(badQ,tt));t0=time.time();W=[v for v in V if not any(v in q for q in badQ)]
top=0;nc=0;occ=0
def new():
 global top
 top+=1;return top
def add(c):
 global nc,occ
 c=list(dict.fromkeys(c));
 if nc in want:SAVE[nc]=tuple(c)
 nc+=1;occ+=len(c);bb=(' '.join(map(str,c))+' 0\n').encode();hh.update(bb);hf.update(bb)
def card(v,b,mode,guard=None):
 global top
 z={'atleast':CardEnc.atleast,'atmost':CardEnc.atmost,'equals':CardEnc.equals}[mode](lits=list(v),bound=b,top_id=top,encoding=EncType.seqcounter);top=max(top,z.nv)
 for c in z.clauses:add(c+([guard]if guard else []))
def AND(xs):
 z=new()
 for x in xs:add([-z,x])
 add([z,*[-x for x in xs]])
 return z
E={e:new()for e in P[2]};H={e:new()for e in P[2]};N={e:new()for e in P[2]};T={t:new()for t in P[3]};Q={q:new()for q in P[4]};A={t:new()for t in P[3]}
def e(a,b):return E[tuple(sorted((a,b)))]
def h(a,b):return H[tuple(sorted((a,b)))]
def n(a,b):return N[tuple(sorted((a,b)))]
for e0 in P[2]:
 z=E[e0];a=H[e0];b=N[e0];add([-a,z]);add([-b,z]);add([-a,-b]);add([-z,a,b])
DG={}
for f in P[2]:
 if f[1]!=15:add([-N[f]if (f[0]<8)==(f[1]<8)else -H[f]])
for v in V:
 delta=sum(v in q and v not in FA[q]for q in badQ);choices=[(d,(2*d-4-delta)//3)for d in range(5,16)if (2*d-4-delta)%3==0 and (2*d-4-delta)//3>=1 and (v not in W or d!=5)]
 zlist=[]
 for d,r in choices:
  z=new();DG[v,d]=z;zlist.append(z);card([e(v,u)for u in V if u!=v],d,'equals',-z);card([h(v,u)for u in V if u!=v],r,'equals',-z)
 card(zlist,1,'equals')
add([-e(7,15)]);card([h(7,u)for u in V if u!=7],6,'equals')
# H edge links reconstructed exactly.
L={}
for u in V:
 for f in C([v for v in V if v!=u],2):
  z=new();L[u,f]=z;add([-z,H[f]]);add([-z,n(u,f[0])]);add([-z,n(u,f[1])])
for f in P[2]:card([L[u,f]for u in V if u not in f],3,'equals',-H[f])
for t in P[3]:
 z=T[t];he=[H[f]for f in C(t,2)]
 for f in C(t,2):add([-z,E[f]])
 for a,b in C(he,2):add([-z,-a,-b])
 if t in badT:add([z]);[add([-a])for a in he]
 else:
  add([-z,*he])
  for f in C(t,2):
   v=next(v for v in t if v not in f);add([-z,-H[f],L[v,f]]);add([-L[v,f],z])
 q=[Q[tuple(sorted((*t,v)))]for v in V if v not in t];card(q,2,'equals',-z)
 for a in q:add([-a,z])
for q in P[4]:
 z=Q[q]
 if q in FA:
  add([z])
  for f in C(q,2):add([H[f]if f==FA[q]else N[f]])
 else:
  for v in q:add([-z,*[h(v,u)for u in q if u!=v]])
 for v in q:
  for a,b in C([h(v,u)for u in q if u!=v],2):add([-z,-a,-b])
 for f in C(q,2):
  a,b=[v for v in q if v not in f];add([-z,-H[f],L[a,f]]);add([-z,-H[f],L[b,f]]);add([-L[a,f],-L[b,f],z])
 for t in C(q,3):add([-z,T[t]])
 add([z,*[-T[t]for t in C(q,3)]])
for f in P[2]:add([-E[f],*[T[tuple(sorted((*f,v)))]for v in V if v not in f]])
# All-good W contracted B5/B6 necessities; don't impose on possible W8.
for w in W:
 zz=[];mm=[]
 for a,b in C([v for v in V if v!=w],2):
  zz.append(AND([n(w,a),n(w,b),-h(a,b)]));mm.append(AND([n(w,a),n(w,b),-e(a,b)]))
 card(zz,1,'equals',-DG[w,11]);card(mm,1,'equals',-DG[w,11])
 card(zz,3,'atmost',-DG[w,14]);card(mm,2,'atleast',-DG[w,14])
 # Tight B links exact count9/12 (degree8 has tetra B4 all six true tight).
 ls=[L[w,f]for f in P[2]if w not in f]
 card(ls,9,'equals',-DG[w,11]);card(ls,12,'equals',-DG[w,14])
 card(ls,6,'equals',-DG[w,8])
 # at least two genuine disjoint missing pairs among B6; redundant cardinal 
 pairs=list(C([v for v in V if v!=w],2))
 for i,f in enumerate(pairs):
  for j in range(i):
   g0=pairs[j]
   if not(set(f)&set(g0)):continue
   other=[mm[k]for k,q in enumerate(pairs)if k not in (i,j)and(not(set(q)&set(f))or not(set(q)&set(g0)))]
   add([-DG[w,14],-mm[i],-mm[j],*other])
# cap and actual no-safe necessary constraints
for t in P[3]:
 a=A[t];z=T[t];es=[E[f]for f in C(t,2)]
 for p,q in C(es,2):add([-a,p,q])
 add([-z,a]);add([z,-a,*[-x for x in es]])
for J in P[5]:
 add([A[t]for t in C(J,3)]);add([-T[t]for t in C(J,3)])
for f in P[2]:
 out=[v for v in V if v not in f];rep=[A[tuple(sorted((*f,v)))]for v in out]
 card(rep,3,'atmost',E[f])
 for a,b in C(out,2):add([E[f],-A[tuple(sorted((*f,a)))],-A[tuple(sorted((*f,b)))],e(a,b)])
 for r in C(out,3):
  pre=[E[f],*[-A[tuple(sorted((*f,v)))]for v in r]]
  add(pre+[T[r]])
  for v in f:add(pre+[Q[tuple(sorted((*r,v)))]])
 bb={v:AND([-e(v,f[0]),-e(v,f[1])])for v in out}
 card(list(bb.values()),5,'atmost')
 for r in C(out,3):add([A[r],*[-bb[v]for v in r]])

# same-color cap uniqueness
for f in P[2]:
 if f[1]==15 or (f[0]<8)!=(f[1]<8):continue
 z=[A[tuple(sorted((*f,v)))] for v in V if v not in f and v!=15 and (v<8)==(f[0]<8)]
 card(z,1,'atmost',E[f])
for x in [H[tuple(e)]for e in st['H']]+[N[tuple(e)]for e in st['N']]+[Q[tuple(q)]for q in st['Q']]:add([x])
assert (top,nc,occ)==(REC['base_vars'],REC['base_clauses'],REC['literal_occurrences'])
assert hh.hexdigest()==REC['body_sha256'] and hf.hexdigest()==REC['full_sha256']
assert set(SAVE)==want
print('ORIGINAL_CNF',ci,top,nc,occ,hh.hexdigest(),hf.hexdigest(),len(want),flush=True)
C0=[]
for i,c in REC['mapped_core']:
 assert sorted(c)==sorted(SAVE[i]),(i,c,SAVE[i]);C0.append(c)
from pysat.solvers import Minisat22
assert len(C0)==MAN['core_clauses'] and len(REC['rup'])==MAN['rup_steps'] and REC['rup'][-1]==[]
with Minisat22(bootstrap_with=C0) as U:
 for j,c in enumerate(REC['rup']):
  ok,_=U.propagate(assumptions=[-x for x in c])
  assert not ok,('RUP failed',j,c)
  U.add_clause(c)
print('INDEPENDENT_NATIVE_UP_RUP_VERIFIED',ci,len(C0),len(REC['rup']),flush=True)
