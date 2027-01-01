import itertools as it,json
N=7;k=2;u=1;v=3;p=2000000000153;zz=1111742743656;ii=122555298454;rr=138259500937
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
def rf(A):
 A=[list(row) for row in A];r=0
 for j in range(len(A[0])):
  k=next((k for k in range(r,len(A)) if A[k][j]),None)
  if k is None:continue
  A[r],A[k]=A[k],A[r];v=inv(A[r][j]);A[r]=[x*v%p for x in A[r]]
  for i in range(r+1,len(A)):
   if A[i][j]:
    z=A[i][j];A[i]=[(x-z*y)%p for x,y in zip(A[i],A[r])]
  r+=1
  if r==len(A):break
 return r
g1=dot(sub(C[u],C[0]),sub(C[u],C[0]));g2=dot(sub(C[v],C[0]),sub(C[v],C[0]));g12=dot(sub(C[u],C[0]),sub(C[v],C[0]));D=(g1*g2-g12*g12)%p
s=g2*(g1-g12)*inv(2*D)%p;t=g1*(g2-g12)*inv(2*D)%p;al=[(1-s-t)%p,s,t]
T=[(j,(j+u)%N,(j+v)%N) for j in range(N)]+[((j+u+v)%N,(j+v)%N,(j+u)%N) for j in range(N)]
P=[tuple(sum(a*C[i][k] for a,i in zip(al,t))%p for k in range(4)) for t in T];rho2=dot(P[0],P[0]);assert rr*rr%p==rho2
shared=set(T[0]);corners=[j for j,x in enumerate(T) if j and len(shared&set(x))==2];assert len(corners)==3
# Jacobian of scalar tangency discriminants with shared plane variations frozen.
bas=[]
for i,c in enumerate(C):
 z=next(j for j,x in enumerate(c) if x);bas.append([tuple(1 if k==j else -c[j]*inv(c[z])%p if k==z else 0 for k in range(4)) for j in range(4) if j!=z])
G=[]
for j,T0 in enumerate(T):
 row=[0]*(4*N)
 for i,a in zip(T0,al):
  for k,b in enumerate(bas[i]):row[4*i+k]=-2*a*dot(P[j],b)%p
  row[4*i+3]=2*a%p
 G.append(row)
assert rf(G)==13
Gsub=[[x for i,x in enumerate(row) if i//4 not in shared] for row in G]
assert rf(Gsub)==12 and not any(Gsub[0])
# actual gluing after stereographic chart with original p0 at north
out=[]
for r in (rr,-rr%p):
 w=sub(P[0],(0,0,0,r));h=inv(dot(w,w))
 H=lambda x: sub(x,mul(2*h*dot(w,x)%p,w))
 Q=[H(c) for c in C];Xs=[]
 for j in range(1,2*N):
  x=H(P[j]);Xs.append(mul(inv(r-x[3]),x[:3]))
 W=cross(Q[0][:3],Q[u][:3]);assert any(W) and all(dot(W,Q[i][:3])==0 and Q[i][3]==r for i in shared)
 assert all(dot(Q[i][:3],Xs[j-1])==r for i in shared for j,t0 in enumerate(T) if j and i in t0)
 X2=Xs+[add(x,mul(100,W)) for x in Xs]
 zbar=mul(inv(3),tuple(sum(Xs[j-1][k] for j in corners)%p for k in range(3)))
 # explicit pole, with optional rational perturbation chosen separately
 pole=add(sub(zbar,mul(100,W)),(inv(1000),2*inv(1000)%p,3*inv(1000)%p))
 F=[]
 for x in X2:
  v=sub(x,pole);F.append(mul(inv(dot(v,v)),v))
 F.append((0,0,0));assert len(set(F))==27
 bad4=[];bad5=[];zeros5=[]
 for I in it.combinations(range(27),4):
  v=d3(*(sub(F[j],F[I[0]]) for j in I[1:]))
  if not v:bad4.append(I)
 L=[(*x,dot(x,x)) for x in F]
 for J in it.combinations(range(27),5):
  n=orth([sub(L[j],L[J[0]]) for j in J[1:4]])
  if not dot(n,sub(L[J[4]],L[J[0]])):zeros5.append(J)
 out.append({"rho_root":r,"bad4":len(bad4),"bad4_examples":bad4[:10],"zero5":len(zeros5),"sphere_points":len(F)})
print(json.dumps({"p":p,"restricted_angle_rank":12,"full_single_rank":13,"shared_centers":sorted(shared),"corner_labels":corners,"translations_axis_factor":100,"pole_perturbation":[1,2,3],"pole_perturbation_denominator":1000,"results":out},sort_keys=True))
