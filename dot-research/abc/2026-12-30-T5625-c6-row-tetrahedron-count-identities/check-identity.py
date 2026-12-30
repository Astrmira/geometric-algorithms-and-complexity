import itertools,math,json
from fractions import Fraction as Q
def det(A):
 A=[list(r) for r in A];n=len(A);sgn=1;prev=1
 for k in range(n-1):
  r=next((r for r in range(k,n) if A[r][k]),None)
  if r is None:return 0
  if r!=k:A[k],A[r]=A[r],A[k];sgn=-sgn
  p=A[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):A[i][j]=(p*A[i][j]-A[i][k]*A[k][j])//prev
   A[i][k]=0
  prev=p
 return sgn*A[-1][-1]
def rows(s,u):
 X=[]
 for x,y in zip(s,u):
  R=[Q(1),Q(x),Q(x*x),Q(y),Q(x*y)];D=math.lcm(*(v.denominator for v in R));X.append(tuple(int(D*v) for v in R))
 return X
def facets(X):
 n=len(X);F=set();count=0
 for I in itertools.combinations(range(n),4):
  A=[X[i] for i in I]
  c=[(-1)**j*det([r[:j]+r[j+1:] for r in A]) for j in range(5)]
  if not any(c):continue
  count+=1
  pos=neg=False;Z=[]
  for k,r in enumerate(X):
   v=sum(x*y for x,y in zip(r,c))
   if v>0:pos=True
   elif v<0:neg=True
   else:Z.append(k)
   if pos and neg:break
  if not (pos and neg):F.add(frozenset(Z))
 return F,count

def verify(name,s,u):
 X=rows(s,u);k=len(X);F,count=facets(X);F=list(F)
 G=set()
 for i,j in itertools.combinations(range(len(F)),2):
  g=F[i]&F[j]
  if len(g)>=3:G.add(g)
 P={g for g in G if len(g)>=4};tri=len(G)-len(P)
 E=[];cp=cc=cn=0
 for i,j in itertools.combinations(range(k),2):
  I=[f for f in F if i in f and j in f]
  minimal=set.intersection(*(set(f) for f in I)) if I else None
  if minimal=={i,j}:E.append((i,j))
  elif not I:cn+=1
  elif any({i,j}<=g for g in P):
   assert len(I)==2
   assert sum({i,j}<=g for g in P)==1
   cp+=1
  else:
   assert len(I)==1,(name,i,j,I)
   cc+=1
 T=sum(len(f)==4 for f in F);cyc=[];py=[]
 for f in F:
  if len(f)==4:continue
  bases=[g for g in P if g<=f]
  if bases:
   assert len(bases)==1 and len(f)==len(bases[0])+1
   py.append(f)
  else:cyc.append(f)
 assert all(sum(g<=f for f in py)==2 for g in P)
 assert len(py)==2*len(P)
 e=len(E);D=sum(len(g)-3 for g in P)
 assert sum(len(f)-3 for f in F)==e+D-k
 assert T==e-k-sum(len(f)-3 for f in cyc)-sum(len(g)-1 for g in P)
 assert cp==sum(len(g)*(len(g)-3)//2 for g in P)
 assert cc==sum((len(f)-3)*(len(f)-4)//2 for f in cyc)
 C=math.comb(k,2)-e
 assert C==cp+cc+cn and k-e+len(G)-len(F)==0
 assert T>=e-k-2*cc-Q(3,2)*cp
 assert T>=math.comb(k,2)-k-3*C and T>=3*k-e-Q(5,3)*D
 print(json.dumps(dict(stock=name,labels=k,facets=len(F),edges=e,triangular_2faces=tri,polygon_2faces=len(P),
  actual_tetrahedra=T,nontetra_cyclic=len(cyc),nontetra_pyramids=len(py),new_polygon_diagonals=D,
  facet_only_nonedges=cc,polygon_nonedges=cp,no_common_facet_pairs=cn,
  dense_lower=max(0,math.comb(k,2)-k-3*C),sparse_lower=str(max(0,3*k-e-Q(5,3)*D)),
  independent_support_candidates=count),sort_keys=True),flush=True)
for m,l in ((4,2),(8,2),(16,2),(8,3),(16,3),(10,4),(24,4),(25,5)):
 s=list(range(1,m+1))+[m+2+3*j for j in range(l)]
 u=[0]*m+[(x-1)*(x-2) for x in s[m:]]
 verify("base-chart-%d-%d"%(m,l),s,u)
for n in (6,8,12,16,24):
 s=list(range(1,n+1));u=[x**3 for x in s]
 verify("cyclic-%d"%n,s,u)
for n in (8,12,16):
 s=list(range(1,n+1));u=[0 if x<=n//2 else 1 for x in s]
 verify("two-polygon-%d"%n,s,u)
s=list(range(1,13));u=[0,0,0,0,1,2,3,4,7,11,17,29]
verify("multiple-chart",s,u)
