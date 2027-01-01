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
def analyze(P,G,name):
 n=len(P);d=len(P[0]);r=d+1;M=exact_faces(P);m=list(map(len,G));C=[None]*n
 for j,g in enumerate(G):
  for i in g:assert C[i] is None;C[i]=j
 assert all(c is not None for c in C)
 byJ=co.Counter(F for F,S in M)
 assert byJ=={J:sum(math.comb(n-k,u) for u in range(min(n-k,r-k)+1)) for k in range(min(n,r)+1) for J in it.combinations(range(n),k)}
 euler=co.Counter();trace=co.Counter();cellhist=co.Counter()
 for F,S in M:
  a=[0]*len(G);k=[0]*len(G)
  for j in S:a[C[j]]+=1
  for j in F:k[C[j]]+=1
  if not F:trace[tuple(a)]+=1
  for v in it.product(*(range(1,x) if x else (0,) for x in k)):
   sig=tuple(x+y for x,y in zip(a,v));dim=len(F)-sum(x>0 for x in k);euler[sig]+=(-1)**dim;cellhist[dim]+=1
 assert set(euler)==set(trace)
 bound=sum(math.prod(m[i] for i in I) for j in range(min(len(G),r)+1) for I in it.combinations(range(len(G)),j))
 assert sum(euler.values())==bound
 assert sum(trace.values())==sum(math.comb(n,j) for j in range(min(n,r)+1))
 return {"name":name,"d":d,"P":P,"groups":G,"N":n,"m":m,"outcomes":len(trace),"traces":sum(trace.values()),"Euler_sum":bound,"nonunit":[{"sigma":list(s),"chi":euler[s],"vertices":trace[s]} for s in sorted(euler) if euler[s]!=1],"cube_count":len(M),"fiber_cellhist":dict(cellhist),"Euler_hist":dict(sorted(co.Counter(euler.values()).items()))}
res=[]
res.append(analyze([[2,0],[-1,2],[-1,-1],[0,0]],[[0,1,2],[3]],"triangle surrounds blue"))
res.append(analyze([[-5],[-3],[-2],[0],[1],[5],[8]],[[0,3,5],[1,4],[2,6]],"interval interlaced"))
res.append(analyze([[0,0],[1,1]],[[0],[1]],"n smaller than rank"))
rng=random.Random(183727)
for d,N,m in [(2,8,2),(2,10,2),(2,12,3),(3,10,2),(3,12,2),(3,15,3),(4,12,2)]:
 G=[list(range(i*m,(i+1)*m)) for i in range(N//m)]
 for trial in range(100):
  P=[[rng.randrange(-20,21) for _ in range(d)] for i in range(N)];A=list(range(N));rng.shuffle(A);GG=[[A[i] for i in g] for g in G]
  try:r=analyze(P,GG,"interlaced GP")
  except AssertionError:continue
  res.append(r);break
 else:raise RuntimeError("GP search failed")
print(json.dumps({"banks":res},sort_keys=True))