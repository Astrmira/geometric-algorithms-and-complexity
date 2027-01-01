import sys,itertools as it,math,random,json,collections as co
from fractions import Fraction as Q
def subsets(n):return range(1<<n)
def group_data(groups):
 n=sum(map(len,groups));masks=[sum(1<<j for j in g) for g in groups]
 def occ(x):return tuple((x&g).bit_count() for g in masks)
 return n,masks,occ
def precompute(groups):
 n,G,occ=group_data(groups);k=len(groups)
 S=[]
 for q in it.product(*[[-1]+g for g in groups]):
  J=tuple(j for j in q if j>=0);A=sum(1<<i for i,j in enumerate(q) if j>=0);M=sum(1<<j for j in J)
  pats={}
  for x in subsets(n):
   u=x&M;pats[u]=pats.get(u,0)|(1<<x)
  S.append((A,tuple(pats.values())))
 C={a:co.defaultdict(list) for a in range(1<<k)}
 for A in range(1<<k):
  for J in it.product(*[groups[i] if A>>i&1 else [-1] for i in range(k)]):
   H=sum(1<<j for j in J if j>=0);F=[j for j in J if j>=0]
   for x in subsets(n):
    if x&H:continue
    bits=0
    for zz in range(1<<len(F)):bits|=1<<(x+sum(1<<j for i,j in enumerate(F) if zz>>i&1))
    C[A][occ(x)].append(bits)
 return S,{a:list(c.values()) for a,c in C.items()}
def abstract_exhaust(groups):
 n,G,occ=group_data(groups);k=len(groups);S,C=precompute(groups);states=1<<(1<<n);checks=0;eq=0
 for F in range(states):
  sh=[a for a,p in S if all(F&x for x in p)]
  for A in range(1<<k):
   actual=sum(any(F&b==b for b in v) for v in C[A]);bound=sum(a&A==A for a in sh);assert actual<=bound
   checks+=1;eq+=actual==bound
 return {"groups":groups,"families":states,"color_mask_checks":checks,"equalities":eq}
def random_weighted():
 rng=random.Random(13297);out=[]
 for n,k in [(4,2),(5,3),(6,4)]:
  total=0;eq=0
  for q in range(200):
   F=[x for x in subsets(n) if rng.random()<0.35]
   W=[[rng.randrange(-3,4) for j in range(n)] for i in range(k)]
   O={tuple(sum(w[j] for j in range(n) if x>>j&1) for w in W) for x in F}
   sh=[J for z in range(min(n,k)+1) for J in it.combinations(range(n),z) if len({tuple(x>>j&1 for j in J) for x in F})==2**z]
   bound=sum(math.prod(abs(W[i][j]) for i,j in zip(I,J)) for J in sh for I in it.permutations(range(k),len(J)))
   assert len(O)<=bound;total+=1;eq+=len(O)==bound
  out.append({"n":n,"k":k,"weighted_exact_checks":total,"equalities":eq})
 return out
def rank(A):
 A=[list(map(Q,a)) for a in A];h=len(A);w=len(A[0]);j0=0
 for j in range(w):
  pivot=next((i for i in range(j0,h) if A[i][j]),None)
  if pivot is None:continue
  A[j0],A[pivot]=A[pivot],A[j0];v=A[j0][j];A[j0]=[x/v for x in A[j0]]
  for i in range(j0+1,h):
   if A[i][j]:
    v=A[i][j];A[i]=[x-v*y for x,y in zip(A[i],A[j0])]
  j0+=1
  if j0==h:break
 return j0
def polynomial_check(F,groups):
 n,G,occ=group_data(groups);k=len(groups);mx=10**3;a=[0]*n;b=[0]*n
 rng=random.Random(987)
 for i,g in enumerate(groups):
  for j,x in enumerate(g):a[x]=mx*(j+1)+rng.randrange(-50,51);b[x]=mx*(j+1)+rng.randrange(-50,51)
 results=[]
 for A in range(1<<k):
  # one source cube per projected cell lower vertex
  reps={}
  for J in it.product(*[groups[i] if A>>i&1 else [-1] for i in range(k)]):
   H=sum(1<<j for j in J if j>=0);B=[j for j in J if j>=0]
   for x in F:
    if x&H:continue
    if all(x+sum(1<<j for i,j in enumerate(B) if z>>i&1) in F for z in range(1<<len(B))):reps[occ(x)]=(x,H)
  if not reps:continue
  pts=[];missing=[]
  for J in it.product(*[(groups[i] if A>>i&1 else [-1]+groups[i]) for i in range(k)]):
   S=[j for j in J if j>=0];M=sum(1<<j for j in S);have={x&M for x in F};tau=next((sum((z>>i&1)<<j for i,j in enumerate(S)) for z in range(1<<len(S)) if sum((z>>i&1)<<j for i,j in enumerate(S)) not in have),None)
   pts.append(tuple(0 if j<0 else b[j] if tau is None or tau>>j&1 else a[j] for j in J));missing.append(tau is not None)
  basis=list(it.product(*[range(len(g)+1-(A>>i&1)) for i,g in enumerate(groups)]))
  E=[[math.prod(z**t for z,t in zip(pt,I)) for I in basis] for pt in pts];assert rank(E)==len(basis)
  val=[]
  for x,H in reps.values():
   row=[]
   for pt,miss in zip(pts,missing):
    w=math.prod(pt[i]-(a[j] if x>>j&1 else b[j]) for i,g in enumerate(groups) for j in g if not H>>j&1)
    if miss:assert w==0
    row.append(w)
   val.append(row)
  assert rank(val)==len(reps);assert len(reps)<=sum(not x for x in missing)
  results.append({"A":A,"cells":len(reps),"shattered":sum(not x for x in missing),"tensor_grid_rank":len(basis),"representative_rank":len(reps)})
 return {"F":F,"groups":groups,"a":a,"b":b,"results":results}
abstract=[]
for groups in [[[0,1,2,3]],[[0,1,2],[3]],[[0,1],[2,3]],[[0,1],[2],[3]],[[0],[1],[2],[3]]]:abstract.append(abstract_exhaust(groups))
polynomial=[polynomial_check([0,1,6,7],[[0,1,2]]),polynomial_check([0,1,12,14],[[0,1],[2,3]]),polynomial_check([0,1,2,3,4,5,6,7,8,9,10,11,12,13],[[0,1],[2,3]])]
print(json.dumps({"abstract_exhaustive":abstract,"weighted":random_weighted(),"exact_polynomial":polynomial},sort_keys=True))
