
import sys,json,itertools as it,math,functools,random
from fractions import Fraction as Q
import sympy as sy
d=json.loads(sys.stdin.read());X0=d['X'];rng=random.Random(1104121)
def det(A):
 A=[list(map(int,r)) for r in A];D=1;sg=1
 for i in range(len(A)-1):
  k=next((j for j in range(i,len(A)) if A[j][i]),None)
  if k is None:return 0
  if k!=i:A[k],A[i]=A[i],A[k];sg=-sg
  a=A[i][i]
  for j in range(i+1,len(A)):
   for k in range(i+1,len(A)):
    b=A[j][k]*a-A[j][i]*A[i][k];assert b%D==0;A[j][k]=b//D
   A[j][i]=0
  D=a
 return sg*A[-1][-1]
def prep(X):
 P=[tuple(x)+(sum(z*z for z in x),) for x in X];V=[x+(1,) for x in P];n=len(X)
 D={I:det([V[j] for j in I]) for I in it.combinations(range(n),5)};assert all(D.values())
 C={};R={}
 for I in it.combinations(range(n),6):
  w=[(-1)**j*D[tuple(k for k in I if k!=i)] for j,i in enumerate(I)]
  g=functools.reduce(math.gcd,w);w=tuple(x//g for x in w);assert min(sum(x>0 for x in w),sum(x<0 for x in w))>=2;C[I]=w
  if sum(x<0 for x in w)==2:sg=1
  elif sum(x>0 for x in w)==2:sg=-1
  else:continue
  w=tuple(x*sg for x in w);e=tuple(i for i,z in zip(I,w) if z<0);R.setdefault(e,[]).append((I,w))
 return P,V,D,C,R
def all_matchings(A):
 if not A:yield ();return
 a=A[0]
 for M in all_matchings(A[1:]):yield M
 for j in range(1,len(A)):
  for M in all_matchings(A[1:j]+A[j+1:]):yield ((a,A[j]),)+M
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def eqcore(matched,V,R,groups,idx,core):
 # stationary stress from each group's first internal circuit
 rows=[];W=[];ids=[]
 for e in core:
  I,w=next((I,w) for I,w in R[groups[e]] if all(idx[j] in core for j,a in zip(I,w) if a>0))
  row=[0]*len(V);p=[Q(0)]*len(core);S=sum(a for a in w if a>0)
  for j,a in zip(I,w):
   row[j]=a
   if a>0:p[core.index(idx[j])]+=Q(a,S)
  rows.append(row);W.append(p);ids.append(I)
 L=sy.Matrix(W).T-sy.eye(len(core));nul=L.nullspace();assert len(nul)>=1
 # For minimal core used here rank1 stationary, all positive.
 assert len(nul)==1
 pi=[Q(x) for x in nul[0]]
 if pi[0]<0:pi=[-x for x in pi]
 assert min(pi)>0;pi=[x/sum(pi) for x in pi]
 st=[q/sum(x for x in row if x>0) for q,row in zip(pi,rows)]
 den=math.lcm(*(x.denominator for x in st));lam=[int(x*den) for x in st];g=functools.reduce(math.gcd,lam);lam=[x//g for x in lam]
 assert min(lam)>0 and all(dot(lam,[row[j] for row in rows])==0 for j in range(len(V)))
 return {"core_pairs":[groups[e] for e in core],"internal_witnesses":ids,"transition_matrix":[list(map(str,p)) for p in W],"stationary":list(map(str,pi)),"positive_integer_height_relation":lam,"rows":rows}
def test(M,bank):
 P,V,D,C,R=bank;n=len(P)
 if not M:return {"status":"empty"}
 if len(M)>4:return {"status":"outside_dimension"}
 if sy.Matrix([[P[b][j]-P[a][j] for j in range(4)] for a,b in M]).rank()!=len(M):return {"status":"dependent"}
 groups=list(M)+[(i,) for i in range(n) if not any(i in e for e in M)];idx={a:i for i,e in enumerate(groups) for a in e};U=set(range(len(groups)));order=[]
 constraints=[(i,tuple(sorted(set(idx[j] for j,a in zip(I,w) if a>0))),I,w) for i,e in enumerate(M) for I,w in R.get(e,[])]
 while U:
  bad={i for i,Q0,I,w in constraints if i in U and set(Q0)<=U}
  if bad==U:break
  i=min(U-bad);U.remove(i);order.append(i)
 if U:
  core=sorted(U)
  # find minimal subcore by exact subset deletion search (r<=4)
  for k in range(1,len(core)):
   A=[Q0 for Q0 in it.combinations(core,k) if all(any(a==q and set(B)<=set(Q0) for a,B,I,w in constraints) for q in Q0)]
   assert not A
  assert len(core)==4
  # independently all four pairs nonedge within the same 8 induced labels.
  U0={j for i in core for j in groups[i]}
  assert all(any(set(I)<=U0 for I,w in R.get(groups[i],[])) for i in core)
  return {"status":"blocked","stress":eqcore(M,V,R,groups,idx,core)}
 # exact compatible regular lifting: increasing positive heights with large base
 T=2+max([0]+[sum(a for a in w if a>0) for i,Q0,I,w in constraints])
 ranks={a:len(groups)-1-j for j,a in enumerate(order)};h=[T**ranks[idx[i]] for i in range(n)]
 assert all(dot(w,[h[j] for j in I])>0 for i,Q0,I,w in constraints)
 # resolve every circuit equality without changing prescribed strict signs
 K=2+max(sum(abs(a) for a in w) for I,w in C.items());t=[K**i for i in range(n)]
 perturb={I:dot(w,[t[j] for j in I]) for I,w in C.items()};assert all(perturb.values())
 s=1+max(abs(x) for x in perturb.values());h=[s*a+b for a,b in zip(h,t)]
 circh={I:dot(w,[h[j] for j in I]) for I,w in C.items()};assert all(circh.values())
 assert all(circh[I]* (1 if C[I]==w else -1)>0 for i,Q0,I,w in constraints)
 lower=[]
 for I in D:
  good=True
  for j in range(n):
   if j in I:continue
   J=tuple(sorted(I+(j,)));a=C[J][J.index(j)]
   if a*circh[J]<0:good=False;break
  if good:lower.append(I)
 assert all(any(set(e)<=set(F) for F in lower) for e in M)
 return {"status":"regular","max_height_bits":max(x.bit_length() for x in h),"lower_facets":len(lower),"prescribed_pairs":len(M)}
B=prep(X0);stats={};blocked=[];maxbits=0;checks=0
for M in all_matchings(tuple(range(8))):
 z=test(M,B);stats[z["status"]]=stats.get(z["status"],0)+1
 if z["status"]=="blocked":blocked.append({"matching":M,**z["stress"]})
 if z["status"]=="regular":maxbits=max(maxbits,z["max_height_bits"]);checks+=1
assert len(blocked)==1 and blocked[0]["matching"]==((0,2),(1,3),(4,6),(5,7))
randomstats={};randomblocked=[]
for n in (8,10,12):
 for k in range(4):
  while True:
   X=[[rng.randint(-100,100) for i in range(3)] for j in range(n)]
   try:B=prep(X);break
   except AssertionError:pass
  for j in range(20):
   A=rng.sample(range(n),8);M=tuple(sorted(tuple(sorted(A[i:i+2])) for i in range(0,8,2)))
   z=test(M,B);randomstats[z["status"]]=randomstats.get(z["status"],0)+1
   if z["status"]=="regular":maxbits=max(maxbits,z["max_height_bits"])
   if z["status"]=="blocked":randomblocked.append({"X":X,"matching":M,"stress":z["stress"]})
print(json.dumps({"sample_matching_counts":stats,"sample_blocked":blocked,"random_4_matching_counts":randomstats,"random_blocked_controls":randomblocked,"max_height_bits":maxbits,"sample_direct_lower_hull_replay":checks},sort_keys=True))
