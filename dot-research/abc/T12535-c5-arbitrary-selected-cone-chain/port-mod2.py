import itertools as it,json
N=7;k=2;u=1;v=3;p=2000000000153;zz=1111742743656;ii=122555298454;rr=138259500937
from math import isqrt,comb
assert p%2 and all(p%d for d in range(3,isqrt(p)+1,2))
assert pow(zz,N,p)==1 and zz!=1 and ii*ii%p==p-1
inv=lambda x:pow(int(x)%p,-1,p);Z=[pow(zz,j,p) for j in range(N)]
a=48*inv(73)%p;b=55*inv(73)%p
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
V=[0,u,v];aa=solve([[1,1,1],*[[(dot(C[i],C[j])-dot(C[i],C[0]))%p for i in V] for j in (u,v)]],[1,0,0])
T=[(j,(j+u)%N,(j+v)%N) for j in range(N)]+[((j+u+v)%N,(j+v)%N,(j+u)%N) for j in range(N)]
P=[tuple(sum(a*C[i][k] for a,i in zip(aa,t))%p for k in range(4)) for t in T];rho2=dot(P[0],P[0]);assert rr*rr%p==rho2

results=[]
for r in (rr,-rr%p):
 def chart(port):
  w=sub(P[port],(0,0,0,r));den=inv(dot(w,w))
  H=lambda x:sub(x,mul(2*den*dot(w,x)%p,w))
  CC=[H(x) for x in C];PP=[H(x) for x in P]
  X={j:mul(inv(r-x[3]),x[:3]) for j,x in enumerate(PP) if j!=port}
  a0,b0=T[port][:2];W=cross(CC[a0][:3],CC[b0][:3]);return H,X,W
 A,X,W=chart(0);B,Y,V=chart(8)
 for P0,w in [(X,W),(Y,V)]:
  for i,j in it.combinations(P0,2):
   d=sub(P0[i],P0[j]);assert any(cross(d,w)) and dot(d,w)
 def sph(x):
  q=dot(x,x);return mul(inv(1+q),(*mul(2,x),(q-1)%p))
 def Fin(x):return mul(inv(1-x[3]),x[:3])
 c=cross(sub(Fin(A(B(sph(add(Y[0],V))))),X[8]),W);d=cross(sub(Fin(B(A(sph(add(X[8],W))))),Y[0]),V)
 assert any(c) and any(d);results.append({"root":r,"pair_count":156,"nonparallel_both":True})
print(json.dumps({"p":p,"results":results},sort_keys=True))
