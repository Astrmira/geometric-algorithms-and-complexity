import sys,json,itertools as it,math,random,collections as co
def det(A):
 A=[list(r) for r in A];n=len(A);base=1;sg=1
 if not n:return 1
 for i in range(n-1):
  k=next((k for k in range(i,n) if A[k][i]),None)
  if k is None:return 0
  if k!=i:A[k],A[i]=A[i],A[k];sg=-sg
  a=A[i][i]
  for j in range(i+1,n):
   for k in range(i+1,n):
    b=A[j][k]*a-A[j][i]*A[i][k];assert b%base==0;A[j][k]=b//base
   A[j][i]=0
  base=a
 return sg*A[-1][-1]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def exact_faces(P):
 n=len(P);d=len(P[0]);r=d+1
 # Ordinary affine GP; for n<r test rank by minors.
 for I in it.combinations(range(n),min(n,r)):
  A=[tuple(P[i])+(1,) for i in I];assert any(det([[a[j] for j in J] for a in A]) for J in it.combinations(range(r),len(I)))
 if n<r:return {(tuple(i for i,a in enumerate(s) if a==2),tuple(i for i,a in enumerate(s) if a==1)) for s in it.product((0,1,2),repeat=n)}
 H=[tuple(p)+(sum(x*x for x in p),1) for p in P]+[tuple(0 for _ in range(d))+(1,0)]
 out=set();checks=0
 for I in it.combinations(range(n+1),r):
  A=[H[i] for i in I];w=[(-1)**j*det([a[:j]+a[j+1:] for a in A]) for j in range(r+1)]
  assert any(w);z=[dot(w,a) for a in H];assert all((a==0)==(i in I) for i,a in enumerate(z))
  J=[i for i in I if i<n]
  for sg in (-1,1):
   if sg*z[n]>0:continue
   S={i for i in range(n) if sg*z[i]>0}
   for state in it.product((0,1,2),repeat=len(J)):
    F=tuple(i for i,a in zip(J,state) if a==2)
    U=tuple(sorted(S|{i for i,a in zip(J,state) if a==1}))
    out.add((F,U));checks+=1
 return out

def graded(P,G,name):
 n=len(P);d=len(P[0]);r=d+1;M=exact_faces(P);m=list(map(len,G));C=[None]*n
 for j,g in enumerate(G):
  for i in g:C[i]=j
 E=co.Counter()
 for F,S in M:
  a=[0]*len(G);k=[0]*len(G)
  for i in S:a[C[i]]+=1
  for i in F:k[C[i]]+=1
  # doubled integer/half-integer positions: 1,...,2k−1 for k>0
  for v in it.product(*(range(1,2*x) if x else (0,) for x in k)):
   sig=tuple(2*x+y for x,y in zip(a,v));dim=len(F)-sum(x>0 for x in k);E[sig]+=(-1)**dim
 Acounts=co.Counter();Achi=co.Counter();h=co.defaultdict(co.Counter)
 for s,w in E.items():
  A=tuple(i for i,x in enumerate(s) if x%2);Acounts[A]+=1;Achi[A]+=w;h[len(A)][w]+=1
 target={}
 for k in range(min(len(G),r)+1):
  for A in it.combinations(range(len(G)),k):
   R=[i for i in range(len(G)) if i not in A]
   target[A]=math.prod(m[i] for i in A)*sum(math.prod(m[i] for i in J) for j in range(min(len(R),r-k)+1) for J in it.combinations(R,j))
 assert dict(Achi)==target
 f=co.Counter();w=co.Counter()
 for A,n in Acounts.items():f[len(A)]+=n;w[len(A)]+=Achi[A]
 assert sum((-1)**i*v for i,v in w.items())==1
 if r in f:assert f[r]<=w[r] and all(x>=1 for x in h[r])
 return {"name":name,"d":d,"m":m,"actual_f":dict(f),"Euler_weighted_f":dict(w),"fiber_Euler_hist_by_dim":{str(k):dict(v) for k,v in sorted(h.items())},"color_masks":len(Achi)}
banks=json.loads(sys.stdin.read())["banks"]
print(json.dumps({"graded":[graded(b["P"],b["groups"],b["name"]) for b in banks]},sort_keys=True))