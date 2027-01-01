from fractions import Fraction as F
from math import isqrt,comb
import itertools as it,json,time
N=7;k=2;u=1;v=3;P0=2000000000153;zz=1111742743656;ii=122555298454
p=P0;assert p%(4*N)==1 and all(p%j for j in range(3,isqrt(p)+1,2)) and p%2
assert zz!=1 and pow(zz,N,p)==1 and ii*ii%p==p-1
Z=[pow(zz,j,p) for j in range(N)];inv=lambda x:pow(int(x)%p,-1,p)
def rf(A,aug=0):
 A=[[x%p for x in row] for row in A];r=0;piv=[]
 for j in range(len(A[0])-aug):
  q=next((q for q in range(r,len(A)) if A[q][j]),None)
  if q is None:continue
  A[r],A[q]=A[q],A[r];v=inv(A[r][j]);A[r]=[x*v%p for x in A[r]]
  for i in range(len(A)):
   if i!=r and A[i][j]:
    v=A[i][j];A[i]=[(x-v*y)%p for x,y in zip(A[i],A[r])]
  piv.append(j);r+=1
  if r==len(A):break
 return A,piv
def null(A):
 R,piv=rf(A);n=len(A[0])
 return [tuple(int(j==k) if j not in piv else -R[piv.index(j)][k]%p for j in range(n)) for k in range(n) if k not in piv]
def c(t):
 a=48*inv(73)%p;b=55*inv(73)%p
 return (a*Z[t%N]%p,a*Z[-t%N]%p,b*Z[k*t%N]%p,b*Z[-k*t%N]%p)
C=[c(t) for t in range(N)]
def dot(a,b):return (a[0]*b[1]+a[1]*b[0]+a[2]*b[3]+a[3]*b[2])*inv(2)%p
V=[0,u,v]
eq=[[1,1,1,1],[(dot(C[t],C[u])-dot(C[t],C[0]))%p for t in V]+[0],[(dot(C[t],C[v])-dot(C[t],C[0]))%p for t in V]+[0]]
R,piv=rf(eq,1);assert piv==[0,1,2]
alpha=[r[-1] for r in R];assert sum(alpha)%p==1
def point(T):return tuple(sum(a*C[i%N][j] for a,i in zip(alpha,T))%p for j in range(4))
U=[(t,(t+u)%N,(t+v)%N) for t in range(N)]
D=[((t+u+v)%N,(t+v)%N,(t+u)%N) for t in range(N)]
T=U+D;assert len({tuple(sorted(x)) for x in T})==2*N
PP=[point(T0) for T0 in T];assert len(set(PP))==2*N
rho2=dot(PP[0],PP[0]);assert all(dot(x,x)==rho2 for x in PP)
rho=138259500937;assert rho*rho%p==rho2
w=[F(17,100),F(4,5),F(31,100)];s=sum(x*x for x in w);B=[2*x/(1+s) for x in w]+[(s-1)/(1+s)]
bm=[b.numerator*inv(b.denominator)%p for b in B]
Q=[(bm[0]+ii*bm[1])%p,(bm[0]-ii*bm[1])%p,(bm[2]+ii*bm[3])%p,(bm[2]-ii*bm[3])%p]
poles=[tuple(rho*x*Z[f*t%N]%p for x,f in zip(Q,(1,-1,k,-k))) for t in range(N)]
# All incidences and symbolic role/product cancellation.
S=[[] for _ in range(N)]
for l,t in enumerate(T):
 for role,i in enumerate(t):S[i].append((l,role))
assert all(len(x)==6 for x in S)
for i,A in enumerate(S):
 rolecount=[0,0,0];paircount={}
 for l,r in A:
  sign=1 if l<N else -1;rolecount[r]+=sign
  for j,s in enumerate(T[l]):
   key=(s,min(r,j),max(r,j));paircount[key]=paircount.get(key,0)+sign
 assert rolecount==[0,0,0] and all(not x for x in paircount.values())
 assert len({l for l,r in A})==6
# Exact modular lower rank of facial tangent residual map, using full homogeneous gauge.
def star(x):return (x[1],x[0],x[3],x[2])
bases=[null([star(x)]) for x in PP];assert all(len(B)==3 for B in bases)
rows=[]
for i,A in enumerate(S):
 labels=[j for j,r in A]
 gauge=null([[1]*6]+[[PP[j][a] for j in labels] for a in range(4)])
 assert len(gauge)==2
 for l in gauge:
  row=[0]*(6*N)
  for j,coef in zip(labels,l):
   for a,b in enumerate(bases[j]):row[3*j+a]=coef*dot(C[i],b)%p
  rows.append(row)
rr,pv=rf(rows);rank=len(pv)
print("RANK",rank,flush=True)
# Exhaustive independent coverage: every quadruple with r U labels has exactly r
# translates containing U0. For all D fix D0, exactly 4. No canonical pruning.
counts={};bad=[];t0=time.time()
for r in range(5):
 if r==0:seq=((N,*z) for z in it.combinations(range(N+1,2*N),3))
 else:seq=((0,*X,*Y) for X in it.combinations(range(1,N),r-1) for Y in it.combinations(range(N,2*N),4-r))
 count=0
 for J in seq:
  Q0=null([[1,*PP[j]] for j in J]);assert len(Q0)==1,("affine",J)
  h,x,y,z,w=Q0[0]
  for a,b,c,d in poles:
   s=(x*a+y*b+z*c+w*d)%p
   assert (h+s)%p and (h-s)%p,("pole",J)
  count+=1
 counts[r]=count
 expected=comb(N,r)*comb(N,4-r)*(r if r else 4)//N
 assert count==expected
 print("MODE",r,count,time.time()-t0,flush=True)
print(json.dumps({"prime":p,"zeta":zz,"imag":ii,"alpha":alpha,"rho2":rho2,"rho":rho,"rank":rank,"quotient":len(rows),"counts":counts,"pole_checks":2*N*sum(counts.values()),"symbolic_incidence_coefficients":sum(len(A)*3 for A in S),"contacts":sum(map(len,S))},sort_keys=True))
