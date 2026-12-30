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
def check(m,l,mode):
 s=list(range(1,m+1))+[m+2+3*j for j in range(l)]
 if mode=="generic":u=[0]*m+[j*j+3*j+2 for j in range(l)]
 elif mode=="quadratic":u=[0]*m+[(x-1)*(x-2) for x in s[m:]]
 elif mode=="rational":u=[0]*m+[Q((x-2)*(x-3),x+1) for x in s[m:]]
 else:u=[0]*m+[1]*l
 X=rows(s,u);F,count=facets(X);G=frozenset(range(m))
 assert len(F) and all(u[j]>0 for j in range(m,m+l))
 edges=[frozenset((j,(j+1)%m)) for j in range(m)]
 S=[(sum(s[j] for j in e),math.prod(s[j] for j in e)) for e in edges]
 triple_hits=0;all_possible=set()
 for I in itertools.combinations(range(m,m+l),3):
  w=[Q(1)/(Q(u[j])*math.prod(s[j]-s[k] for k in I if k!=j)) for j in I]
  L=[sum(wj*s[j]**p for wj,j in zip(w,I)) for p in range(3)]
  assert any(L)
  hits=[i for i,(a,b) in enumerate(S) if L[2]-a*L[1]+b*L[0]==0]
  assert len(hits)<=2
  triple_hits+=len(hits);all_possible.update(hits)
 spoiled=set();tetra_for=set();T=[f for f in F if len(f)==4]
 for j,e in enumerate(edges):
  ext=[f for f in F if e<=f and not G<=f]
  assert ext and all(f&G==e for f in ext)
  if any(len(f-G)>=3 for f in ext):spoiled.add(j)
  else:
   assert all(len(f)==4 for f in ext)
   tetra_for.add(ext[0])
 assert spoiled<=all_possible and len(spoiled)<=2*math.comb(l,3)
 assert len(tetra_for)==m-len(spoiled)
 assert len(T)>=m-2*math.comb(l,3)
 if l==2:assert len(T)==m
 print(json.dumps(dict(base=m,outsiders=l,stock=mode,actual_facets=len(F),tetrahedra=len(T),
    lower_bound=max(0,m-2*math.comb(l,3)),actual_spoiled_edges=len(spoiled),pair_line_hits=triple_hits,
    independent_support_candidates=count,all_support_candidates=math.comb(m+l,4)),sort_keys=True),flush=True)
for m,l,mode in ((4,2,"generic"),(8,2,"generic"),(12,2,"constant"),(24,2,"generic"),
 (8,3,"quadratic"),(12,3,"rational"),(24,3,"generic"),(12,4,"quadratic"),(20,4,"rational"),
 (32,4,"generic"),(32,5,"quadratic"),(45,5,"rational")):check(m,l,mode)
