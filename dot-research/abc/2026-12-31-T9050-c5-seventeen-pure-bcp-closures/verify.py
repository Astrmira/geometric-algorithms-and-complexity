# Independent tuple-indexed full CNF, no prior propagation facts or partition pruning.
import itertools as it,collections,time,hashlib,json,base64,gzip,sys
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
RAW=gzip.decompress(base64.b64decode((root/M['result_file']).read_text()))
assert len(RAW)==M['raw_bytes'] and hashlib.sha256(RAW).hexdigest()==M['raw_sha256']
R0=json.loads(RAW);want=set()
for rec in R0:
 if rec['conflict'] is None:assert not rec.get('proof');continue
 want.add(rec['conflict']);want.update(w for x,w in rec['proof']if w>=0)
SAVED={};nc=0;h=hashlib.sha256();hfull=hashlib.sha256(b'p cnf 757710 6137899\n');occ=0;t0=time.time()
def add(c):
 global nc,occ
 c=list(c)
 if nc in want:SAVED[nc]=tuple(c)
 nc+=1;occ+=len(c);b=(' '.join(map(str,c))+' 0\n').encode();h.update(b);hfull.update(b)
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
RE=collections.defaultdict(list);RA=collections.defaultdict(list);RQ=collections.defaultdict(list)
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
     if x not in W:
      a=tuple(sorted(u+(x,)));add([-p,-A(a)]);RA[a].append(p)
   else:
    for a in (u,v):add([-p,-A(a)]);RA[a].append(p)
   for q in C(J,4):
    G=W-set(q)
    if G<=U or G<=K:add([-p,-Q(q)]);RQ[q].append(p)
 add(sel)
for e in P[2]:add([E(e),*RE[e]])
for t in P[3]:add([A(t),*RA[t]])
for q in P[4]:add([Q(q),*RQ[q]])
print('FULL',top,nc,h.hexdigest(),round(time.time()-t0,2),flush=True)
print('HEADER',top,nc,flush=True)
assert top==757710 and nc==6137899 and occ==18468879 and h.hexdigest()==M["base_body_sha256"]
assert set(SAVED)==want and len(want)==M['retained_original_clause_indices']
assert hfull.hexdigest()==M['base_full_dimacs_sha256']
print("FULL_BASE_DIMACS_SHA",hfull.hexdigest(),"retained_indices",len(want),flush=True)

# Independent raw mask orbit reconstruction; no propagated facts as input.
R=json.loads((root/M['reps_file']).read_text())
DATA=json.loads(gzip.decompress(base64.b64decode((root/M['high_file']).read_text())))
IDS=set(json.loads((root/M['ids_file']).read_text()))
G={}
for x in DATA:
 i=x['rep'];es={tuple(e)for e in R[i]['E']}
 au=[p for p in it.permutations(range(5))if {tuple(sorted((p[a],p[b])))for a,b in es}==es]
 for row in x['survivors']:
  key=(i,min(tuple(sorted(sum((row[a]>>h&1)<<j for j,a in enumerate(p))for h in range(5,16)))for p in au))
  G.setdefault(key,[]).append(row)
assert len(G)==185 and len(IDS)==len(R0)==98
assert [rec['case']for rec in R0]==sorted(IDS)
bycase=dict(enumerate(G.items()));covered=0;closed=[];nproof=0;degrees=collections.Counter()
for rec in R0:
 cid=rec['case'];k,rows=bycase[cid];row=rows[0]
 assert rec['rep']==k[0] and rec['rows']==row and rec['orbit_size']==len(rows)
 el={tuple(x)for x in R[k[0]]['E']}
 d=[row[a].bit_count()+sum(a in e for e in el)for a in LO]
 assert all(5<=x<=7 for x in d);degrees.update(d)
 ass=[E((a,b))if (a,b)in el else-E((a,b))for a,b in C(LO,2)]
 ass.extend(E((a,b))if row[a]>>b&1 else-E((a,b))for a in LO for b in range(5,16))
 assert len(ass)==65 and ass==rec['units']
 if rec['conflict'] is None:continue
 state={}
 for lit,w in rec['proof']:
  assert lit and 1<=abs(lit)<=top and abs(lit) not in state
  if w<0:assert 0<=-w-1<65 and ass[-w-1]==lit
  else:
   c=SAVED[w];assert lit in c
   assert all(x==lit or state.get(abs(x))==-x for x in c)
  state[abs(lit)]=lit
 assert all(state.get(abs(x))==-x for x in SAVED[rec['conflict']])
 closed.append(cid);covered+=len(rows);nproof+=len(rec['proof'])
 print("VERIFIED_CASE",cid,len(rows),d,len(rec['proof']),flush=True)
assert closed==M['closed_case_ids'];assert covered==M['closed_masks'];assert nproof==M['total_unit_witnesses'];assert dict(sorted(degrees.items()))=={int(k):v for k,v in M['actual_low_degree_counts'].items()}
print("VERIFIED",len(closed),covered,nproof,"actual low degrees",dict(sorted(degrees.items())),flush=True)
