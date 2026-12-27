#!/usr/bin/env python3
"""Fixed translation gauge of the exact archived ID0 quartet; no bank retuning."""
import collections,hashlib,io,json,pathlib,runpy,sys
from contextlib import redirect_stdout
base=pathlib.Path(__file__).parent
source=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else base/"graph_petrank_ID0_source_rows.json"
bank_script=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else base/"graph_petrank_ID0_giant_phase_dyadic_replay.py"
witness_path=pathlib.Path(sys.argv[3]) if len(sys.argv)>3 else None
# Reuse the exact previously frozen bank construction, hiding its already reported replay.
saved=sys.argv[:];sys.argv=[str(bank_script),str(source)]
with redirect_stdout(io.StringIO()):
    d=runpy.run_path(str(bank_script))
sys.argv=saved
edges,N,o,q,nv,rows,occ,owned,bank,pbank=[d[k] for k in ("edges","N","o","q","nv","rows","occ","owned","bank","pbank")]
decode,gradient,sq=d["decode"],d["gradient"],d["sq"]
V=2*N; nvars=2*V+nv
def parity(x):return x.bit_count()&1
def normal(S):
    a,b=sorted(S);h=[h for h in (1,2,3) if parity(h&(a^b))==0]
    assert len(h)==1;return h[0]
def mask(v,h):
    return sum(1<<(2*v+i) for i in (0,1) if h>>i&1)
sets=[set(i for i,M in enumerate(bank) if e in M) for e in range(len(edges))]
assert all(len(S)==edges[e][-1] for e,S in enumerate(sets))
EQS=[];names=[]
def eq(coef,rhs,name):EQS.append((coef,rhs));names.append(name)
def union_check(sets):
    masks=[0]*V
    for e,S in enumerate(sets):
        a,b,*_=edges[e]; s=sum(1<<i for i in S)
        for v in (a,N+b):
            assert masks[v]&s==0;masks[v]|=s
    assert set(masks)=={15}
union_check(sets)
class DSU:
    def __init__(self,n):self.p=list(range(n))
    def f(self,i):
        while self.p[i]!=i:self.p[i]=self.p[self.p[i]];i=self.p[i]
        return i
    def u(self,i,j):
        i,j=self.f(i),self.f(j)
        if i!=j:self.p[max(i,j)]=min(i,j)
single=DSU(V); doubles=[]; sizes=collections.Counter()
for e,S in enumerate(sets):
    a,b,*_=edges[e];b+=N;sizes[len(S)]+=1
    if len(S)==1:
        single.u(a,b)
        for j in (0,1):eq(mask(a,1<<j)^mask(b,1<<j),0,["singleton",e,j])
    elif len(S)==2:
        h=normal(S);doubles.append((a,b,h))
        eq(mask(a,h)^mask(b,h),0,["double",e,h])
    else:assert len(S)==0
comps=sorted({single.f(i) for i in range(V)});ids={v:i for i,v in enumerate(comps)}
dirs={h:DSU(len(comps)) for h in (1,2,3)}
for a,b,h in doubles:dirs[h].u(ids[single.f(a)],ids[single.f(b)])
dir_sizes={str(h):len({dirs[h].f(i) for i in range(len(comps))}) for h in dirs}
hard_count=len(EQS)
affine=[]
for k,(v,lit,j) in enumerate(occ):
    b=pbank[0][k];h=(pbank[1][k]^b)|((pbank[2][k]^b)<<1)
    assert h and all(pbank[a][k]==(b^parity(a&h)) for a in range(4))
    W=N+(2*o+k);eq(mask(W,h)^(1<<(2*V+v)),b,["coherence",k,v,h,b])
    affine.append([h,b])
# Exact greedy maximal consistent soft subset, with derivation masks.
basis={}; dropped=[];proof=None;hard_rank=None
for i,(row,rhs) in enumerate(EQS):
    if i==hard_count:hard_rank=len(basis);hard_basis=dict(basis)
    der=1<<i
    while row:
        p=row.bit_length()-1
        if p not in basis:
            basis[p]=(row,rhs,der);break
        rr,bb,dd=basis[p];row^=rr;rhs^=bb;der^=dd
    else:
        if rhs:
            assert i>=hard_count
            dropped.append(i-hard_count)
            if proof is None:proof=[j for j in range(i+1) if (der>>j)&1]
assert hard_rank is not None
sol=0
for p in sorted(basis):
    row,rhs,_=basis[p]
    if parity(row&sol)^rhs:sol|=1<<p
assert all(parity(row&sol)==rhs for row,rhs in EQS[:hard_count])
actual_dropped=[i-hard_count for i,(row,rhs) in enumerate(EQS) if i>=hard_count and parity(row&sol)!=rhs]
assert actual_dropped==dropped
if proof:
    rr=bb=0
    for j in proof:r,b=EQS[j];rr^=r;bb^=b
    assert rr==0 and bb==1
trans=[(sol>>(2*v))&3 for v in range(V)]
x=[(sol>>(2*V+v))&1 for v in range(nv)]
newsets=[]
for e,S in enumerate(sets):
    a,b,*_=edges[e];Sa={i^trans[a] for i in S};Sb={i^trans[N+b] for i in S}
    assert Sa==Sb;newsets.append(Sa)
union_check(newsets)
newbank=[set(e for e,S in enumerate(newsets) if a in S) for a in range(4)]
assert all(sum(e in M for M in newbank)==len(sets[e]) for e in range(len(edges)))
p,wt,yt=decode(newbank[0])
assert all(p[k]==(b^parity(h&trans[N+2*o+k])) for k,(h,b) in enumerate(affine))
assert [k for k,(v,_,_) in enumerate(occ) if x[v]!=p[k]]==dropped
major=[int(2*sum(p[k] for k in ks)>len(ks)) for ks in owned]
f=sum(x[occ[k][0]]!=occ[k][1] for k in wt)
fm=sum(major[occ[k][0]]!=occ[k][1] for k in wt)
u=sum(not any(x[v]==b for v,b in r) for r in rows)
um=sum(not any(major[v]==b for v,b in r) for r in rows)
assert u<=f<=len(dropped)
phase_basis={}
for k,(h,b) in enumerate(affine):
    r=mask(N+2*o+k,h)
    for lead,(rr,bb,der) in sorted(hard_basis.items(),reverse=True):
        if (r>>lead)&1:r^=rr
    while r:
        lead=r.bit_length()-1
        if lead not in phase_basis:phase_basis[lead]=r;break
        r^=phase_basis[lead]
res={"phase_orbit_dimension":len(phase_basis),"distinct_original_bank_phase_words":len({tuple(z) for z in pbank}),"translated_state0_matches_original_phase_indices":[j for j,z in enumerate(pbank) if z==p],"source_id":d["src"].get("id"),"physical_vertices":V,"actual_edges":len(edges),"state_support_sizes":dict(sorted(sizes.items())),
     "singleton_components":len(comps),"direction_components":dir_sizes,"unknowns":nvars,"hard_equations":hard_count,
     "hard_rank":hard_rank,"coherence_equations":o,"coefficient_rank":len(basis),"augmented_rank":len(basis)+bool(dropped),
     "full_coherence_feasible":not dropped,"first_conflict_core":{"total_equations":len(proof),"soft_occurrences":[j-hard_count for j in proof if j>=hard_count]} if proof else None,
     "greedy_maximal_consistent_soft_retained":o-len(dropped),"dropped_soft_occurrences":len(dropped),
     "actual_state0_transitions":sq(gradient(p)),"actual_fitted_false_designated":f,"actual_fitted_unsatisfied":u,
     "actual_majority_false_designated":fm,"actual_majority_unsatisfied":um,
     "matching_sha256":hashlib.sha256(json.dumps(sorted(newbank[0]),separators=(",",":")).encode()).hexdigest(),
     "fitted_truth_sha256":hashlib.sha256(bytes(x)).hexdigest(),"majority_truth_sha256":hashlib.sha256(bytes(major)).hexdigest()}
print(json.dumps(res,sort_keys=True,indent=2))
if witness_path:
    w={"translations":trans,"fitted_truth":x,"majority_truth":major,"dropped_soft_occurrences":dropped,"state0_matching":sorted(newbank[0]),"Wtest":wt,
       "first_core_equation_ids":proof or [],"first_core_names":[names[j] for j in proof or []]}
    witness_path.write_text(json.dumps(w,sort_keys=True,separators=(",",":"))+"\n")
