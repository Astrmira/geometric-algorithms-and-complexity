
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
B0=[[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,3,5],[0,3,5,6],[2,3,5,6],[2,3,6,7],[0,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,3,5],[0,3,5,6],[3,5,6,7],[2,3,6,7],[0,2,3,6]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[1,3,4,6],[1,3,4,7],[0,1,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[3,4,6,7],[1,3,6,7],[0,1,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,5,6],[3,5,6,7],[2,3,6,7],[0,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[2,5,6,7],[2,3,5,7],[1,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[3,5,6,7],[2,3,6,7],[1,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,4,5,6],[3,4,5,6],[3,4,6,7],[2,3,6,7],[1,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,4,5,6],[3,4,5,6],[3,5,6,7],[2,3,5,7],[1,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,4,5,6],[4,5,6,7],[3,5,6,7],[2,3,6,7],[1,2,3,7]]];PART=json.loads(gzip.decompress(base64.b64decode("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")))
V=tuple(range(16));U=tuple(range(8));W=tuple(range(8,16));P={k:list(C(V,k))for k in (2,3,4,5)}
ci=MAN['case'];badQ=[tuple(q)for q in B0[ci]];badT={tuple(sorted(set(badQ[i])&set(badQ[(i+1)%8])))for i in range(8)}
tt=[tuple(x for x in q if not(x in badQ[(i-1)%8]and x in badQ[(i+1)%8]))for i,q in enumerate(badQ)];FA=dict(zip(badQ,tt));t0=time.time()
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
for v in V:
 if v<8:
  delta=sum(v in q and v not in FA[q]for q in badQ);choices=[(d,(2*d-4-delta)//3)for d in range(5,16)if (2*d-4-delta)%3==0 and (2*d-4-delta)//3>=2]
 else:choices=[(11,6),(14,8)]+([(8,4)]if ci==8 else[])
 zlist=[]
 for d,r in choices:
  z=new();DG[v,d]=z;zlist.append(z);card([e(v,u)for u in V if u!=v],d,'equals',-z);card([h(v,u)for u in V if u!=v],r,'equals',-z)
 card(zlist,1,'equals')
if ci==8:card([DG[v,8]for v in W],1,'atmost')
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
 if ci==8:card(ls,6,'equals',-DG[w,8])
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

sels=[]
for st in PART[ci-3]:
 z=new();sels.append(z)
 for x in [H[tuple(e)]for e in st['H']]+[N[tuple(e)]for e in st['N']]+[Q[tuple(q)]for q in st['Q']]:add([-z,x])
add(sels)
assert (top,nc,occ)==(REC['base_vars'],REC['base_clauses'],REC['literal_occurrences'])
assert hh.hexdigest()==REC['body_sha256'] and hf.hexdigest()==REC['full_sha256']
assert set(SAVE)==want
print('ORIGINAL_CNF',ci,top,nc,occ,hh.hexdigest(),hf.hexdigest(),len(want),flush=True)
C0=[]
for i,c in REC['mapped_core']:
 assert sorted(c)==sorted(SAVE[i]),(i,c,SAVE[i]);C0.append(c)
class ROOT_WATCH:
 def __init__(self,clauses):
  self.cl=[];self.W=collections.defaultdict(list);self.val={};self.trail=[];self.head=0;self.empty=False
  for c in clauses:self.add(c)
 def state(self,x):
  y=self.val.get(abs(x),0)
  return 0 if not y else (1 if y==x else -1)
 def put(self,x):
  st=self.state(x)
  if st:return st==1
  self.val[abs(x)]=x;self.trail.append(x);return True
 def prop(self):
  while self.head<len(self.trail):
   x=-self.trail[self.head];self.head+=1;L=self.W[x];i=0
   while i<len(L):
    k=L[i];c=self.cl[k]
    if c[0]!=x:
     assert c[1]==x;c[0],c[1]=c[1],c[0]
    y=c[1]
    if self.state(y)==1:i+=1;continue
    found=False
    for j in range(2,len(c)):
     if self.state(c[j])!=-1:
      z=c[j];c[0],c[j]=z,x;L[i]=L[-1];L.pop();self.W[z].append(k);found=True;break
    if found:continue
    if self.state(y)==-1 or not self.put(y):return True
    i+=1
  return False
 def add(self,c):
  if self.empty:return
  c=list(dict.fromkeys(c))
  if any(-x in c for x in c):return
  if any(self.state(x)==1 for x in c):return
  c=[x for x in c if self.state(x)==0]
  if not c:self.empty=True;return
  if len(c)==1:
   if not self.put(c[0]) or self.prop():self.empty=True
   return
  k=len(self.cl);self.cl.append(c);self.W[c[0]].append(k);self.W[c[1]].append(k)
 def conflict(self,ass):
  if self.empty:return True
  assert self.head==len(self.trail)
  n=len(self.trail);res=False
  for x in ass:
   if not self.put(x):res=True;break
  if not res:res=self.prop()
  for x in self.trail[n:]:del self.val[abs(x)]
  del self.trail[n:];self.head=n
  return res

U=ROOT_WATCH(C0);assert len(C0)==MAN['core_clauses'] and len(REC['rup'])==MAN['rup_steps'] and REC['rup'][-1]==[]
for j,c in enumerate(REC['rup']):
 assert U.conflict([-x for x in c]),('RUP failed',j,c);U.add(c)
print('INDEPENDENT_RUP_VERIFIED',ci,len(C0),len(REC['rup']),flush=True)
