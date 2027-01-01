import itertools as it,json
N=19;k=7;u=1;v=3;p=2000000000633;zz=786628672604;ii=757423563536;rr=501209079500
from math import isqrt,comb
assert p%2 and all(p%d for d in range(3,isqrt(p)+1,2))
assert pow(zz,N,p)==1 and zz!=1 and ii*ii%p==p-1
inv=lambda x:pow(int(x)%p,-1,p);Z=[pow(zz,j,p) for j in range(N)]
a=4*inv(5)%p;b=3*inv(5)%p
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
 pole=sph(mul(inv(50),(85,8,77)))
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

 selected=[(0,6,12),(0,6,29),(0,23,29),(19,25,31)]
 ranks=[]
 for ports in selected:
  I=set(sum((list(T[j]) for j in ports),[]));assert len(I)==9
  cols=[i for i in range(4*N) if i//4 not in I]
  rank3=len(rf([[row[i] for i in cols] for row in DD])[1]);assert rank3==2*N-4,(ports,rank3)
  ranks.append({"ports":ports,"rank":rank3})
 res.append({"root":rho,"site_gp_count":comb(2*N,4),"base_rank":rank,"three_port_ranks":ranks})
print(json.dumps({"p":p,"results":res},sort_keys=True))
