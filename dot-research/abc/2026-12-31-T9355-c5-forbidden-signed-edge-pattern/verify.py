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

p=Path(sys.argv[1] if len(sys.argv)>1 else 'manifest.json');M=json.loads(p.read_text());root=p.parent
b=(root/M['proof_file']).read_text().strip();assert len(b)==M['base64_length'] and hashlib.sha256(b.encode()).hexdigest()==M['proof_b64_sha256']
raw=gzip.decompress(base64.b64decode(b,validate=True));assert len(raw)==M['raw_bytes'] and hashlib.sha256(raw).hexdigest()==M['raw_sha256']
REC=json.loads(raw);assert REC['case']==53
# All actual witness clause IDs are in the base prefix, none in the local
# catalogue or determinant/Radon/page suffix. Use only actual referenced E inputs.
want={w for x,w in REC['units_proof']if w>=0}|{w for w,c in REC['mapped_core']}
prefix=max(want)+1;assert prefix==M['prefix_clauses']
nc=0;occ=0;h=hashlib.sha256();SAVED={}
class Done(Exception):pass
def add(c):
 global nc,occ
 c=list(c)
 if nc in want:SAVED[nc]=tuple(c)
 nc+=1;occ+=len(c);h.update((' '.join(map(str,c))+' 0\n').encode())
 if nc==prefix:raise Done
def card(v,b,mode,guard=None):
 global top
 z={'atleast':CardEnc.atleast,'atmost':CardEnc.atmost,'equals':CardEnc.equals}[mode](lits=v,bound=b,top_id=top,encoding=EncType.seqcounter);top=max(top,z.nv)
 for c in z.clauses:add(c+([guard]if guard else []))
LO=(0,1,2,3,4)
try:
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
 
except Done:pass

assert nc==prefix and set(SAVED)==want and len(want)==M['retained_prefix_indices']
assert h.hexdigest()==M['prefix_body_sha256'] and occ==M['prefix_occurrences']
print("PREFIX",nc,occ,h.hexdigest(),len(want),flush=True)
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
k,rows=list(G.items())[53];row=rows[0];el={tuple(x)for x in R[k[0]]['E']};assert REC['rows']==row and k[0]==REC['rep']
ass=[E((a,b))if (a,b)in el else-E((a,b))for a,b in C(LO,2)]
ass.extend(E((a,b))if row[a]>>b&1 else-E((a,b))for a in LO for b in range(5,16))
assert REC['assumptions'][:65]==ass
need=[];state={}
for x,w in REC['units_proof']:
 assert abs(x)not in state
 if w<0:
  assert 0<=-w-1<65 and x==ass[-w-1] and 1<=abs(x)<=120
  a,b=P[2][abs(x)-1];need.append([a,b,int(x>0)])
 else:
  c=SAVED[w];assert x in c and all(y==x or state.get(abs(y))==-y for y in c)
 state[abs(x)]=x
assert need==M['needed_edges'] and len(need)==28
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
# Any target raw representative under a permutation satisfying the 28 needed
# signed edges satisfies all antecedents of the contradiction. No local or
# unreferenced raw assumption is required.
assert len(M['targets'])==len({t['case']for t in M['targets']})
sum_masks=0
for target in M['targets']:
 k,rows=list(G.items())[target['case']];row=rows[0];el={tuple(e)for e in R[k[0]]['E']}
 assert row==target['rows'] and k[0]==target['rep'] and len(rows)==target['orbit_size']
 p=target['target_to_source'];assert sorted(p)==list(V) and set(p[:5])==set(LO);inv={s:t for t,s in enumerate(p)}
 for a,b,z in need:
  c,d=sorted((inv[a],inv[b]));assert c<5
  value=int((c,d)in el)if d<5 else((row[c]>>d)&1)
  assert value==z
 sum_masks+=len(rows)
assert sum_masks==M['group_masks']
print("VERIFIED_PARTIAL",len(M['targets']),sum_masks,len(need),len(REC['units_proof']),len(REC['mapped_core']),len(REC['rup']),flush=True)
