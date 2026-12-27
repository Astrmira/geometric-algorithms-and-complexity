#!/usr/bin/env python3
"""Fixed ID0 local C6 affine envelope, unique E/O extension, default E on tie."""
import collections,hashlib,io,json,pathlib,runpy,sys
from contextlib import redirect_stdout
base=pathlib.Path(__file__).parent
source=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else base/"graph_petrank_ID0_source_rows.json"
bank_script=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else base/"graph_petrank_ID0_giant_phase_dyadic_replay.py"
witness_path=pathlib.Path(sys.argv[3]) if len(sys.argv)>3 else None
saved=sys.argv[:];sys.argv=[str(bank_script),str(source)]
with redirect_stdout(io.StringIO()):d=runpy.run_path(str(bank_script))
sys.argv=saved
edges,N,o,q,nv,rows,occ,owned,bank,pbank=[d[k] for k in ("edges","N","o","q","nv","rows","occ","owned","bank","pbank")]
decode=d["decode"];V=2*N;nvars=2*V+nv
def parity(x):return x.bit_count()&1
def normal(S):
 a,b=sorted(S);return next(h for h in (1,2,3) if not parity(h&(a^b)))
def mask(v,h):return sum(1<<(2*v+i) for i in (0,1) if h>>i&1)
def eq(row,rhs,name):EQS.append((row,rhs));names.append(name)
def rank_insert(r,basis):
 while r:
  p=r.bit_length()-1
  if p not in basis:basis[p]=r;return True
  r^=basis[p]
 return False
def is_E(d):return all(((d>>i)^(d>>(i+1)))&1==0 for i in (0,2,4))
def is_O(d):return all(((d>>i)^(d>>((i+1)%6)))&1==0 for i in (1,3,5))
def K(d):
 a=[(d>>i)&1 for i in range(6)]
 return sum(a)%2==0 and all(not(a[(i-1)%6] and not a[i] and a[(i+1)%6]) for i in range(6))
sets=[set(i for i,M in enumerate(bank) if e in M) for e in range(len(edges))]
assert all(len(S)==edges[e][-1] for e,S in enumerate(sets))
EQS=[];names=[];sing=[[] for _ in rows];doubles=[[] for _ in range(V)]
def clause_of(e):
 t,k=edges[e][2:4]
 if t in ("WT","YT"):return k
 assert t=="G";return occ[k//2][2]
for e,S in enumerate(sets):
 a,b,*_=edges[e];b+=N
 if len(S)==2:
  h=normal(S);eq(mask(a,h)^mask(b,h),0,["double",e,h]);doubles[a].append(e);doubles[b].append(e)
 elif len(S)==1:sing[clause_of(e)].append((a,b,e))
 else:assert len(S)==0
for k,(v,lit,j) in enumerate(occ):
 b=pbank[0][k];h=(pbank[1][k]^b)|((pbank[2][k]^b)<<1)
 assert h and all(pbank[a][k]==b^parity(a&h) for a in range(4))
 eq(mask(N+2*o+k,h)^(1<<(2*V+v)),b,["coherence",k,v])
hard_count=len(EQS);types=collections.Counter();expanded=[];clause_data=[]
for j,sg in enumerate(sing):
 assert len(sg)==6
 adj=collections.defaultdict(list)
 for a,b,e in sg:adj[a].append((b,e));adj[b].append((a,e))
 assert len(adj)==6 and all(len(v)==2 for v in adj.values())
 cyc=[min(adj)];prev=-1;cedges=[]
 while True:
  cur=cyc[-1];ne,e=next((v,e) for v,e in sorted(adj[cur]) if v!=prev)
  cedges.append(e)
  if ne==cyc[0]:break
  cyc.append(ne);prev=cur;assert len(cyc)<=6
 assert len(cyc)==len(cedges)==6
 ports=[];forms=[]
 for v in cyc:
  assert len(doubles[v])==1
  e=doubles[v][0];ports.append(e)
  forms.append((mask(v,normal(sets[e])),int(0 in sets[e])))
 P={sum((a in sets[e])<<i for i,e in enumerate(ports)) for a in range(4)}
 assert len(P) in (2,4) and all(K(z) for z in P)
 E=all(is_E(z) for z in P);O=all(is_O(z) for z in P)
 typ=("ambiguous" if E and O else "unique_E" if E else "unique_O" if O else "maximal_plane")
 types[typ]+=1
 Q={z for z in range(64) if is_E(z)} if E else {z for z in range(64) if is_O(z)} if O else P
 assert P<=Q and all(K(z) for z in Q)
 if len(Q)>len(P):expanded.append(j)
 anchor=min(Q);normbasis={}
 for a in range(1,64):
  if all(parity(a&(z^anchor))==0 for z in Q) and rank_insert(a,normbasis):
   row=0;rhs=parity(a&anchor)
   for i,(r,b) in enumerate(forms):
    if a>>i&1:row^=r;rhs^=b
   eq(row,rhs,["clause_plane",j,a,typ])
 clause_data.append((cyc,cedges,ports,forms,P,Q))
# Exact coefficient and augmented ranks, first explicit contradiction.
basis={};proof=None;hard_rank=None
for i,(r,b) in enumerate(EQS):
 if i==hard_count:hard_rank=len(basis)
 der=1<<i
 while r:
  p=r.bit_length()-1
  if p not in basis:basis[p]=(r,b,der);break
  rr,bb,dd=basis[p];r^=rr;b^=bb;der^=dd
 else:
  if b and proof is None:proof=[j for j in range(i+1) if der>>j&1]
res={"source_id":d["src"].get("id"),"variables":nv,"clauses":q,"physical_vertices":V,
     "actual_edges":len(edges),"unknowns":nvars,"hard_double_and_coherence_equations":hard_count,"hard_rank":hard_rank,
     "expanded_clauses":len(expanded),"local_plane_types":dict(sorted(types.items())),
     "total_equations":len(EQS),"coefficient_rank":len(basis),"augmented_rank":len(basis)+bool(proof),
     "full_enlarged_coherence_feasible":proof is None}
w={"expanded_clause_ids":expanded}
if proof is not None:
 rr=bb=0
 for j in proof:r,b=EQS[j];rr^=r;bb^=b
 assert rr==0 and bb==1
 res["first_conflict_core"]={"total_equations":len(proof),"actual_clause_plane_ids":sorted({names[j][1] for j in proof if names[j][0]=="clause_plane"}),
                             "coherence_occurrences":sorted({names[j][1] for j in proof if names[j][0]=="coherence"})}
 w.update(first_core_equation_ids=proof,first_core_names=[names[j] for j in proof])
else:
 sol=0
 for p in sorted(basis):
  r,b,_=basis[p]
  if parity(r&sol)^b:sol|=1<<p
 assert all(parity(r&sol)==b for r,b in EQS)
 M=set()
 for e,S in enumerate(sets):
  if len(S)==2:
   a,b,*_=edges[e];va=(sol>>(2*a))&3;vb=(sol>>(2*(N+b)))&3
   assert (va in S)==(vb in S)
   if va in S:M.add(e)
 for cyc,ce,ports,forms,P,Q in clause_data:
  pat=sum((e in M)<<i for i,e in enumerate(ports));assert pat in Q
  need=63^pat
  for sub in range(64):
   cover=0;sel=[];ok=True
   for i,e in enumerate(ce):
    if sub>>i&1:
     pair=(1<<i)|(1<<((i+1)%6))
     if cover&pair:ok=False;break
     cover|=pair;sel.append(e)
   if ok and cover==need:
    M.update(sel);break
  else:assert False
 p,wt,yt=decode(M);x=[(sol>>(2*V+v))&1 for v in range(nv)]
 assert all(p[k]==x[v] for k,(v,b,j) in enumerate(occ))
 assert all(any(x[v]==b for v,b in row) for row in rows)
 res.update(actual_unsatisfied=0,matching_sha256=hashlib.sha256(json.dumps(sorted(M),separators=(",",":")).encode()).hexdigest())
 w.update(truth=x,state0_matching=sorted(M),Wtest=wt)
print(json.dumps(res,sort_keys=True,indent=2))
if witness_path:witness_path.write_text(json.dumps(w,sort_keys=True,separators=(",",":"))+"\n")
