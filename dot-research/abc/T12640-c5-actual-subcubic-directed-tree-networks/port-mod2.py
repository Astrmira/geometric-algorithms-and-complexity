import itertools as it,json
N=13;k=5;u=2;v=3;p=2000000003093;zz=605591073452;ii=1610499048603;rr=65152168801
from math import isqrt,comb
assert p%2 and all(p%d for d in range(3,isqrt(p)+1,2))
assert pow(zz,N,p)==1 and zz!=1 and ii*ii%p==p-1
inv=lambda x:pow(int(x)%p,-1,p);Z=[pow(zz,j,p) for j in range(N)]
a=21*inv(29)%p;b=20*inv(29)%p
C=[(a*(Z[t]+Z[-t%N])*inv(2)%p,a*(Z[t]-Z[-t%N])*inv(2*ii)%p,b*(Z[k*t%N]+Z[-k*t%N])*inv(2)%p,b*(Z[k*t%N]-Z[-k*t%N])*inv(2*ii)%p) for t in range(N)]
def dot(a,b):return sum(x*y for x,y in zip(a,b))%p
def sub(a,b):return tuple((x-y)%p for x,y in zip(a,b))
def add(a,b):return tuple((x+y)%p for x,y in zip(a,b))
def mul(t,a):return tuple(t*x%p for x in a)
def cross(a,b):return tuple((a[(j+1)%3]*b[(j+2)%3]-a[(j+2)%3]*b[(j+1)%3])%p for j in range(3))
def d3(a,b,c):return dot(a,cross(b,c))
def orth(rows):return tuple((-1)**j*d3(*[r[:j]+r[j+1:] for r in rows])%p for j in range(4))
def rf(A,aug=0):
 A=[[x%p for x in row] for row in A];r=0;piv=[]
 for j in range(len(A[0])-aug):
  k=next((k for k in range(r,len(A)) if A[k][j]),None)
  if k is None:continue
  A[r],A[k]=A[k],A[r];v=inv(A[r][j]);A[r]=[x*v%p for x in A[r]]
  for i in range(len(A)):
   if i!=r and A[i][j]:
    z=A[i][j];A[i]=[(x-z*y)%p for x,y in zip(A[i],A[r])]
  piv.append(j);r+=1
  if r==len(A):break
 return A,piv
def null(A):
 R,pv=rf(A);n=len(A[0]);return [tuple(int(j==k) if j not in pv else -R[pv.index(j)][k]%p for j in range(n)) for k in range(n) if k not in pv]
def solve(A,b):
 R,pv=rf([list(row)+[x] for row,x in zip(A,b)],1);assert len(pv)==len(A[0])==len(A)
 return tuple(row[-1] for row in R)
# independent barycentric solve from equal support equations
g1=dot(sub(C[u],C[0]),sub(C[u],C[0]));g2=dot(sub(C[v],C[0]),sub(C[v],C[0]));g12=dot(sub(C[u],C[0]),sub(C[v],C[0]));D=(g1*g2-g12*g12)%p
s=g2*(g1-g12)*inv(2*D)%p;t=g1*(g2-g12)*inv(2*D)%p;aa=[(1-s-t)%p,s,t]
T=[(j,(j+u)%N,(j+v)%N) for j in range(N)]+[((j+u+v)%N,(j+v)%N,(j+u)%N) for j in range(N)]
P=[tuple(sum(a*C[i][k] for a,i in zip(aa,t))%p for k in range(4)) for t in T];rho2=dot(P[0],P[0]);assert rr*rr%p==rho2

res=[]
for rho in (rr,-rr%p):
 B=[mul(inv(rho),x) for x in P]
 def sph(x):
  q=dot(x,x);return mul(inv(1+q),(*mul(2,x),(q-1)%p))
 pole=sph(mul(inv(50),(19,-6,99)))
 w=sub(pole,(0,0,0,1));den=inv(dot(w,w))
 H=lambda x:sub(x,mul(2*den*dot(w,x)%p,w))
 Y=[mul(inv(1-z[3]),z[:3]) for z in (H(x) for x in B)]
 assert len(set(Y))==2*N
 for I in it.combinations(range(2*N),4):
  assert d3(*(sub(Y[j],Y[I[0]]) for j in I[1:]))
 # selected residual rank direct
 nb=[null([n]) for n in C]
 DD=[]
 for j,I in enumerate(T):
  row=[0]*(4*N)
  for i,alpha in zip(I,aa):
   for k,q in enumerate(nb[i]):row[4*i+k]=-2*alpha*dot(B[j],q)%p # α_T for unit chart is aa/rho, common scale irrelevant
   row[4*i+3]=2*alpha%p
  DD.append(row)
 rank=len(rf(DD)[1]);assert rank==2*N-1
 for port in (0,N):
  cols=[i for i in range(4*N) if i//4 not in T[port]]
  assert len(rf([[row[i] for i in cols] for row in DD])[1])==2*N-2
 # physical planar residual rank using unit sites and plane normals C.
 SB=[null([x]) for x in B];M=[]
 for i,n in enumerate(C):
  L=[j for j,t in enumerate(T) if i in t];assert len(L)==6
  g=null([[1]*len(L)]+[[B[j][k] for j in L] for k in range(4)]);assert len(g)==2
  for lam in g:
   row=[0]*(3*2*N)
   for j,a in zip(L,lam):
    for k,q in enumerate(SB[j]):row[3*j+k]=a*dot(n,q)%p
   M.append(row)
 assert len(rf(M)[1])==2*N-1
 def chart(port):
  w=sub(P[port],(0,0,0,rho));den=inv(dot(w,w))
  H=lambda x:sub(x,mul(2*den*dot(w,x)%p,w))
  CC=[H(x) for x in C];PP=[H(x) for x in P]
  X={j:mul(inv(rho-x[3]),x[:3]) for j,x in enumerate(PP) if j!=port}
  a,b=T[port][:2];W=cross(CC[a][:3],CC[b][:3]);return H,X,W
 Ch=[chart(j) for j in range(2*N)]
 for H,X,W in Ch:
  for i,j in it.combinations(X,2):
   d=sub(X[i],X[j]);assert any(cross(d,W)) and dot(d,W)
 def Fin(x):return mul(inv(1-x[3]),x[:3])
 ct=0
 for q,r in it.permutations(range(2*N),2):
  if set(T[q])&set(T[r]):continue
  A,X,W=Ch[q];BB,Y,V=Ch[r]
  d=sub(Fin(A(BB(sph(add(Y[q],V))))),X[r]);assert any(cross(d,W))
  ct+=1
 res.append({"root":rho,"gp_dets":comb(26,4),"tangency_rank":rank,"restricted_rank":24,"physical_residual_rank":25,"all_port_pair_count":26*comb(25,2),"disjoint_port_ordered":ct})
print(json.dumps({"p":p,"results":res},sort_keys=True))
