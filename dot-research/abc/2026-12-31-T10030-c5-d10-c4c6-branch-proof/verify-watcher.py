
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
BANK_RAW=gzip.decompress(base64.b64decode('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'));assert hashlib.sha256(BANK_RAW).hexdigest()=='6d66fa462e217b9656debac13c924c082ec2962ffdb4d5db6915c0c3dd932257';BANK=json.loads(BANK_RAW)
V=tuple(range(16));P={k:list(C(V,k))for k in (2,3,4,5)}
ci=REC['case'];st=BANK[ci];badQ=[tuple(q)for q in st['F']];badT={tuple(t)for t in st['badT']};FA={tuple(q):tuple(e)for q,e in st['FA']};virt=tuple(st['virtual']);t0=time.time();W=[v for v in V if not any(v in q for q in badQ)]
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
 if f[1]!=15:add([-N[f]if (f[0]<7)==(f[1]<7) and f!=virt else -H[f]])
 else:add([-H[f]if f[0]>=7 or f[0] in (0,1) or f==virt else -N[f]])
for v in V:
 delta=sum(v in q and v not in FA[q]for q in badQ);choices=[(d,(2*d-4-delta)//3)for d in range(5,16)if (2*d-4-delta)%3==0 and (2*d-4-delta)//3>=0 and (v not in W or d!=5)]
 zlist=[]
 for d,r in choices:
  z=new();DG[v,d]=z;zlist.append(z);card([e(v,u)for u in V if u!=v],d,'equals',-z);card([h(v,u)for u in V if u!=v],r,'equals',-z)
 card(zlist,1,'equals')
card([E[f]for f in C(range(7),2)],16,'atmost');card([E[f]for f in C(range(7,15),2)],20,'atmost')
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
 if f[1]==15 or (f[0]<7)!=(f[1]<7):continue
 z=[A[tuple(sorted((*f,v)))] for v in V if v not in f and v!=15 and (v<7)==(f[0]<7)]
 card(z,1,'atmost',E[f])
for x in [H[tuple(e)]for e in st['H']]+[N[tuple(e)]for e in st['N']]+[Q[tuple(q)]for q in st['Q']]:add([x])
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
