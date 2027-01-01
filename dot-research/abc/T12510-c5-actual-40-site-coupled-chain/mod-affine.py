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
g1=dot(sub(C[u],C[0]),sub(C[u],C[0]));g2=dot(sub(C[v],C[0]),sub(C[v],C[0]));g12=dot(sub(C[u],C[0]),sub(C[v],C[0]));D=(g1*g2-g12*g12)%p
s=g2*(g1-g12)*inv(2*D)%p;t=g1*(g2-g12)*inv(2*D)%p;aa=[(1-s-t)%p,s,t]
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

 # old selected supports
 specs=[]
 for i in sorted(shared):
  labels=[j-1 for j,t in enumerate(T) if j and i in t]
  specs.append(((*CC[i][:3],rho),rho,labels+[j+13 for j in labels]+[26],(0,i)))
 for start,sh,block in [(0,(0,0,0),0),(13,shift,1)]:
  for i in sorted(others):
   labels=[j-1+start for j,t in enumerate(T) if j and i in t]
   g=(CC[i][3]-rho)%p;bb=mul(-inv(g),CC[i][:3]);r2=(1-rho2)*inv(g*g)%p
   cen=add(bb,sh);d=(dot(cen,cen)-r2)%p
   specs.append(((*mul(2,cen),(d-1)%p),(1+d)%p,labels,(block,i)))
 B=B[:27];port=7;w2=sub(B[port],(0,0,0,1));den2=inv(dot(w2,w2))
 H2=lambda x:sub(x,mul(2*den2*dot(w2,x)%p,w2))
 oldids=[j for j in range(27) if j!=port];map0=lambda j:26 if j==0 else j-1
 oldnew={j:k for k,j in enumerate(oldids)};oldnew[port]=39
 newids=[j for j in range(14) if j!=8];map3={j:k+26 for k,j in enumerate(newids)};map3[8]=39
 Y2={}
 for j in oldids:
  q=H2(B[j]);Y2[j]=mul(inv(1-q[3]),q[:3])
 W2=cross(H2(CC[2])[:3],H2(CC[4])[:3]);shared2={2,4,5};assert set(T[8])==shared2
 shift2=mul(100,W2)
 assert all(dot(W2,H2(CC[i])[:3])==0 for i in shared2)
 Z2=[Y2[j] for j in oldids]+[add(Y2[map0(j)],shift2) for j in newids]
 zbar2=mul(inv(3),tuple(sum(Y2[map0(j)][k] for j in (1,2,4))%p for k in range(3)))
 pole2=add(sub(zbar2,shift2),mul(inv(1000),(1,2,3)))
 B3=[sphere(y) for y in Z2]+[(0,0,0,1),sphere(pole2)]
 new_specs=[]
 for n,d,labels,(block,i) in specs:
  n2=H2(n);L=[oldnew[j] for j in labels]
  if port in labels:
   assert block==0 and i in shared2 and n2[3]==d
   L+= [map3[j] for j in newids if i in T[j]]
  new_specs.append((n2,d,L))
 for i in sorted(set(range(N))-shared2):
  n2=H2(CC[i]);g=(n2[3]-rho)%p
  bb=mul(-inv(g),n2[:3]);r2=(1-rho2)*inv(g*g)%p
  cen=add(bb,shift2);d=(dot(cen,cen)-r2)%p
  new_specs.append(((*mul(2,cen),(d-1)%p),(1+d)%p,[map3[j] for j in newids if i in T[j]]))
 # old finite supports n2,d must transform from old sphere into *same* new B3 (yes).
 assert len(new_specs)==15
 for n,d,L in new_specs:
  assert all(dot(n,B3[j])==d for j in L),(n,d,L)
  assert all(dot(n,B3[j])!=d for j in range(41) if j not in L)
 # GP from determinant through actual final pole.
 bad4=[]
 F=[]
 for y in Z2:
  v=sub(y,pole2);F.append(mul(inv(dot(v,v)),v))
 F.append((0,0,0));assert len(set(F))==40
 for J in it.combinations(range(40),4):
  if not d3(*(sub(F[j],F[J[0]]) for j in J[1:])):bad4.append(J)
 print('gp',rho,len(bad4),bad4[:20],flush=True)
 planes=[z[0] for z in new_specs];ds=[z[1] for z in new_specs]
 sites=[[i for i,(_,_,L) in enumerate(new_specs) if j in L] for j in range(40)]
 assert all(len(I)==3 for I in sites)
 nb=[null([n]) for n in planes];assert all(len(b)==3 for b in nb)
 DD=[]
 for j,I in enumerate(sites):
  G=[[dot(planes[x],planes[y]) for y in I] for x in I];be=solve(G,[ds[x] for x in I])
  assert tuple(sum(a*planes[i][k] for a,i in zip(be,I))%p for k in range(4))==B3[j]
  row=[0]*60
  for i,a in zip(I,be):
   for k,q in enumerate(nb[i]):row[4*i+k]=-2*a*dot(B3[j],q)%p
   row[4*i+3]=2*a%p
  DD.append(row)
 rankD=len(rf(DD)[1])
 SB=[null([x]) for x in B3[:40]];M=[]
 for i,(n,d,L) in enumerate(new_specs):
  g=null([[1]*len(L)]+[[B3[j][k] for j in L] for k in range(4)])
  assert len(g)==len(L)-4
  for lam in g:
   row=[0]*120
   for j,w in zip(L,lam):
    for k,q in enumerate(SB[j]):row[3*j+k]=w*dot(n,q)%p
   M.append(row)
 rankF=len(rf(M)[1]);results.append({"rho_root":rho,"gp_dets":comb(40,4),"bad4_count":len(bad4),"joint_tangency_rank":rankD,"actual_residual_rank":rankF,"quotient":len(M),"contact_counts":[len(x[2]) for x in new_specs]})
print(json.dumps({"p":p,"results":results},sort_keys=True))
