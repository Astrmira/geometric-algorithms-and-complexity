
import itertools as it,collections as co,json,random
from fractions import Fraction as Q
def partitions(n):
 if not n:return [()]
 P=[]
 def rec(w,m):
  if len(w)==n:P.append(tuple(tuple(i for i,x in enumerate(w) if x==j) for j in range(m+1)));return
  for j in range(m+2):rec(w+[j],max(m,j))
 rec([0],0);return P
def rank(A):
 if not A:return 0
 A=[list(map(Q,r)) for r in A];r=0
 for j in range(len(A[0])):
  k=next((i for i in range(r,len(A)) if A[i][j]),None)
  if k is None:continue
  A[r],A[k]=A[k],A[r];iv=A[r][j];A[r]=[x/iv for x in A[r]]
  for k in range(r+1,len(A)):
   if A[k][j]:
    t=A[k][j];A[k]=[a-t*b for a,b in zip(A[k],A[r])]
  r+=1
  if r==len(A):break
 return r
def comp(n,E):
 A=[set() for _ in range(n)]
 for a,b in E:A[a].add(b);A[b].add(a)
 seen=set();P=[]
 for a in range(n):
  if a in seen:continue
  todo=[a];seen.add(a)
  for z in todo:
   for w in A[z]:
    if w not in seen:seen.add(w);todo.append(w)
  P.append(tuple(sorted(todo)))
 return tuple(P)
def incidence(n,E):
 return [[int(b==i)-int(a==i) for a,b in E] for i in range(n)]
def reach(n,E):
 A=[set([i]) for i in range(n)]
 for a,b in E:A[a].add(b)
 for k in range(n):
  for i in range(n):
   if k in A[i]:A[i]|=A[k]
 return A
def tree(n,E):
 F=[]
 for a,b in E:
  P=comp(n,F)
  if not any(a in Q0 and b in Q0 for Q0 in P):F.append((a,b))
 return F
P=partitions(4);assert len(P)==15
E=[(a,b) for a,b in it.permutations(range(4),2) for _ in range(6)]
types={};out=[]
for B in P:
 c=len(B);idx={x:i for i,b in enumerate(B) for x in b}
 EI=[(a,b) for a,b in E if idx[a]==idx[b]];EC=[(idx[a],idx[b]) for a,b in E if idx[a]!=idx[b]]
 assert len(EI)+len(EC)==72 and comp(4,EI)==B
 M=incidence(4,EI);T=tree(4,EI);assert rank(M)==rank(incidence(4,T))==4-c
 MW=incidence(c,EC);assert rank(MW)==c-1
 free=len(EI)-4+c+27;codim=len(EC)-c+1
 assert free+codim==96
 if c==1:betti={};local={96:1}
 else:
  Z=co.Counter()
  for k in range(1,c+1):
   for word in it.product(range(k),repeat=c):
    if len(set(word))!=k:continue
    S=[(a,b) for a,b in it.combinations(range(c),2) if word[a]==word[b]]
    rS=c-len(comp(c,S))
    optional=sum(word[a]>=word[b] for a,b in EC)
    q=optional-rS-1;Z[q]+=1
  betti=dict(Z);local={q+free+1:m for q,m in Z.items()}
 key=tuple(sorted(map(len,B),reverse=True));rec={"internal":len(EI),"crossing":len(EC),"free_physical":free,"codim":codim,"quotient_multiplicity":sorted([len([1 for a,b in EC if (a,b)==ij]) for ij in it.permutations(range(c),2)]),"link_betti":betti,"local_betti":local}
 if key in types:assert types[key]["data"]==rec;types[key]["partition_count"]+=1
 else:types[key]={"data":rec,"partition_count":1}
 # Explicit positive-flow square-root sign-flip path endpoints: all nonremoved
 # directions positive and balanced; for this symmetric graph, copy counts suffice.
 for a,b in EI:
  R=EI.copy();R.remove((a,b))
  rr=reach(4,R)
  assert all(len({v for v in block if v in rr[u]})==len(block) for block in B for u in block)
 out.append(B)
ref=[]
for i,A in enumerate(P):
 for j,B in enumerate(P):
  if i==j:continue
  if all(any(set(b)<=set(a) for a in A) for b in B):
   ref.append((i,j))
covers=[(i,j) for i,j in ref if not any((i,k) in ref and (k,j) in ref for k in range(len(P)))]
assert len(covers)==31
# General independent flow-support controls: random directed cycle unions on 2..8 vertices,
# add arbitrary arcs; verify partition quotient block incidence and tree solve linear identity
rng=random.Random(71817);count=0;checks=[]
for n in range(2,9):
 for trial in range(60):
  E=list(it.permutations(range(n),2));E=[e for e in E if rng.random()<0.35]
  # Produce actual circulation as a sum of oriented cycle flows (weights integer).
  flow=[0]*len(E);rc=reach(n,E)
  for a,b in E:
   if a not in rc[b]:continue
   # find a directed path b->a and close it with a->b
   todo=[b];prev={b:None}
   for j in todo:
    for u,v in E:
     if u==j and v not in prev:prev[v]=u;todo.append(v)
    if a in prev:break
   path=[];j=a
   while j!=b:path.append((prev[j],j));j=prev[j]
   if rng.random()<0.6:
    for e in path+[(a,b)]:flow[E.index(e)]+=rng.randint(1,1)
  B=incidence(n,E);assert all(sum(a*b for a,b in zip(row,flow))==0 for row in B)
  S=[e for e,f in zip(E,flow) if f];Pi=comp(n,S);c=len(Pi);ix={x:i for i,b in enumerate(Pi) for x in b}
  EI=[e for e in E if ix[e[0]]==ix[e[1]]];EC=[e for e in E if ix[e[0]]!=ix[e[1]]]
  tree0=tree(n,S);assert rank(incidence(n,tree0))==n-c
  assert rank(incidence(n,S))==n-c
  r=reach(n,S);assert all(a in r[b] for a,b in S)
  quotient=[(ix[a],ix[b]) for a,b in EC]
  # Sum incidence rows blockwise: internal columns vanish, actual crossing columns
  # become precisely quotient incidence. This exact equality derives reduced constraints.
  C0=[[sum(B[i][j] for i in block) for j in range(len(E))] for block in Pi]
  CQ=incidence(c,quotient);cursor=0
  for j,e in enumerate(E):
   col=[row[j] for row in C0]
   if e in EI:assert not any(col)
   else:assert col==[row[cursor] for row in CQ];cursor+=1
  count+=1
print(json.dumps({"partition_count":len(P),"partition_records":P,"proper_refinement_pairs":len(ref),"cover_relations":covers,"types":{str(k):v for k,v in types.items()},"general_cycle_support_controls":count},sort_keys=True))
