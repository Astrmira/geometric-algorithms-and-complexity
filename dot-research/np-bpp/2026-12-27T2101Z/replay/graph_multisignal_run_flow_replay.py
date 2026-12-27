#!/usr/bin/env python3
"""Fixed unplanted multi-path pod flow LP, exact certificates, Markov rounding and exhaustive mask comparison."""
import random,itertools,json,hashlib,sys
from fractions import Fraction as Q
from collections import defaultdict
import numpy as np
from scipy.optimize import linprog
from scipy.sparse import lil_matrix
rng=random.Random(20261231)
P=3; F=8; n=16
want=[0,1,0,1,0,1,0,1]
paths=[]
for i in range(P):
    a=[2*i]*6+[2*i+1]*6+[6]*2+[7]*2
    rng.shuffle(a);paths.append(a)
# base DAG: vertex 0=start, internal vertices 1+2*(r-1)+b, final terminal last
V=2*n+2; sink=V-1
def node(r,b):return 1+2*(r-1)+b
edges=[]
for l in range(1,n+1):
  for r in range(l,n+1):
    for b in (0,1):
      edges.append((0 if l==1 else node(l-1,1-b),node(r,b),l,r,b,int(l>1)))
for b in (0,1):edges.append((node(n,b),sink,0,0,b,0))
E=len(edges);out=[[] for _ in range(V)];inn=[[] for _ in range(V)]
for e,(u,v,*_) in enumerate(edges):out[u].append(e);inn[v].append(e)
hit=lambda i,f,e: edges[e][2]>0 and edges[e][4]==want[f] and f in paths[i][edges[e][2]-1:edges[e][3]]
C=[];eq=[];rhs=[];ub=[];urhs=[]
def var(c=0):C.append(c);return len(C)-1
def constraint(d,b=0):eq.append({k:z for k,z in d.items() if z});rhs.append(b)
def add(d,k,z):d[k]=d.get(k,0)+z
base=[[var(ed[-1]) for ed in edges] for i in range(P)]
for i in range(P):
 for u in range(sink):
  d={}
  for e in out[u]:add(d,base[i][e],1)
  for e in inn[u]:add(d,base[i][e],-1)
  constraint(d,int(u==0))
T=[{} for _ in range(F)]
for i in range(P):
 for f in sorted(set(paths[i])):
  y={(e,h):var() for e in range(E) for h in (0,1) if edges[e][0] or h==0}
  for e in range(E):
   d={base[i][e]:-1}
   for h in (0,1):
    if (e,h) in y:add(d,y[e,h],1)
   constraint(d)
  for u in range(1,sink):
   for h in (0,1):
    d={}
    for e in out[u]:add(d,y[e,h],1)
    for e in inn[u]:
     for hp in (0,1):
      if (e,hp) in y and int(bool(hp or hit(i,f,e)))==h:add(d,y[e,hp],-1)
    constraint(d)
  for e in inn[sink]:T[f][y[e,1]]=-1
for f in range(F):
 d=T[f].copy();d[var(1)]=-1;ub.append(d);urhs.append(-1)
def mat(rows):
 A=lil_matrix((len(rows),len(C)),dtype=float)
 for i,d in enumerate(rows):
  for j,z in d.items():A[i,j]=z
 return A.tocsr()
res=linprog(C,A_ub=mat(ub),b_ub=urhs,A_eq=mat(eq),b_eq=rhs,bounds=(0,None),method='highs')
assert res.success,res.message
rat=lambda a:Q(float(a)).limit_denominator(10**6)
x=list(map(rat,res.x));de=list(map(rat,res.eqlin.marginals));du=list(map(rat,res.ineqlin.marginals))
assert min(x)>=0 and max(du)<=0
dot=lambda d,x:sum((z*x[k] for k,z in d.items()),Q(0))
assert all(dot(d,x)==b for d,b in zip(eq,rhs))
assert all(dot(d,x)<=b for d,b in zip(ub,urhs))
dual=[Q(0)]*len(C)
for d,z in list(zip(eq,de))+list(zip(ub,du)):
 for k,v in d.items():dual[k]+=v*z
assert all(z<=c for z,c in zip(dual,C))
L=sum((a*b for a,b in zip(C,x)),Q(0))
assert L==sum((a*b for a,b in zip(rhs,de)),Q(0))+sum((a*b for a,b in zip(urhs,du)),Q(0))
face_diagnostic=None
if '--fractional' in sys.argv:
 # Fixed secondary diagnostic after primary optimum was observed integral.
 # Min/max mass of first-path initial-one arcs, holding primary objective exactly L.
 primary_eq=eq+[{j:c for j,c in enumerate(C) if c}];primary_rhs=rhs+[int(L)]
 assert L.denominator==1
 a=[0]*len(C)
 for e in out[0]:
  if edges[e][4]==1:a[base[0][e]]=1
 sols=[];ext=[]
 for sign in (1,-1):
  obj=[sign*z for z in a]
  rr=linprog(obj,A_ub=mat(ub),b_ub=urhs,A_eq=mat(primary_eq),b_eq=primary_rhs,bounds=(0,None),method='highs')
  assert rr.success
  xx=list(map(rat,rr.x));dd=list(map(rat,rr.eqlin.marginals));uu=list(map(rat,rr.ineqlin.marginals))
  assert min(xx)>=0 and max(uu)<=0
  assert all(dot(d,xx)==b for d,b in zip(primary_eq,primary_rhs))
  assert all(dot(d,xx)<=b for d,b in zip(ub,urhs))
  dual2=[Q(0)]*len(C)
  for d,z in list(zip(primary_eq,dd))+list(zip(ub,uu)):
   for k,v in d.items():dual2[k]+=v*z
  assert all(z<=c for z,c in zip(dual2,obj))
  assert sum((a*b for a,b in zip(obj,xx)),Q(0))==sum((a*b for a,b in zip(primary_rhs,dd)),Q(0))+sum((a*b for a,b in zip(urhs,uu)),Q(0))
  ext.append(sum((a*b for a,b in zip(a,xx)),Q(0)));sols.append(xx)
 x=[(u+v)/2 for u,v in zip(*sols)]
 assert all(dot(d,x)==b for d,b in zip(primary_eq,primary_rhs)) and all(dot(d,x)<=b for d,b in zip(ub,urhs))
 face_diagnostic=dict(first_path_initial_one_mass_minmax=list(map(str,ext)),all_exact_primal_dual_verified=True,fractional_common_arc_count=sum(x[j].denominator>1 for js in base for j in js),primary_face_optimum=str(L))
flows=[[x[j] for j in js] for js in base]
trans=[{} for _ in range(P)]
for i in range(P):
 for u in range(sink):
  mass=sum(flows[i][e] for e in out[u])
  if mass:
   trans[i][u]=[(e,flows[i][e]/mass) for e in out[u] if flows[i][e]]
# suffix switch expectation and failure probabilities; actual Markov flow
S=[{} for _ in range(P)];N=[[{} for f in range(F)] for i in range(P)]
for i in range(P):
 S[i][sink]=Q(0)
 for f in range(F):N[i][f][sink]=Q(1)
 for u in range(sink-1,-1,-1):
  if u not in trans[i]:continue
  S[i][u]=sum((p*(edges[e][-1]+S[i][edges[e][1]]) for e,p in trans[i][u]),Q(0))
  for f in range(F):
   N[i][f][u]=sum((p*N[i][f][edges[e][1]] for e,p in trans[i][u] if not hit(i,f,e)),Q(0))
# condition current prefix; exact deterministic CE
state=[0]*P; seen=[0]*P; cost=0; bits=[[] for _ in range(P)]
def est():
 a=Q(cost)+sum(S[i][state[i]] for i in range(P))
 for f in range(F):
  w=Q(1)
  for i in range(P):w*=0 if (seen[i]>>f)&1 else N[i][f][state[i]]
  a+=w
 return a
initial=est();trace=[str(initial)]
for i in range(P):
 while state[i]!=sink:
  old=state[i]; oldsee=seen[i]; oldcost=cost; opts=[];before=est()
  for e,p in trans[i][old]:
   u,v,l,r,b,c=edges[e];state[i]=v;cost=oldcost+c;seen[i]=oldsee|sum(1<<f for f in range(F) if hit(i,f,e))
   opts.append((est(),e,p))
  assert sum((a*p for a,e,p in opts),Q(0))==before
  val,e,p=min(opts,key=lambda z:(z[0],z[1]))
  u,v,l,r,b,c=edges[e];state[i]=v;cost=oldcost+c;seen[i]=oldsee|sum(1<<f for f in range(F) if hit(i,f,e))
  if l:bits[i].extend([b]*(r-l+1))
  assert est()==val and val<=before
  trace.append(str(val))
assert all(len(z)==n for z in bits)
def evalword(bits):
 sw=sum(sum(x!=y for x,y in zip(z,z[1:])) for z in bits);mask=0
 for i,z in enumerate(bits):
  for a,b in zip(paths[i],z):
   if b==want[a]:mask|=1<<a
 return sw+F-mask.bit_count(),sw,mask
D=evalword(bits);assert D[0]==est()<=initial
# Independent exact word enumeration and OR mask DP
local=[]
for i in range(P):
 d={}
 for w in range(1<<n):
  z=[(w>>k)&1 for k in range(n)];mask=0
  for a,b in zip(paths[i],z):
   if b==want[a]:mask|=1<<a
  sw=sum(x!=y for x,y in zip(z,z[1:]))
  if mask not in d or (sw,w)<d[mask]:d[mask]=(sw,w)
 local.append(d)
dp={0:(0,())}
for d in local:
 nxt={}
 for a,(cost,ws) in dp.items():
  for b,(sw,w) in d.items():
   m=a|b;z=(cost+sw,ws+(w,))
   if m not in nxt or z<nxt[m]:nxt[m]=z
 dp=nxt
opt,ws,mask=min((sw+F-m.bit_count(),ws,m) for m,(sw,ws) in dp.items())
exactbits=[[(w>>k)&1 for k in range(n)] for w in ws];assert evalword(exactbits)[0]==opt and L<=opt<=D[0]
# Every pod's original 6-row witness: use each physical signal port bit in fixed row order
podports=[[] for _ in range(F)]
for i,p in enumerate(paths):
 for j,f in enumerate(p):podports[f].append((i,j))
assert all(len(q)==6 for q in podports)
def actual_semantic(bits):
 # each pod privately has 3 variables, rows two opposite signs for each cycle edge
 d=[]; witness=[]
 for f,ports in enumerate(podports):
  best=min((sum(not (bits[i][j]==want[f] or priv[k//2]==1-k%2 or priv[(k//2+1)%3]==1-k%2) for k,(i,j) in enumerate(ports)),priv) for priv in itertools.product((0,1),repeat=3))
  assert best[0]==int(not any(bits[i][j]==want[f] for i,j in ports))
  d.append(best[0]);witness.append(best[1])
 return d,witness
pd,pw=actual_semantic(bits);assert sum(pd)+D[1]==D[0]
data=dict(seed=20261231,paths=paths,want=want,ports=P*n,base_arcs=E,LP_variables=len(C),LP_equalities=len(eq),LP_inequalities=len(ub),LP_exact_primal_dual_verified=True,LP_lower=str(L),Markov_initial_expected=str(initial),conditional_trace=trace,rounded_words=bits,rounded_cost=D[0],rounded_switches=D[1],rounded_mask=D[2],rounded_pod_defects=pd,pod_private_witness=pw,exact_optimum=opt,exact_words=exactbits,exact_local_mask_counts=[len(d) for d in local],local_words_enumerated=P*(1<<n),actual_semantic_witness_verified=True,nonplanted=True)
# Build all actual proper signed rows, occurrence chains, independent equality guards and fillers.
source_rows=[];source_word=[0]*P;signal_occ={};pod_rowids=[]
for f,ports in enumerate(podports):
 priv=list(range(len(source_word),len(source_word)+3));source_word.extend(pw[f]);ids=[]
 for k,(i,j) in enumerate(ports):
  rid=len(source_rows);ids.append(rid);signal_occ[i,j]=rid
  source_rows.append(((i,want[f]),(priv[k//2],1-k%2),(priv[(k//2+1)%3],1-k%2)))
 pod_rowids.append(ids)
word=[];rows=[];chains=[[] for _ in source_word];copies={}
def new(b=0):word.append(int(b));return len(word)-1
def row(*lits):
 assert len(lits)==3 and len({v for v,a in lits})==3;rows.append(tuple(lits));return len(rows)-1
over={(rid,i):bits[i][j] for (i,j),rid in signal_occ.items()}
for rid,r in enumerate(source_rows):
 outrow=[]
 for v,b in r:
  c=new(over.get((rid,v),source_word[v]));chains[v].append(c);copies[rid,v]=c;outrow.append((c,b))
 row(*outrow)
for i in range(P):chains[i]=[copies[signal_occ[i,j],i] for j in range(n)]
def force():
 q,a,b,c=[new() for _ in range(4)]
 for rr in (((q,0),(a,1),(b,1)),((q,0),(a,0),(b,0)),((q,0),(a,1),(b,0)),((a,0),(b,1),(c,1)),((a,0),(b,1),(c,0))):row(*rr)
 return q
linkowners=[]
for ch in chains:
 ids=[]
 for u,v in zip(ch,ch[1:]):
  start=len(rows);p,q=force(),force();row((u,0),(v,1),(p,1));row((u,1),(v,0),(q,1));ids.extend(range(start,len(rows)))
 linkowners.append(ids)
cnt=[[0,0] for _ in word]
for r in rows:
 for v,b in r:cnt[v][b]+=1
deficit=[]
for v,(neg,pos) in enumerate(cnt):
 a,b=next((a,b) for a,b in ((2,3),(3,2)) if neg<=a and pos<=b)
 deficit +=[(v,0)]*(a-neg)+[(v,1)]*(b-pos)
while len(deficit)%3:
 q=new();deficit +=[(q,0)]*2+[(q,1)]*3
fresh=[]
for lit in deficit:
 a,b=new(),new();fresh.extend((a,b));row(lit,(a,0),(b,0))
for k in range(0,len(fresh),3):
 a,b,c=fresh[k:k+3]
 for S0 in ({a,b},{b,c},{a},{c}):row(*[(v,int(v in S0)) for v in (a,b,c)])
false=lambda r:not any(word[v]==b for v,b in r)
physical=sum(false(r) for r in rows);assert physical==D[0]
assert sum(false(rows[q]) for q in itertools.chain.from_iterable(linkowners[:P]))==D[1]
assert [sum(false(rows[q]) for q in qs) for qs in pod_rowids]==pd
assert sum(false(rows[q]) for q in itertools.chain.from_iterable(linkowners[P:]))==0
assert len({tuple(sorted(r)) for r in rows})==len(rows)
cnt=[[0,0] for _ in word];adj=[set() for _ in word]
for r in rows:
 for v,b in r:cnt[v][b]+=1;adj[v].update(u for u,a in r)
assert all(sorted(c)==[2,3] for c in cnt)
reached={0};stack=[0]
while stack:
 for v in adj[stack.pop()]-reached:reached.add(v);stack.append(v)
assert len(reached)==len(word)
data.update(secondary_optimal_face_diagnostic=face_diagnostic,physical_n=len(word),physical_m=len(rows),physical_D=physical,physical_all_rows_verified=True,proper_distinct_balanced_connected=True,physical_sha256=hashlib.sha256(json.dumps(rows,separators=(',',':')).encode()).hexdigest())
print(json.dumps(data,indent=2,sort_keys=True))
