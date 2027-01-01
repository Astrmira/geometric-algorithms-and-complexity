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

def control(P,G):
 n=len(P);d=len(P[0]);r=d+1;k=len(G);M=exact_faces(P);m=list(map(len,G));C=[None]*n
 for i,g in enumerate(G):
  for j in g:C[j]=i
 cells=co.defaultdict(set)
 for F,S in M:
  a=[0]*k;b=[0]*k
  for x in S:a[C[x]]+=1
  for x in F:b[C[x]]+=1
  # Every projected cube covers precisely these unit-grid key cells.
  for y in it.product(*(range(2*x+1) for x in b)):
   z=tuple(2*x+y for x,y in zip(a,y));active=tuple(i for i,x in enumerate(z) if x%2);cells[active].add(z)
 target={}
 for j in range(min(k,r)+1):
  for A in it.combinations(range(k),j):
   R=[i for i in range(k) if i not in A]
   target[A]=math.prod(m[i] for i in A)*sum(math.prod(m[i] for i in I) for z in range(min(len(R),r-j)+1) for I in it.combinations(R,z))
 assert {A:len(L) for A,L in cells.items()}==target
 return {"d":d,"m":m,"N":n,"actual_faces":len(M),"color_masks":len(target),"occupancy":len(cells[()]),"graded_cells":sum(map(len,cells.values())),"fvector":dict(co.Counter({j:sum(len(v) for A,v in cells.items() if len(A)==j) for j in range(min(k,r)+1)}))}
data=json.loads(sys.stdin.read());out=[]
for b in data["banks"]:
 starts=[0]
 for W in b["microstocks"]:starts.append(starts[-1]+len(W))
 G=[list(range(starts[i],starts[i+1])) for i in range(len(starts)-1)]
 for E in (b["E"],2*b["E"]):
  P=[tuple(E*x+y for x,y in zip(p,v)) for p,W in zip(b["parents"],b["microstocks"]) for v in W]
  a=control(P,G);a["E"]=E;out.append(a)
print(json.dumps({"sharp_banks":out},sort_keys=True))