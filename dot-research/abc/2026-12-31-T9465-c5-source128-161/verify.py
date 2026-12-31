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
RECORDS=[];want=set()
assert sorted(X['case']for X in M['cases'])==[128,161]
for X in M['cases']:
 b64=(root/X['proof_file']).read_text().strip()
 assert len(b64)==X['base64_length'] and hashlib.sha256(b64.encode()).hexdigest()==X['proof_b64_sha256']
 raw=gzip.decompress(base64.b64decode(b64,validate=True))
 assert len(raw)==X['raw_bytes'] and hashlib.sha256(raw).hexdigest()==X['raw_sha256']
 REC=json.loads(raw);assert REC['case']==X['case'] and REC['local_clauses']==0 and REC['local_vars']==0 and REC['conflict'] is None
 RECORDS.append((X,REC))
 W={w for x,w in REC['units_proof']if w>=0}|{w for w,c in REC['mapped_core']}
 assert W and min(W)>=0 and max(W)<M['base_clauses'];want.update(W)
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

# Source input assumption positions and exact orbit reconstruction.
R=json.loads((root/M['reps_file']).read_text());DATA=json.loads(gzip.decompress(base64.b64decode((root/M['high_file']).read_text())))
G={}
for x in DATA:
 i=x['rep'];es={tuple(e)for e in R[i]['E']}
 au=[p for p in it.permutations(range(5))if {tuple(sorted((p[a],p[b])))for a,b in es}==es]
 for row in x['survivors']:
  key=(i,min(tuple(sorted(sum((row[a]>>hh&1)<<j for j,a in enumerate(p))for hh in range(5,16)))for p in au))
  G.setdefault(key,[]).append(row)
assert len(G)==185

for X,REC in RECORDS:
 k,rows=list(G.items())[X['case']];row=rows[0];el={tuple(x)for x in R[k[0]]['E']};assert REC['rows']==row and k[0]==REC['rep']
 ass=[E((a,b))if (a,b)in el else-E((a,b))for a,b in C(LO,2)]
 ass.extend(E((a,b))if row[a]>>b&1 else-E((a,b))for a in LO for b in range(5,16))
 assert REC['assumptions'][:65]==ass
 assert all(6<=row[a].bit_count()+sum(a in e for e in el)<=7 for a in LO)
 need=[];state={}
 for x,w in REC['units_proof']:
  assert abs(x)not in state
  if w<0:
   assert 0<=-w-1<65 and x==ass[-w-1] and 1<=abs(x)<=120
   a,b=P[2][abs(x)-1];need.append([a,b,int(x>0)])
  else:
   c=SAVED[w];assert x in c and all(y==x or state.get(abs(y))==-y for y in c)
  state[abs(x)]=x
 assert need==X['needed_edges'] and len(need)==len(X['needed_edges'])
 CL=[]
 for w,c in REC['mapped_core']:
  orig=SAVED[w];assert all(state.get(abs(y))in (None,-y)for y in orig)
  assert sorted(c)==sorted(y for y in orig if abs(y)not in state)
  CL.append(c)
 def rup(clauses,ass):
  s={abs(x):x for x in ass}
  if any(s.get(abs(x))==-x for x in ass):return True
  while True:
   added=False
   for c in clauses:
    if any(s.get(abs(x))==x for x in c):continue
    u=[x for x in c if abs(x)not in s]
    if not u:return True
    if len(u)==1:s[abs(u[0])]=u[0];added=True
   if not added:return False
 assert REC['rup'][-1]==[]
 for c in REC['rup']:assert rup(CL,[-x for x in c]);CL.append(c)
 # Any target raw representative under a permutation satisfying the recorded needed
 # signed edges satisfies all antecedents of the contradiction. No local or
 # unreferenced raw assumption is required.
 assert len(X['targets'])==len({t['case']for t in X['targets']})
 sum_masks=0
 for target in X['targets']:
  k,rows=list(G.items())[target['case']];row=rows[0];el={tuple(e)for e in R[k[0]]['E']}
  assert row==target['rows'] and k[0]==target['rep'] and len(rows)==target['orbit_size']
  p=target['target_to_source'];assert sorted(p)==list(V) and set(p[:5])==set(LO);inv={s:t for t,s in enumerate(p)}
  for a,b,z in need:
   c,d=sorted((inv[a],inv[b]));assert c<5
   value=int((c,d)in el)if d<5 else((row[c]>>d)&1)
   assert value==z
  assert all(6<=row[a].bit_count()+sum(a in e for e in el)<=7 for a in LO)
  sum_masks+=len(rows)
 assert sum_masks==X['group_masks']
 print("VERIFIED_PARTIAL",len(X['targets']),sum_masks,len(need),len(REC['units_proof']),len(REC['mapped_core']),len(REC['rup']),flush=True)
 
print('COMPLETE_TWO_PARTIAL',sum(len(X['targets']) for X,REC in RECORDS),sum(X['group_masks']for X,REC in RECORDS),flush=True)
