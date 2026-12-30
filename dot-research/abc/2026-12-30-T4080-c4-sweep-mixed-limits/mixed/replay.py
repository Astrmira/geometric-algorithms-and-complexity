from fractions import Fraction as Q
from itertools import product
from functools import lru_cache
from math import isqrt
D=10**146
def I(x):return Q(x),Q(x)
def rnd(a):
 return Q((a[0].numerator*D)//a[0].denominator,D),Q(-((-a[1].numerator*D)//a[1].denominator),D)
def add(a,b):return rnd((a[0]+b[0],a[1]+b[1]))
def neg(a):return -a[1],-a[0]
def sub(a,b):return add(a,neg(b))
def mul(a,b):
 c=[x*y for x,y in product(a,b)];return rnd((min(c),max(c)))
def sq(a):
 z,w=a
 if z<=0<=w:return rnd((0,max(z*z,w*w)))
 return rnd((min(z*z,w*w),max(z*z,w*w)))
def div(a,b):
 assert b[0]*b[1]>0
 return mul(a,(1/b[1],1/b[0]))
def atan(x,N):
 a=sum(Q((-1)**j,2*j+1)*x**(2*j+1) for j in range(N));b=a+Q((-1)**N,2*N+1)*x**(2*N+1)
 return rnd((min(a,b),max(a,b)))
PI=sub(mul(I(16),atan(Q(1,5),120)),mul(I(4),atan(Q(1,239),65)))
@lru_cache(None)
def cospi(r):
 r=Q(r)%2
 if r>1:r=2-r
 xx=sq(mul(I(r),PI));z=I(1);term=I(1)
 for j in range(1,68):
  term=div(mul(neg(term),xx),I((2*j-1)*(2*j)))
  z=add(z,term)
 # Taylor remainder for all x<=pi: Lagrange absolute next even term bound,
 # because odd 135th coefficient is zero; degree 135 truncation as degree 134.
 term=div(mul(neg(term),xx),I(135*136))
 e=max(abs(term[0]),abs(term[1]));return rnd((z[0]-e,z[1]+e))
def sinpi(r):return cospi(Q(1,2)-r)
def v(r):return cospi(r),sinpi(r)
def rational_stock_point(r,sign):
 x,y=v(r)
 T=div(y,add(I(1),x))
 S=10**120
 t=Q(((T[0]+T[1])*S/2).__floor__(),S)
 return sign*(1-t*t)/(1+t*t),sign*2*t/(1+t*t)
def dot(P,V):return add(mul(I(P[0]),V[0]),mul(I(P[1]),V[1]))
def sqrtI(z):
 assert z[0]>=0
 l=isqrt((z[0].numerator*D*D)//z[0].denominator);h=isqrt((z[1].numerator*D*D)//z[1].denominator)+1
 return Q(l,D),Q(h,D)
def cvmul(U,V):return sub(mul(U[0],V[0]),mul(U[1],V[1])),add(mul(U[0],V[1]),mul(U[1],V[0]))
W=[('r',1),('r',2),('r',3),('l',0),('r',5),('r',0),('r',5),('l',11),('l',0),('l',18),('l',0),('r',0)]
# No-pruning independence recurrence for the geometrically realizable mixed word.
q=6;S=[s for s in range(1<<q) if not s&(s<<1) and not(s&1 and s&(1<<(q-1)))];ix={s:i for i,s in enumerate(S)}
def update(V,ev):
 tag,r=ev
 if tag=='r':
  b=1<<r
  return [V[ix[s^b]]+1 if s&b else max(V[ix[s]],V[ix[s|b]] if s|b in ix else -1) for s in S]
 assert r!=(1<<q)-1
 return [T.bit_count()+max(V[i] for i,A in enumerate(S) if not A&T and not any(((A>>j)&(T>>((j+1)%q))&1 if r>>j&1 else (T>>j)&(A>>((j+1)%q))&1) for j in range(q))) for T in S]
V=[s.bit_count() for s in S];hist=[]
for i in range(3):
 hi=max(V);hist.append((hi,tuple(x-hi for x in V)))
 for ev in W:V=update(V,ev)
assert hist[1][0]==13 and hist[2][0]==23 and hist[1][1]==hist[2][1]
print("exact mixed q6 active independence",len(S),"states","period 1 to 2 max",hist[1][0],hist[2][0],"normalized vector",hist[1][1],"new vertices",sum(1 if t=='r' else 6 for t,o in W))
# Physical mixed-event stock: exact rational midpoint boundaries with second-order perturbation.
def geometry(q,p,W,kap):
 times=[3**(t+1) for t in range(len(W))]
 B=10*(times[-1]+10);lam=1/(Q(10**6)*kap*kap*B*B)
 anchor=[Q(2*p*j,q) for j in range(q)]
 lead=[-1]*q;X=[[-lam] for _ in range(q)];active=[(j,0) for j in range(q)]
 generic={};diag=[];path=set()
 def addedge(a,b,y):
  key=(a,b)
  if key not in generic:generic[key]=y
 def epoch(y):
  for j in range(q):addedge(active[j],active[(j+1)%q],y)
 epoch(Q(0))
 for t,(tag,k) in enumerate(W):
  b=times[t]
  if tag=='r':
   old=active[k];x=2*lam*b-X[k][-1];assert x>lam*b>X[k][-1]
   X[k].append(x);v0=(k,len(X[k])-1);active[k]=v0;path.add((old,v0));lead[k]=2*b-lead[k]
   Bs=[lam*b]
  else:
   old=active[:]
   gamma=[b-x for x in lead];assert min(gamma)>0
   C=1000*kap*kap*max(gamma)**2
   nr=k.bit_count();assert nr<q
   inc=[-C if k>>j&1 else C*nr/Q(q-nr) for j in range(q)]
   assert sum(inc)==0
   offs=[Q(0)]
   for z in inc[:-1]:offs.append(offs[-1]+z)
   Bs=[lam*b+lam*lam*c for c in offs]
   for j in range(q):
    x=2*Bs[j]-X[j][-1];assert x>Bs[j]>X[j][-1]
    X[j].append(x);active[j]=(j,len(X[j])-1);path.add((old[j],active[j]));lead[j]=2*b-lead[j]
   for j in range(q):
    l=(j+1)%q
    reverse=bool(k>>j&1)
    u,v0=(old[j],active[l]) if reverse else (active[j],old[l])
    diag.append((j,u,v0,reverse,(X[j][-2],X[j][-1]),(X[l][-2],X[l][-1])))
  y=lam*Q(b+times[t+1],2) if t+1<len(W) else lam*Q(b+1)
  assert y>max(Bs)
  epoch(y)
 labels=[(j,i) for j in range(q) for i in range(len(X[j]))];ix={v:i for i,v in enumerate(labels)}
 def stockpoint(t):
  t%=2
  if Q(1,2)<t<Q(3,2):return rational_stock_point(t-1,-1)
  return rational_stock_point(t,1)
 P=[stockpoint(anchor[j]+X[j][i]) for j,i in labels]
 n=len(P);assert len(set(P))==n and all(x*x+y*y==1 for x,y in P)
 t0=Q(p,q);Z=sq(sinpi(t0));a2=add(I(1/(kap*kap)),mul(I(1-1/(kap*kap)),Z));b2=div(a2,I(kap*kap));bb=sqrtI(b2)
 OUT=lam*B
 def bounds(u):
  j,i=u;x=X[j][i]
  return x,X[j][i-1] if i else -OUT,X[j][i+1] if i+1<len(X[j]) else OUT
 def width(u,y):
  x,lo,hi=bounds(u);d0=abs(y-x);d1=min(y-lo,hi-y);assert d0<d1,(u,y,d0,d1)
  return (d0+d1)/2,(d1-d0)/4
 def check(V1,V2,A,B0,i,k):
  for z,x in enumerate(P):
   F=mul(I(2),mul(sub(dot(x,V1),A),sub(dot(x,V2),B0)))
   assert (F[1]<0 if z in (i,k) else F[0]>0),(q,p,i,k,z,F)
 countg=0;countd=0;counta=0
 for (u,v0),y in generic.items():
  j=u[0];l=v0[0];assert (j+1)%q==l
  w,mu=width(u,y);ww,mm=width(v0,y);A=cospi(w);B0=cospi(ww)
  H=add(sub(I(1),div(sq(add(A,B0)),I(4))),mul(I(kap*kap/4),sq(sub(A,B0))))
  SS=div(sub(Z,H),add(I(1),mul(I(kap*kap-1),H)))
  assert SS[0]>sq(sinpi(t0-mm/2))[1] and SS[1]<Z[0]
  rot=sub(I(1),mul(I(2),SS)),mul(I(2),sqrtI(mul(SS,sub(I(1),SS))))
  V1=v(anchor[j]+y);V2=cvmul(V1,rot)
  check(V1,V2,A,B0,ix[u],ix[v0]);countg+=1
 def proper(u):
  x,lo,hi=bounds(u);w=min(x-lo,hi-x)/4;assert w>0
  return x-w,x+w
 def Zroots(R):
  x1,x2,x3,x4=R
  d=t0+(x3+x4-x1-x2)/4;al=(x2-x1)/2;be=(x4-x3)/2
  Sd=sq(sinpi(d));L=add(I(1),mul(I(kap*kap-1),Sd));A=cospi(al);B0=cospi(be)
  return add(Sd,mul(L,add(sub(I(1),div(sq(add(A,B0)),I(4))),mul(I(kap*kap/4),sq(sub(A,B0))))))
 def range_cos(a,b,shift=Q(0)):
  C=cospi((a+b)/2+shift);e=2*(b-a)
  return C[0]-e,C[1]+e
 for j,u,v0,rev,R1,R2 in diag:
  R=R1+R2;T=proper(u)+proper(v0)
  def Rr(s):return tuple(a+s*(b-a) for a,b in zip(R,T))
  z0=Zroots(R);z1=Zroots(T)
  if rev:assert z0[1]<Z[0] and z1[0]>Z[1],(q,p,j,rev,z0,z1,Z)
  else:assert z0[0]>Z[1] and z1[1]<Z[0],(q,p,j,rev,z0,z1,Z)
  lo=Q(0);hi=Q(1)
  for _ in range(146):
   m=(lo+hi)/2;V=Zroots(Rr(m))
   if (V[1]<Z[0] if rev else V[0]>Z[1]):lo=m
   elif (V[0]>Z[1] if rev else V[1]<Z[0]):hi=m
   else:break
  assert lo>0 and hi<1
  A0=Rr(lo);B1=Rr(hi);bounds0=[(min(a,b),max(a,b)) for a,b in zip(A0,B1)]
  def halfL(r,s,plus):
   a,b=bounds0[r];c,d=bounds0[s]
   return ((a+c)/2,(b+d)/2) if plus else ((c-b)/2,(d-a)/2)
  m1=halfL(0,1,True);m2=halfL(2,3,True)
  w1=halfL(0,1,False);w2=halfL(2,3,False)
  # These intervals are extremely small; direct Lipschitz trig certification.
  A=range_cos(*w1);B0=range_cos(*w2)
  def center(M,g):
   L,H=M[0]+anchor[g],M[1]+anchor[g]
   return range_cos(L,H),range_cos(L,H,Q(-1,2))
  V1=center(m1,u[0]);V2=center(m2,v0[0])
  check(V1,V2,A,B0,ix[u],ix[v0]);countd+=1
 for u,v0 in path:
  j,i=u;assert v0==(j,i+1)
  a=anchor[j]+X[j][i];b=anchor[j]+X[j][i+1];d=(b-a)/2;V=v((a+b)/2);N=neg(V[1]),V[0];x0=cospi(d);y0=sinpi(d);c=add(x0,mul(bb,sqrtI(sub(I(1),div(sq(y0),a2)))))
  shift=min(bb[0]/100,(1-x0[1])/100);assert shift>0
  for _ in range(80):
   cc=sub(c,I(shift));FF=[]
   for z,x in enumerate(P):
    xx=dot(x,V);yy=dot(x,N);F=sub(add(div(sq(sub(xx,cc)),b2),div(sq(yy),a2)),I(1));FF.append(F)
   if all((F[1]<0 if z in (ix[u],ix[v0]) else F[0]>0) for z,F in enumerate(FF)):break
   shift/=2
  else:raise AssertionError((u,v0))
  counta+=1
 print("actual mixed cylinder",q,p,"labels",n,"generic cross",countg,"signed diagonals",countd,"same-row",counta,"strict signatures",n*(countg+countd+counta))
geometry(6,1,W,Q(2))
# two additional rotation orders/sign patterns, including close-to-circle aspect
geometry(5,2,[('l',3),('r',2),('l',20)],Q(1)+Q(1,10**12))
geometry(7,2,[('r',0),('l',43),('l',0)],Q(3))
print("PASS mixed simultaneous angular events actual fixed-shape lower witnesses")
