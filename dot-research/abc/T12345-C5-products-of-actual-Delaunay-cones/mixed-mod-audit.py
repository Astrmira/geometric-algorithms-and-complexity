import itertools as it,json
from math import comb,isqrt
from fractions import Fraction as F
N=7;k=2;u=1;v=3;p=2000000000153;zz=1111742743656;ii=122555298454;root=138259500937
assert p%2 and all(p%d for d in range(3,isqrt(p)+1,2))
assert pow(zz,N,p)==1 and zz!=1 and ii*ii%p==p-1
inv=lambda x:pow(int(x)%p,-1,p);Z=[pow(zz,j,p) for j in range(N)]
a=48*inv(73)%p;b=55*inv(73)%p
C=[(a*(Z[t]+Z[-t%N])*inv(2)%p,a*(Z[t]-Z[-t%N])*inv(2*ii)%p,b*(Z[k*t%N]+Z[-k*t%N])*inv(2)%p,b*(Z[k*t%N]-Z[-k*t%N])*inv(2*ii)%p) for t in range(N)]
def dot(a,b):return sum(x*y for x,y in zip(a,b))%p
def sub(a,b):return tuple((x-y)%p for x,y in zip(a,b))
G1=dot(sub(C[u],C[0]),sub(C[u],C[0]));G2=dot(sub(C[v],C[0]),sub(C[v],C[0]));G12=dot(sub(C[u],C[0]),sub(C[v],C[0]));D=(G1*G2-G12*G12)%p
s=(G1*G2-G12*G2)*inv(2*D)%p;t=(G1*G2-G12*G1)*inv(2*D)%p;alpha=[(1-s-t)%p,s,t]
T=[(j,(j+u)%N,(j+v)%N) for j in range(N)]+[((j+u+v)%N,(j+v)%N,(j+u)%N) for j in range(N)]
P=[tuple(sum(a*C[i][k] for a,i in zip(alpha,t))%p for k in range(4)) for t in T]
rho2=dot(P[0],P[0]);assert root*root%p==rho2
pole=tuple(j*inv(353)%p for j in (68,320,124,-47));w=sub(pole,(0,0,0,1))
def hp(x):
 h=2*dot(w,x)*inv(dot(w,w))%p
 return tuple((v-h*u)%p for u,v in zip(w,x))
def quat(q):
 w,x,y,z=q;s=sum(t*t for t in q)
 R=[[w*w+x*x-y*y-z*z,2*(x*y-w*z),2*(x*z+w*y)],
 [2*(x*y+w*z),w*w-x*x+y*y-z*z,2*(y*z-w*x)],
 [2*(x*z-w*y),2*(y*z+w*x),w*w-x*x-y*y+z*z]]
 R=[[F(a,s) for a in row] for row in R]
 assert all(sum(x*y for x,y in zip(R[i],R[j]))==int(i==j) for i in range(3) for j in range(3))
 assert sum(R[0][i]*(R[1][(i+1)%3]*R[2][(i+2)%3]-R[1][(i+2)%3]*R[2][(i+1)%3]) for i in range(3))==1
 return [[a.numerator*inv(a.denominator)%p for a in row] for row in R]
rots=[quat(q) for q in [(1,0,0,0),(1,2,3,4),(2,3,5,7)]]
ts=[(0,0,0),(1000000,300000,700000),(-800000,2000000,100000)]
def d3(a,b,c):
 return (a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]))%p
def orth(rows):return tuple((-1)**j*d3(*[r[:j]+r[j+1:] for r in rows])%p for j in range(4))
out={}
for rr in (root,-root%p):
 PP=[]
 for x in P:
  y=hp(x);h=(rr-y[3])%p;assert h
  q=tuple(t*inv(h)%p for t in y[:3]);PP.append(q)
 X=[]
 for R,t in zip(rots,ts):X.extend(tuple((dot(row,x)+tt)%p for row,tt in zip(R,t)) for x in PP)
 assert len(set(X))==len(X)
 lift=[(*x,dot(x,x)) for x in X]
 for groups in (2,3):
  n=14*groups;count4=count5=0;bad4=bad5=0
  for J in it.combinations(range(n),4):
   if J[0]//14==J[-1]//14:continue
   q=J[0];v=d3(*(sub(X[j],X[q]) for j in J[1:]));count4+=1
   if not v:bad4+=1;assert v,("affine",rr,J)
  for J in it.combinations(range(n),5):
   if J[0]//14==J[-1]//14:continue
   q=J[0];nrm=orth([sub(lift[j],lift[q]) for j in J[1:4]]);v=dot(nrm,sub(lift[J[4]],lift[q]));count5+=1
   if not v:bad5+=1;assert v,("lift",rr,J)
  assert count4==comb(n,4)-groups*comb(14,4) and count5==comb(n,5)-groups*comb(14,5)
  out[str(rr),groups]={"mixed4":count4,"mixed5":count5,"bad4":bad4,"bad5":bad5}
print(json.dumps({"p":p,"rho_roots":[root,-root%p],"rotations_quaternions":[[1,0,0,0],[1,2,3,4],[2,3,5,7]],"translations":ts,"results":[{"root":rr,"groups":g,**v} for (rr,g),v in out.items()]},sort_keys=True))
