# Independent tuple-indexed full CNF, no prior propagation facts or partition pruning.
import itertools as it,collections,time,hashlib,sys,base64,gzip,json
from pathlib import Path
from array import array
from pysat.card import CardEnc,EncType
V=tuple(range(16));C=it.combinations;P={k:list(C(V,k)) for k in range(2,7)}
top=0;ids={}
for name,k in [('E',2),('A',3),('T',3),('Q',4),('D',5)]:
 for x in P[k]:top+=1;ids[name,x]=top
def E(x):return ids['E',tuple(sorted(x))]
def A(x):return ids['A',tuple(sorted(x))]
def T(x):return ids['T',tuple(sorted(x))]
def Q(x):return ids['Q',tuple(sorted(x))]
def D(x):return ids['D',tuple(sorted(x))]
path=Path(sys.argv[1] if len(sys.argv)>1 else "manifest.json");M=json.loads(path.read_text());root=path.parent
b64=''.join((root/f['file']).read_text().strip()for f in M['chunks'])
for i,f in enumerate(M['chunks']):
 b=(root/f['file']).read_text().strip();assert len(b)==f['length'] and hashlib.sha256(b.encode()).hexdigest()==f['sha256']
assert len(b64)==M['base64_length']
raw=gzip.decompress(base64.b64decode(b64,validate=True));assert len(raw)==M['raw_bytes'] and hashlib.sha256(raw).hexdigest()==M['raw_sha256']
REC=json.loads(raw);want=set(w for x,w in REC['units_proof']if 0<=w<M['base_clauses'])
if REC['conflict'] is not None and REC['conflict']<M['base_clauses']:want.add(REC['conflict'])
want.update(w for w,c in REC.get('mapped_core',[])if w<M['base_clauses'])
SAVED={};nc=0;occ=0;h=hashlib.sha256();hf=hashlib.sha256(('p cnf %d %d\n'%(M['base_vars'],M['base_clauses'])).encode());t0=time.time()
def add(c):
 global nc,occ
 c=list(c)
 if nc in want:SAVED[nc]=tuple(c)
 nc+=1;occ+=len(c);b=(' '.join(map(str,c))+' 0\n').encode();h.update(b);hf.update(b)
def card(v,b,mode,guard=None):
 global top
 z={'atleast':CardEnc.atleast,'atmost':CardEnc.atmost,'equals':CardEnc.equals}[mode](lits=v,bound=b,top_id=top,encoding=EncType.seqcounter);top=max(top,z.nv)
 for c in z.clauses:add(c+([guard] if guard else []))
LO=(0,1,2,3,4)
for J in P[5]:
 add([A(t)for t in C(J,3)]);add([-T(t)for t in C(J,3)])
for J in P[3]:
 e=[E(x)for x in C(J,2)];a=A(J);t=T(J)
 for x in C(e,2):add([-a,*x])
 for x in (a,*e):add([-t,x])
 add([t,-a,*[-x for x in e]])
 q=[Q(J+(x,))for x in V if x not in J]
 card(q,2,'atmost')
 for i in range(len(q)):add([-t,*q[:i],*q[i+1:]])
for J in P[4]:
 q=Q(J);t=[T(x)for x in C(J,3)]
 for x in t:add([-q,x])
 add([q,*[-x for x in t]])
for e in P[2]:
 out=[x for x in V if x not in e];aa=[A(e+(x,))for x in out];tt=[T(e+(x,))for x in out]
 card(aa,3,'atmost',E(e));card(tt,3,'atleast',-E(e))
 for x,y in C(out,2):add([E(e),-A(e+(x,)),-A(e+(y,)),E((x,y))])
 for r in C(out,3):
  p=[E(e),*[-A(e+(x,))for x in r]]
  add(p+[T(r)])
  for x in e:add(p+[Q(r+(x,))])
 bb={}
 for x in out:
  top+=1;z=top;bb[x]=z;a,b=[E((v,x))for v in e];add([-z,-a]);add([-z,-b]);add([z,a,b])
 card(list(bb.values()),5,'atmost')
 for r in C(out,3):add([A(r),*[-bb[x]for x in r]])
for v in V:
 es=[E((v,u))for u in V if u!=v];ts=[T(t)for t in P[3]if v in t];qs=[Q(q)for q in P[4]if v in q]
 card(es,5 if v<5 else 8,'atleast')
 if v<5:card(es,7,'atmost')
 for k,t,target in ((3,ts,39),(2,qs,26)):
  rr=[]
  for e in es:
   for _ in range(k):
    top+=1;z=top;rr.append(z);add([-z,-e]);add([z,e])
  card(t+rr,target,'equals')
print('BASE',top,nc,round(time.time()-t0,2),flush=True)
RE=collections.defaultdict(list);RA=collections.defaultdict(list);RQ=collections.defaultdict(list);RE_IN=collections.defaultdict(list);RE_OUT=collections.defaultdict(list);R3_IN=collections.defaultdict(list)
for J in P[6]:
 sel=[];W=set(J);bb=[D(J[:i]+J[i+1:])for i in range(6)]
 for k in (2,3):
  for u in C(J,k):
   U=set(u);v=tuple(x for x in J if x not in U);K=set(v)
   if k==3 and u>v:continue
   top+=1;p=top;sel.append(p)
   # Write the parity equivalence against first determinant as
   # one of the two classical implication polarity pairs.
   sb=[(x in U)^bool(i%2)for i,x in enumerate(J)]
   for i in range(1,6):
    a,b=bb[0],bb[i]
    if sb[0]==sb[i]:add([-p,-a,b]);add([-p,a,-b])
    else:add([-p,a,b]);add([-p,-a,-b])
   if k==2:
    add([-p,-E(u)]);RE[u].append(p)
    for x in V:
     if x not in U:(RE_IN if x in K else RE_OUT)[u,x].append(p)
    for x in V:
     if x not in W:
      a=tuple(sorted(u+(x,)));add([-p,-A(a)]);RA[a].append(p)
   else:
    for a,b in ((u,v),(v,u)):
     add([-p,-A(a)]);RA[a].append(p)
     for x in b:R3_IN[a,x].append(p)
   for q in C(J,4):
    G=W-set(q)
    if G<=U or G<=K:add([-p,-Q(q)]);RQ[q].append(p)
 add(sel)
for e in P[2]:add([E(e),*RE[e]])
for t in P[3]:add([A(t),*RA[t]])
for q in P[4]:add([Q(q),*RQ[q]])
# Full-support positivity for minimal pair/triple noncaps. An actual positive
# circuit can be supplemented with positive coefficients on every outsider.
for e in P[2]:
 for x in V:
  if x in e:continue
  add([E(e),*RE_IN[e,x]])
  add([E(e),A(e+(x,)),*RE_OUT[e,x]])
for t in P[3]:
 prefix=[A(t),*[-E(e)for e in C(t,2)]]
 for x in V:
  if x not in t:add(prefix+R3_IN[t,x])
# The actual link of any true edge is one polygon, not a union of cycles.
# If three link vertices form a cycle, all other possible link vertices are absent.
for e in P[2]:
 out=[x for x in V if x not in e]
 for r in C(out,3):
  p=[-Q(e+ab)for ab in C(r,2)]
  for x in out:
   if x not in r:add(p+[-T(e+(x,))])

# Direct supporting-hyperplane sign equivalence.
# D(J) sign means increasing-label affine determinant.
for q in P[4]:
 L0=[]
 for x in V:
  if x in q:continue
  j=sum(y<x for y in q);L0.append(D(q+(x,))*(-1 if j%2 else 1))
 a=L0[0];b0=L0[1:]
 for b in b0:add([-Q(q),-a,b]);add([-Q(q),a,-b])
 add([Q(q),*L0]);add([Q(q),*[-x for x in L0]])
# Strong min-degree-six page/tight-edge theorem, proved independently.
for S in P[3]:
 pp={}
 for v in V:
  if v in S:continue
  top+=1;z=top;pp[v]=z;ts=[T(ab+(v,))for ab in C(S,2)]
  for t in ts:add([-z,t])
  add([z,*[-t for t in ts]])
 card(list(pp.values()),2,'atmost')
 for a,b in C(pp,2):
  for e in C(S,2):add([T(S),-pp[a],-pp[b],Q(e+(a,b))])
print('FULL',top,nc,h.hexdigest(),round(time.time()-t0,2),flush=True)
print('HEADER',top,nc,flush=True)
assert (top,nc,occ)==(M['base_vars'],M['base_clauses'],M['literal_occurrences']) and h.hexdigest()==M['base_body_sha256'] and set(SAVED)==want
assert hf.hexdigest()==M['base_full_dimacs_sha256'] and len(want)==M['retained_base_clause_indices']
print("BASE_FULL_SHA",hf.hexdigest(),"retained",len(want),flush=True)
BASE_TOP=top;BASE_N=nc

from itertools import permutations as perm
from functools import lru_cache
from collections import Counter
@lru_cache(None)
def triangulations(V):
 V=tuple(V);n=len(V);S=set()
 if n==4:return (tuple(C(V,3)),)
 assert 5<=n<=7
 # All degree-three cases, inverse stellar subdivision of one face.
 for v in V:
  W=tuple(x for x in V if x!=v)
  for O in triangulations(W):
   st=set(O)
   for F in O:
    O2=st-{F}
    O2.update(tuple(sorted((v,*e)))for e in C(F,2))
    S.add(tuple(sorted(O2)))
 # All degree≥4 irreducibles, complete at n<=7 by Euler + K3,3/ear.
 if n==6:
  a=V[0]
  for b in V[1:]:
   U=[x for x in V if x not in (a,b)];c=U[0]
   for d in U[1:]:
    e,f=[x for x in U if x!=c and x!=d]
    sides=((a,b),(c,d),(e,f))
    O=tuple(sorted(tuple(sorted((x,y,z)))for x in sides[0]for y in sides[1]for z in sides[2]))
    S.add(O)
 if n==7:
  for apex in C(V,2):
   U=[x for x in V if x not in apex]
   a=U[0]
   for path in perm(U[1:]):
    if path[0]>path[-1]:continue
    cyc=(a,*path)
    O=tuple(sorted(tuple(sorted((v,cyc[i],cyc[(i+1)%5])))for v in apex for i in range(5)))
    S.add(O)
 # Independent exact check: sphere by connectivity, all edge degrees2,
 # every vertex link a simple cycle, Euler=2.
 for O in S:
  assert len(O)==2*n-4
  ed=Counter(e for t in O for e in C(t,2))
  assert len(ed)==3*n-6 and set(ed.values())=={2}
  for v in V:
   nv={x for e in ed if v in e for x in e if x!=v}
   lnk=[tuple(x for x in t if x!=v)for t in O if v in t]
   d=Counter(x for e in lnk for x in e)
   assert set(d)==nv and set(d.values())=={2}
   seen={min(nv)}
   while True:
    old=len(seen)
    for a,b in lnk:
     if a in seen or b in seen:seen.update((a,b))
    if len(seen)==old:break
   assert seen==nv
 return tuple(sorted(S))

def case_cnf(el,row):
 iso={v for v in LO if not any(v in e for e in el)}
 ass=[E((a,b))if (a,b)in el else-E((a,b))for a,b in C(LO,2)]
 ass.extend(E((a,b))if row[a]>>b&1 else-E((a,b))for a in LO if a not in iso for b in range(5,16))
 a,b=min(el);W=tuple(x for x in range(5,16)if row[a]>>x&1 and row[b]>>x&1);assert len(W)==3
 q=(a,b,*W[:2]);x=min(y for y in V if y not in q);ass.append(D(q+(x,)))
 adj={v:{u for u in LO if tuple(sorted((u,v)))in el}|{u for u in range(5,16)if row[v]>>u&1}for v in LO}
 LC=[];zid=BASE_TOP;counts=[]
 def ac(c):LC.append(tuple(c))
 for v in LO:
  if v in iso:counts.append(-1);continue
  N=tuple(sorted(adj[v]));req=[]
  for u in N:
   if u not in LO:continue
   W=adj[u]&adj[v];assert len(W)==3
   req.append((u,{tuple(sorted((u,*ab)))for ab in C(sorted(W),2)}))
  sel=[];QM=collections.defaultdict(list);TM=collections.defaultdict(list)
  for raw in triangulations(tuple(range(len(N)))):
   O=tuple(tuple(N[a]for a in f)for f in raw)
   if any({f for f in O if u in f}!=fs for u,fs in req):continue
   zid+=1;z=zid;sel.append(z);ed={ab for f in O for ab in C(f,2)}
   for f in C(N,3):
    w=Q((v,*f));lit=w if f in O else-w;ac([-z,lit]);QM[lit].append(z)
   for f in C(N,2):
    w=T((v,*f));lit=w if f in ed else-w;ac([-z,lit]);TM[lit].append(z)
  counts.append(len(sel));ac(sel)
  for f in C(N,3):
   w=Q((v,*f))
   for lit in (w,-w):ac([-lit,*QM[lit]])
  for f in C(N,2):
   w=T((v,*f))
   for lit in (w,-w):ac([-lit,*TM[lit]])
 return ass,LC,zid,counts

R=json.loads((root/M['reps_file']).read_text());DATA=json.loads(gzip.decompress(base64.b64decode((root/M['high_file']).read_text())))
G={}
for x in DATA:
 i=x['rep'];es={tuple(e)for e in R[i]['E']}
 au=[p for p in it.permutations(range(5))if {tuple(sorted((p[a],p[b])))for a,b in es}==es]
 for row in x['survivors']:
  key=(i,min(tuple(sorted(sum((row[a]>>h&1)<<j for j,a in enumerate(p))for h in range(5,16)))for p in au))
  G.setdefault(key,[]).append(row)
assert len(G)==185
cid=REC['case'];assert cid==M['case'] and cid in {54,66}
k,rows=list(G.items())[cid];el={tuple(x)for x in R[k[0]]['E']};row=rows[0]
assert REC['rep']==k[0]==2 and REC['rows']==row and REC['orbit_size']==len(rows)==M['orbit_size']
assert all(row[a].bit_count()+sum(a in e for e in el)>=6 for a in LO)

# Check every target raw representative and explicit relabelling to the
# identical NON-ISOLATED low adjacency rows of this partial proof.
iso={v for v in LO if not any(v in t for t in el)}
assert len(iso)==1 and len(M['targets'])==len(set(x['case']for x in M['targets']))
assert M['targets'][0]['case']==cid
sum_masks=0
for target in M['targets']:
 tid=target['case'];kk,rr=list(G.items())[tid];tr=rr[0]
 assert kk[0]==k[0] and tr==target['rows'] and len(rr)==target['orbit_size']
 ds=[tr[a].bit_count()+sum(a in e for e in el)for a in LO]
 assert ds==target['actual_low_degrees'] and all(6<=x<=7 for x in ds)
 p=target['target_to_source'];assert sorted(p)==list(V) and set(p[:5])==set(LO)
 assert {tuple(sorted((p[a],p[b])))for a,b in el}==el
 for a in LO:
  if a in iso:continue
  assert p[a]not in iso
  for x in range(5,16):assert ((tr[a]>>x)&1)==((row[p[a]]>>p[x])&1)
 sum_masks+=len(rr)
assert sum_masks==M['group_masks']
print('TARGET_MAPS_VERIFIED',len(M['targets']),sum_masks,flush=True)
ass,LC,zid,counts=case_cnf(el,row)
local_body=''.join(' '.join(map(str,c))+' 0\n'for c in LC).encode()
assert ass==REC['assumptions'] and len(ass)==55
assert len(LC)==REC['local_clauses'] and zid-BASE_TOP==REC['local_vars'] and counts==REC['domains'] and hashlib.sha256(local_body).hexdigest()==REC['local_sha256']
assert REC['local_sha256']==M['local_sha256']
def clause(c):
 assert 0<=c<BASE_N+len(LC)
 return SAVED[c]if c<BASE_N else LC[c-BASE_N]
state={}
for x,w in REC['units_proof']:
 assert 1<=abs(x)<=zid and abs(x)not in state
 if w<0:assert 0<=-w-1<len(ass) and ass[-w-1]==x
 else:
  c=clause(w);assert x in c and all(y==x or state.get(abs(y))==-y for y in c)
 state[abs(x)]=x
if REC['conflict'] is not None:
 assert all(state.get(abs(y))==-y for y in clause(REC['conflict']))
 print("VERIFIED_DIRECT",cid,len(REC['units_proof']),flush=True)
else:
 CL=[]
 for w,c in REC['mapped_core']:
  orig=clause(w);assert all(state.get(abs(y)) in (None,-y)for y in orig)
  assert sorted(c)==sorted(y for y in orig if abs(y)not in state)
  CL.append(c)
 class UCP:
  def __init__(self,clauses):
   self.cl=[];self.occ=collections.defaultdict(list);self.units=[];self.empty=False
   for c in clauses:self.add(c)
  def add(self,c):
   c=tuple(dict.fromkeys(c))
   if any(-x in c for x in c):return
   if not c:self.empty=True
   if len(c)==1:self.units.append(c[0])
   i=len(self.cl);self.cl.append(c)
   for x in c:self.occ[x].append(i)
  def conflict(self,ass):
   if self.empty:return True
   vals={};st=[];sat=set();false=collections.defaultdict(int)
   def put(x):
    old=vals.get(abs(x))
    if old is not None:return old==x
    vals[abs(x)]=x;st.append(x);return True
   for x in list(ass)+self.units:
    if not put(x):return True
   p=0
   while p<len(st):
    x=st[p];p+=1;sat.update(self.occ.get(x,()))
    for i in self.occ.get(-x,()):
     if i in sat:continue
     false[i]+=1;c=self.cl[i]
     if false[i]<len(c)-1:continue
     # Early enqueued assignments may be seen before their index is processed.
     if any(vals.get(abs(y))==y for y in c):sat.add(i);continue
     unk=[y for y in c if abs(y)not in vals]
     if not unk:return True
     if len(unk)==1 and not put(unk[0]):return True
   return False
 U=UCP(CL);assert REC['rup']and REC['rup'][-1]==[]
 for j,c in enumerate(REC['rup']):
  assert U.conflict([-x for x in c]),('RUP failed',j,c);U.add(c)
 print("VERIFIED",cid,len(REC['units_proof']),len(CL),len(REC['rup']),len(want),"base witness clauses",flush=True)
