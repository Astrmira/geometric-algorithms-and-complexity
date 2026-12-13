from itertools import combinations
p=127;G=(100,105)
def add(P,Q):
 if P is None:return Q
 if Q is None:return P
 x,y=P;u,v=Q
 if x==u and (y+v)%p==0:return None
 k=((v-y)*pow(u-x,-1,p) if x!=u else (3*x*x+1)*pow(2*y,-1,p))%p
 a=(k*k-x-u)%p;return (a,(k*(x-a)-y)%p)
O=[None]
for _ in range(126):O.append(add(O[-1],G))
assert O[-1] is None and len(set(O[:-1]))==126
assert all((y*y-x*x*x-x-1)%p==0 for x,y in O[1:-1])
def row(P):
 x,y=P;return [1,x,y,x*x,x*y,x**3,x*x*y,x**4]
def kernel(A):
 R=[list(a) for a in A];k=0;piv=[]
 for j in range(8):
  i=next((i for i in range(k,len(R)) if R[i][j]%p),None)
  if i is None:continue
  R[k],R[i]=R[i],R[k];t=pow(R[k][j]%p,-1,p)
  R[k]=[(z*t)%p for z in R[k]]
  for i in range(len(R)):
   if i!=k:
    t=R[i][j]%p;R[i]=[(z-t*u)%p for z,u in zip(R[i],R[k])]
  piv.append(j);k+=1
  if k==len(R):break
 assert k==7
 f=next(j for j in range(8) if j not in piv);v=[0]*8;v[f]=1
 for k,j in enumerate(piv):v[j]=(-R[k][f])%p
 return v
A=[row(P) for P in O[1:15]];n=0
for I in combinations(range(14),7):
 c=kernel([A[i] for i in I]);assert tuple(j for j,a in enumerate(A) if sum(v*w for v,w in zip(a,c))%p==0)==I;n+=1
assert n==3432
print('E(F_127), order-126 generator, complete exact 7-traces on 14 residues:',n)
