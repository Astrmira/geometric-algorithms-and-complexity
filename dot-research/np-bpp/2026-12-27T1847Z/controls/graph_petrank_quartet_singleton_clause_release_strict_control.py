#!/usr/bin/env python3
"""Deterministic signed two-block quartet control for singleton release."""
import itertools,json
# vA,zA,vB,zB,w,u, all positive except u in B2.
rows=[((0,1),(4,1),(1,1)),((0,1),(5,1),(1,1)),((2,1),(4,1),(3,1)),((2,1),(5,0),(3,1))]
q=len(rows);o=3*q;N=3*o+q;V=2*N;nv=6
occ=[(v,b,j,j//2,l) for j,row in enumerate(rows) for l,(v,b) in enumerate(row)]
owned=[[] for _ in range(nv)]
for k,(v,b,j,block,l) in enumerate(occ):owned[v].append(k)
nxt=[None]*o
for ks in owned:
 for i,k in enumerate(ks):nxt[k]=ks[(i+1)%len(ks)]
edges=[];wv={};yv={};wt={};yt={};gar={}
def add(a,b,key,w):
 e=len(edges);edges.append((a,b,key,w));return e
for k in range(o):
 for p in [0,1]:
  y=k if p==0 else nxt[k];z=2*k+1-p
  wv[k,p]=add(z,2*o+k,("WV",k,p),2)
  yv[z]=add(2*o+y,z,("YV",y,k,p),2)
for j in range(q):
 for l in range(3):
  k=3*j+l;z=2*k+occ[k][1];c=2 if l==0 else 1
  wt[j,l]=add(z,2*o+o+j,("WT",j,l),c)
  yt[j,l]=add(2*o+o+j,z,("YT",j,l),c)
for z in range(2*o):
 k=z//2;used=z%2==occ[k][1];qz=2+((2 if k%3==0 else 1) if used else 0)
 gar[z]=add(z,z,("G",z),4-qz)
def decode(M):
 assert len(M)==N and len({edges[e][0] for e in M})==N and len({edges[e][1] for e in M})==N
 p=[None]*o;tests=[None]*q
 for e in M:
  key=edges[e][2]
  if key[0]=="WV":p[key[1]]=key[2]
  if key[0]=="WT":tests[key[1]]=key[2]
 assert all(p[3*j+l]==occ[3*j+l][1] for j,l in enumerate(tests))
 coherent=all(len({p[k] for k in ks})==1 for ks in owned)
 return p,tests,coherent
bank=[]
for state in range(4):
 a=state&1;b=(state>>1)&1;p=[None]*o;wsel=[None]*q;ysel=[None]*q
 for block in (0,1):
  bb=b^block;j=2*block
  p[3*j:3*j+3]=[a,1-a,1-a]
  p[3*(j+1):3*(j+1)+3]=[bb,1-b,1-bb] # shared u phase1-b globally, B2 negative
  wsel[j]=0 if a else (1 if not bb else 2)
  wsel[j+1]=0 if bb else (1 if not a else 2)
  ysel[j:j+2]=wsel[j:j+2] if a==bb else wsel[j:j+2][::-1]
 W={wv[k,p[k]] for k in range(o)}|{wt[j,l] for j,l in enumerate(wsel)}
 S={edges[e][0] for e in W};assert len(S)==o+q
 Ytest={yt[j,l] for j,l in enumerate(ysel)};SY={edges[e][1] for e in Ytest}
 assert len(SY)==q and SY<=S
 M=W|Ytest|{yv[z] for z in S-SY}|{gar[z] for z in range(2*o) if z not in S}
 assert decode(M)[0]==p;bank.append(M)
sets=[set(i for i,M in enumerate(bank) if e in M) for e in range(len(edges))]
assert all(len(S)==edges[e][3] for e,S in enumerate(sets))
# Linear equations for q states. Singleton edges tagged by owning actual clause.
def parity(x):return x.bit_count()&1
def mask(v,h):return sum(1<<(2*v+i) for i in (0,1) if h>>i&1)
def normal(S):
 a,b=sorted(S);return next(h for h in (1,2,3) if not parity(h&(a^b)))
def clause_of(e):
 key=edges[e][2]
 if key[0] in ("WT","YT"):return key[1]
 assert key[0]=="G";return occ[key[1]//2][2]
hard=[];single=[[] for _ in rows];pbank=[decode(M)[0] for M in bank]
for e,S in enumerate(sets):
 a,b,*_=edges[e];b+=N
 if len(S)==1:single[clause_of(e)].append((a,b,next(iter(S))))
 elif len(S)==2:
  h=normal(S);hard.append((mask(a,h)^mask(b,h),0))
for k,(v,lit,j,block,l) in enumerate(occ):
 b=pbank[0][k];h=(pbank[1][k]^b)|((pbank[2][k]^b)<<1)
 assert all(pbank[a][k]==b^parity(a&h) for a in range(4))
 hard.append((mask(N+2*o+k,h)^(1<<(2*V+v)),b))
def solve(E):
 basis={}
 for r,b in E:
  while r:
   p=r.bit_length()-1
   if p not in basis:basis[p]=(r,b);break
   rr,bb=basis[p];r^=rr;b^=bb
  else:
   if b:return None
 sol=0
 for p in sorted(basis):
  r,b=basis[p]
  if parity(r&sol)^b:sol|=1<<p
 return sol
def eqsingle(j):
 return [(mask(a,1)^mask(b,1),0) for a,b,_ in single[j]]+[(mask(a,2)^mask(b,2),0) for a,b,_ in single[j]]
assert all(len(s)==6 and len({v for a,b,c in s for v in (a,b)})==6 for s in single)
baseline=solve(hard+sum((eqsingle(j) for j in range(q)),[]))
results={"translation_feasible":baseline is not None,"coherent_original_states":[decode(M)[2] for M in bank]}
found=None;tested=0
for j in range(q):
 local=sorted({v for a,b,c in single[j] for v in (a,b)})
 rest=hard+sum((eqsingle(k) for k in range(q) if k!=j),[])
 for vals in itertools.product(range(4),repeat=len(local)):
  d=dict(zip(local,vals))
  if any((d[a]==s)!=(d[b]==s) for a,b,s in single[j]):continue
  tested+=1
  fixed=[(mask(v,1<<i),(d[v]>>i)&1) for v in local for i in (0,1)]
  sol=solve(rest+fixed)
  if sol is not None:
   found=(j,sol);break
 if found:break
results["one_release_feasible"]=found is not None;results["local_assignments_tested"]=tested
if found:
 j,sol=found;states=[(sol>>(2*v))&3 for v in range(V)];M=set()
 for e,S in enumerate(sets):
  a,b,*_=edges[e]
  assert (states[a] in S)==(states[N+b] in S)
  if states[a] in S:M.add(e)
 p,t,coh=decode(M);assert coh
 x=[(sol>>(2*V+v))&1 for v in range(nv)]
 assert all(any(x[v]==b for v,b in row) for row in rows)
 results.update(released_clause=j,truth=x,phase=p,selected_positions=t,actual_states=states,state0_matching=sorted(M))
print(json.dumps(results,sort_keys=True,indent=2))
