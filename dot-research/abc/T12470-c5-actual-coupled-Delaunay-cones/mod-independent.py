import itertools as it,json
N=7;k=2;u=1;v=3;p=1000000000721;zz=509417472974;ii=444796227614;rr=331024126679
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
shared={0,u,v};others=set(range(N))-shared;corners=[j for j,x in enumerate(T) if j and len(shared&set(x))==2]
results=[]
for rho in (rr,-rr%p):
 w=sub(P[0],(0,0,0,rho));den=inv(dot(w,w))
 H=lambda x: sub(x,mul(2*den*dot(w,x)%p,w))
 CC=[H(x) for x in C];XX=[H(x) for x in P]
 X=[mul(inv(rho-x[3]),x[:3]) for x in XX[1:]]
 W=cross(CC[0][:3],CC[u][:3]);shift=mul(100,W);Y=X+[add(x,shift) for x in X]
 zbar=mul(inv(3),tuple(sum(X[j-1][k] for j in corners)%p for k in range(3)));pole=add(sub(zbar,shift),mul(inv(1000),(1,2,3)))
 def sphere(x):
  q=dot(x,x);return mul(inv(1+q),(*mul(2,x),(q-1)%p))
 B=[sphere(y) for y in Y]+[(0,0,0,1),sphere(pole)]
 # independent GP using homogeneous spherical determinant through new pole; not final projected affine det
 for J in it.combinations(range(27),4):
  n=orth([sub(B[j],B[J[0]]) for j in J[1:]])
  assert dot(n,sub(B[27],B[J[0]]))
 # Actual defined supports in spherical chart, same selected incidences.
 specs=[]
 for i in sorted(shared):
  labels=[j-1 for j,t in enumerate(T) if j and i in t]
  specs.append(((*CC[i][:3],rho),rho,labels+[j+13 for j in labels]+[26]))
 for start,sh in [(0,(0,0,0)),(13,shift)]:
  for i in sorted(others):
   labels=[j-1+start for j,t in enumerate(T) if j and i in t]
   g=(CC[i][3]-rho)%p;bb=mul(-inv(g),CC[i][:3]);r2=(1-rho2)*inv(g*g)%p
   cen=add(bb,sh);d=(dot(cen,cen)-r2)%p
   specs.append(((*mul(2,cen),(d-1)%p),(1+d)%p,labels))
 assert len(specs)==11
 planes=[z[0] for z in specs];ds=[z[1] for z in specs]
 sites=[[i for i,(_,_,L) in enumerate(specs) if j in L] for j in range(27)]
 assert all(len(I)==3 for I in sites)
 for i,(n,d,L) in enumerate(specs):assert all(dot(n,B[j])==d for j in L)
 # direct joint center-plane tangency derivative on actual translated chart
 nb=[null([n]) for n in planes];assert all(len(b)==3 for b in nb)
 DD=[]
 for j,I in enumerate(sites):
  G=[[dot(planes[x],planes[y]) for y in I] for x in I];be=solve(G,[ds[x] for x in I])
  assert tuple(sum(a*planes[i][k] for a,i in zip(be,I))%p for k in range(4))==B[j]
  row=[0]*44
  for i,a in zip(I,be):
   for k,q in enumerate(nb[i]):row[4*i+k]=-2*a*dot(B[j],q)%p
   row[4*i+3]=2*a%p
  DD.append(row)
 rankD=len(rf(DD)[1]);assert rankD==25
 # direct sphere-tangent relative residual gauge rank (basis on each actual site)
 SB=[null([x]) for x in B[:27]];assert all(len(b)==3 for b in SB)
 M=[]
 for i,(n,d,L) in enumerate(specs):
  g=null([[1]*len(L)]+[[B[j][k] for j in L] for k in range(4)])
  assert len(g)==len(L)-4
  for lam in g:
   row=[0]*81
   for j,w in zip(L,lam):
    for k,q in enumerate(SB[j]):row[3*j+k]=w*dot(n,q)%p
   M.append(row)
 rankF=len(rf(M)[1]);assert len(M)==37 and rankF==35
 results.append({"rho_root":rho,"gp_dets":comb(27,4),"joint_tangency_rank":rankD,"actual_residual_rank":rankF,"quotient":len(M),"contact_counts":[len(x[2]) for x in specs]})
print(json.dumps({"p":p,"results":results,"shared_incident_caps":3,"shared_site_label":26,"zero_layer_shape":"R^19 times coupled split cone two equations shared eta0"},sort_keys=True))
