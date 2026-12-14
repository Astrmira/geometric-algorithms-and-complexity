from fractions import Fraction as F
from itertools import product
from collections import defaultdict
def ca(a,b):return a[0]+b[0],a[1]+b[1]
def cm(a,b):return a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]
def cc(a):return a[0],-a[1]
def cp(a,n):
 p=(F(1),F(0))
 for i in range(n):p=cm(p,a)
 return p
def norm(a):return sum(x*x for x in a)
def bank(s,x):
 x=F(x);D=(1+x*x)**s;W=[];H=[]
 for k in range(s%2,s+1,2):
  a=tuple(u*(1+x*x)**((s-k)//2)for u in cp((1,x),k));W.extend(a if k else a[:1])
 for j in range(1,s+1):
  H.extend(u*(1+x*x)**(s-j)for u in cp((1,x),2*j))
 return D,W,H
def elim(rows,rhs=None):
 A=[list(map(F,v)) for v in rows]
 if rhs is not None:
  for a,y in zip(A,rhs):a.append(F(y))
 m=len(A[0])-int(rhs is not None);piv=0
 for i in range(m):
  q=next((j for j in range(piv,len(A))if A[j][i]),None)
  if q is None:continue
  A[piv],A[q]=A[q],A[piv];v=A[piv][i];A[piv]=[a/v for a in A[piv]]
  for j in range(len(A)):
   if j==piv:continue
   c=A[j][i]
   if c:A[j]=[x-c*y for x,y in zip(A[j],A[piv])]
  piv+=1
 if rhs is None:return piv
 assert piv==m==len(A)
 return [x[-1]for x in A]
def pval(p,x):
 return sum(a*x**i for i,a in enumerate(p))
def build(s,Ypolys,tau=F(0)):
 C=s//2+1;B=[bank(s,x)for x in range(2*s+1)]
 w=[W for _,W,_ in B[:s+1]]
 A=[]
 for p in Ypolys:
  A.extend(elim(w,[-2*C*pval(p,x)for x in range(s+1)]))
 G=elim([[D,*H]for D,W,H in B],
   [C*(sum(pval(p,x)**2 for p in Ypolys)-tau*tau*x)for x in range(2*s+1)])
 return [*G[1:],*A],G[0]-s
def point(s,x,y):
 D,W,H=bank(s,x)
 P=[u/D for u in H]+[v*u/D for v in y for u in W]
 T=1+norm(P);return [*(2*a/T for a in P),(T-2)/T],T
def checkscore(a,b,Z):
 return 1+Z[-1]+(1-Z[-1])*b+sum(x*y for x,y in zip(a,Z))
banks=score_checks=facets=facepoints=cyclic=0
for s in range(1,7):
 C=s//2+1
 b=[bank(s,F(x,3))for x in range(-s,s+1)]
 assert elim([W for D,W,H in b])==s+1 and elim([[D,*H]for D,W,H in b])==2*s+1
 for D,W,H in b:
  assert norm(W)==C*D and norm(H)==s*D**2
  banks+=1
 for c in (1,2,4):
  polynomials=[tuple((j+i+2)%5-2 for i in range(s+1))for j in range(c)]
  a,b=build(s,polynomials)
  for x in map(F,(-1,0,1,6)):
   for delta in (0,1,-1):
    Y=[pval(p,x)+(delta if j==0 else 0)for j,p in enumerate(polynomials)]
    P,T=point(s,x,Y)
    assert norm(P)==1 and len(P)==(c+2)*(s+1)-1
    want=F(2*C*delta*delta)/(T*bank(s,x)[0])
    assert checkscore(a,b,P)==want;score_checks+=1
bound=0;matrix=0;shift=0
for s in (1,2,3):
 c=3;d=3*s+2
 plist=[[(i+j+h)%7-3 for i in range(s+1)]for h in (1,2,3) for j in range(c)]
 curves=[plist[i:i+c]for i in (0,3,6)]
 xs=[z*z for z in range(1,d+3)]
 def Y(ps,x):return tuple(pval(p,x)for p in ps)
 grid=[]
 for x in xs:
  a=set()
  for ps in curves:
   y=Y(ps,x)
   for delta in [(0,0,0),(1,0,0),(0,-1,0),(0,0,1),(-1,-1,-1)]:a.add(tuple(t+v for t,v in zip(y,delta)))
  grid.extend((x,y)for y in sorted(a))
 U=max(abs(u-v)for x,y in grid for ps in curves for u,v in zip(y,Y(ps,x)))
 M=2*U+3
 E=lambda vals:sum(q*M**i for i,q in enumerate(vals))
 tau=F(1,8*max(xs));C=s//2+1
 for ps in curves:
  pol=tuple(E(w)for w in zip(*ps));a,b=build(s,[pol],tau)
  for x,y in grid:
   p=Y(ps,x);r=E(y)-pval(pol,x)
   assert (r==0)==(y==p);matrix+=1
   z=next(i for i in range(1,d+3)if i*i==x)
   P,T=point(s,x,[E(y)+tau*z])
   val=checkscore(a,b,P)
   assert val==F(2*C)*(r*r+2*r*tau*z)/(T*bank(s,x)[0])
   assert val>=0 and (val==0)==(r==0) and norm(P)==1
   shift+=1
  A=[]
  for x in xs[:d]:
   z=next(i for i in range(1,d+3) if i*i==x)
   P,_=point(s,x,[E(Y(ps,x))+tau*z]);A.append([1,*P]);facepoints+=1
  assert elim(A)==d
  retained=[(x,y)for x,y in grid if x in xs[:d] or y!=Y(ps,x)]
  assert sum(y==Y(ps,x)for x,y in retained)==d
  x,y=next((x,y)for x,y in retained if y!=Y(ps,x));z=next(i for i in range(1,d+3)if i*i==x)
  P,_=point(s,x,[E(y)+tau*z]);assert checkscore(a,b,P)>0 and elim([*A,[1,*P]])==d+1
  facets+=1
for q in (2,3,4,5):
 Z=[(F(1-t*t,1+t*t),F(2*t,1+t*t)) for t in range(1,2*q+3)]
 coords=[[a for j in range(1,q+1)for a in cp(z,j)]for z in Z]
 assert all(norm(a)==q for a in coords)
 pick=list(range(0,2*q,2)); poly={0:(F(1),F(0))}
 for j in pick:
  A=defaultdict(lambda:(F(0),F(0)))
  for u,au in poly.items():
   for v,bv in {0:(F(2),F(0)),1:tuple(-x for x in cc(Z[j])),-1:tuple(-x for x in Z[j])}.items():
    A[u+v]=ca(A[u+v],cm(au,bv))
  poly=A
 for j,z in enumerate(Z):
  want=F(1)
  for i in pick:want*=norm((z[0]-Z[i][0],z[1]-Z[i][1]))
  out=poly[0][0]
  for i in range(1,q+1):
   assert poly[-i]==cc(poly[i]);out+=2*cm(poly[i],cp(z,i))[0]
  assert out==want and ((out==0)==(j in pick))
  cyclic+=1
 assert elim([[1,*coords[i]]for i in pick])==q
print("rational banks, continuous scores:",banks,score_checks)
print("finite incidence and shifted scores, facets and their contacts:",matrix,shift,facets,facepoints)
print("finite trig support scores:",cyclic)
