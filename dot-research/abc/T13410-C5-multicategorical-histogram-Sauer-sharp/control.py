import itertools as it,math,json,random,collections as co
from fractions import Fraction as Q
def hist(x,groups,q):return tuple(tuple(sum(x[j]==s for j in g) for s in range(q)) for g in groups)
def data(groups,q):
 n=sum(map(len,groups));X=list(it.product(range(q),repeat=n));Hs=co.defaultdict(int)
 for i,x in enumerate(X):Hs[hist(x,groups,q)]|=1<<i
 subsets=[]
 for Z in it.product(*[[J for u in range(min(len(g),q-1)+1) for J in it.combinations(g,u)] for g in groups]):
  S=tuple(j for J in Z for j in J);weight=math.prod(math.comb(q-1,len(J)) for J in Z);avoid=[]
  for f in it.product(range(q),repeat=len(S)):
   a=sum(1<<i for i,x in enumerate(X) if all(x[j]!=s for j,s in zip(S,f)));avoid.append(a)
  subsets.append((S,weight,avoid))
 return X,Hs,subsets
def bound_check(F,Hs,S):
 O=sum(bool(F&x) for x in Hs.values());bound=sum(w for _,w,A in S if all(F&u for u in A));assert O<=bound;return O,bound
out=[]
rng=random.Random(812416)
for q,groups,ex in [(3,[[0,1]],True),(3,[[0],[1]],True),(4,[[0,1]],True),(4,[[0],[1]],True),(3,[[0,1,2]],False),(3,[[0,1],[2]],False),(3,[[0],[1],[2]],False),(4,[[0,1],[2]],False)]:
 X,Hs,S=data(groups,q);eq=0;cnt=(1<<len(X)) if ex else 10000
 for i in range(cnt):
  F=i if ex else rng.getrandbits(len(X));a,b=bound_check(F,Hs,S);eq+=a==b
 full=(1<<len(X))-1;a,b=bound_check(full,Hs,S);assert a==b==math.prod(math.comb(len(g)+q-1,q-1) for g in groups)
 out.append({"q":q,"groups":groups,"exhaustive":ex,"families":cnt,"equalities":eq,"full_bound":b})
def solve(A,b):
 n=len(b);M=[list(map(Q,a))+[Q(x)] for a,x in zip(A,b)]
 for j in range(n):
  i=next(i for i in range(j,n) if M[i][j]);M[i],M[j]=M[j],M[i];v=M[j][j];M[j]=[x/v for x in M[j]]
  for i in range(n):
   if i!=j:
    a=M[i][j];M[i]=[x-a*y for x,y in zip(M[i],M[j])]
 return [a[-1] for a in M]
def rank(A):
 A=[list(map(Q,a)) for a in A];h=len(A);w=len(A[0]);j0=0
 for j in range(w):
  i=next((i for i in range(j0,h) if A[i][j]),None)
  if i is None:continue
  A[j0],A[i]=A[i],A[j0];p=A[j0][j];A[j0]=[x/p for x in A[j0]]
  for i in range(j0+1,h):
   if A[i][j]:
    a=A[i][j];A[i]=[x-a*y for x,y in zip(A[i],A[j0])]
  j0+=1
  if j0==h:break
 return j0
def comp(m,d):
 return [a for a in it.product(range(m+1),repeat=d) if sum(a)<=m]
def polynomial(F,groups,q):
 n=sum(map(len,groups));d=q-1
 base=[];dummy=[];L={}
 rng=random.Random(1003)
 for i,g in enumerate(groups):
  rows=[tuple([100000*t**j for j in range(d)]+[-100000*t**d]) for t in range(1,len(g)+d+1)]
  for j,a in zip(g,rows):
   for s in range(q):L[j,s]=tuple(w+rng.randrange(-20,21) for w in a)
  dummy.append(rows[len(g):])
 reps={}
 for x in F:reps[hist(x,groups,q)]=x
 choices=[list(it.combinations(g+[-j-1 for j in range(d)],d)) for g in groups]
 nodes=[];missing=[]
 for J in it.product(*choices):
  S=[j for I in J for j in I if j>=0];f=next((f for f in it.product(range(q),repeat=len(S)) if not any(all(x[j]!=a for j,a in zip(S,f)) for x in F)),None)
  miss=f is not None
  if f is None:f=(0,)*len(S)
  ff=dict(zip(S,f));pt=[]
  for i,I in enumerate(J):
   A=[L[j,ff[j]] if j>=0 else dummy[i][-j-1] for j in I];pt.append(solve([a[:-1] for a in A],[-a[-1] for a in A]))
  nodes.append(pt);missing.append(miss)
 basis=list(it.product(*[comp(len(g),d) for g in groups]))
 E=[[math.prod(z**t for p,a in zip(pt,I) for z,t in zip(p,a)) for I in basis] for pt in nodes]
 assert rank(E)==len(basis)
 P=[]
 for x in reps.values():
  row=[]
  for pt,miss in zip(nodes,missing):
   val=math.prod(sum(a*z for a,z in zip(L[j,x[j]][:-1],pt[i]))+L[j,x[j]][-1] for i,g in enumerate(groups) for j in g)
   if miss:assert val==0
   row.append(val)
  P.append(row)
 assert rank(P)==len(reps);assert len(reps)<=sum(not x for x in missing)
 return {"q":q,"groups":groups,"F":F,"tensor_nodes":len(nodes),"grid_rank":len(basis),"histograms":len(reps),"poly_rank":rank(P),"co_shatter_weight":sum(not x for x in missing),"zero_evaluations":sum(missing)}
# explicit small exact rank tests
polys=[
 polynomial([(0,0),(0,1),(1,0),(2,2)],[[0,1]],3),
 polynomial([(0,0,0),(0,1,0),(1,0,1),(2,2,2),(1,2,0),(2,1,1)],[[0,1],[2]],3),
 polynomial(list(it.product(range(4),repeat=2)),[[0,1]],4),
 polynomial([(0,1),(1,2),(2,3),(3,0),(0,3)],[[0],[1]],4)]
print(json.dumps({"histogram_bound_controls":out,"exact_polynomial_controls":polys},sort_keys=True))
