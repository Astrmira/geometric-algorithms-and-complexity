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
from collections import Counter
def sqrtI(z):
 assert z[0]>=0
 l=isqrt((z[0].numerator*D*D)//z[0].denominator);h=isqrt((z[1].numerator*D*D)//z[1].denominator)+1
 return Q(l,D),Q(h,D)
def cvmul(U,V):return sub(mul(U[0],V[0]),mul(U[1],V[1])),add(mul(U[0],V[1]),mul(U[1],V[0]))
def setup(cycle,W):
 q=5;M=(1<<q)-1
 S=[s for s in range(1<<q) if not s&(s<<1) and (not cycle or not(s&1 and s&(1<<(q-1))))]
 ix={s:i for i,s in enumerate(S)}
 rules=[]
 for r in range(q):
  b=1<<r
  rules.append([(ix[s^b],None,1) if s&b else (ix[s],ix.get(s|b),0) for s in S])
 V=[s.bit_count() for s in S];seen={};i=0
 while True:
  hi=max(V);N=tuple(x-hi for x in V)
  if N in seen:
   j,old=seen[N];break
  seen[N]=i,hi
  for r in W:V=[(max(V[a],V[b]) if b is not None else V[a])+c for a,b,c in rules[r]]
  i+=1
 return S,j,i,old,hi,N
W5=[1,0,1,3,2,2,4,0,1,0,2]
WP=[1,0,2,1,3,4,3,2,1,3,2,1,0,1,2,1,3,2]
for cyc,W,prev,nxt,g0,g1 in ((True,W5,5,6,18,21),(False,WP,4,5,23,28)):
 S,j,i,old,hi,N=setup(cyc,W)
 assert (j,i,old,hi)==(prev,nxt,g0,g1)
 print("unpruned exact active-state period",cyc,"states",len(S),"period steps",j,i,"max alpha",old,hi,"vector",N)
# Build generic active-overlap word graph and exact integer local point positions.
def graph_for(W,cycle):
 X=[[-1] for _ in range(5)];names=[[(g,0)] for g in range(5)];active=[(g,0) for g in range(5)]
 adj=lambda g:[h for h in range(5) if abs(g-h)==1 or(cycle and abs(g-h)==4)]
 edges={};path=set();times=[3**(t+1) for t in range(len(W))]
 def add(g,h,y):
  a,b=active[g],active[h]
  E=tuple(sorted((a,b)))
  if E not in edges:edges[E]=y
 for g in range(5):
  for h in adj(g):add(g,h,Q(0))
 for t,g in enumerate(W):
  x=2*times[t]-X[g][-1];assert x>times[t]>X[g][-1]
  old=active[g];v=(g,len(X[g]));X[g].append(x);names[g].append(v);active[g]=v
  path.add(tuple(sorted((old,v))))
  y=Q(times[t]+times[t+1],2) if t+1<len(W) else Q(times[t]+1)
  for h in adj(g):add(g,h,y)
 return X,names,edges,path
# Independent exact finite alpha via ordinary explicit graph DP cross-check.
for cyc,W in ((True,W5),(False,WP)):
 for R in (1,2):
  X,N,E,P=graph_for(W*R,cyc);labels=[v for row in N for v in row];index={v:i for i,v in enumerate(labels)}
  # chronological graph has a width-five bag; verify each event's simple DP by actual edge stock.
  pairset={frozenset(e) for e in list(E)+list(P)}
  a=[(g,0) for g in range(5)];D0={}
  for s in range(1<<5):
   subset=[a[g] for g in range(5) if s>>g&1]
   if all(frozenset((u,v)) not in pairset for u,v in product(subset,repeat=2) if u!=v):D0[s]=len(subset)
  counts=[0]*5
  for g in W*R:
   counts[g]+=1;old=a[g];new=(g,counts[g]);next={}
   for s,val in D0.items():
    ss=s&~(1<<g);next[ss]=max(next.get(ss,-1),val)
    if not any(frozenset((a[h],new)) in pairset and s>>h&1 for h in range(5)):
     ss|=1<<g;next[ss]=max(next.get(ss,-1),val+1)
   D0=next;a[g]=new
  dpmax=max(D0.values())
  print("explicit word graph",cyc,"repetitions",R,"labels",len(labels),"cross edges",len(E),"path edges",len(P),"alpha",dpmax)
# True geometric controls for one complete q5-cycle word and one path word on q6,q7.
banks=0;cross=0;adj=0;scores=0
for q,p,W,cyc,R,kap in ((5,1,W5,True,2,Q(2)),(5,2,W5,True,1,Q(1)+Q(1,10**12)),(6,1,WP,False,1,Q(3)),(7,2,WP,False,1,Q(2))):
 X,N,E,P0=graph_for(W*R,cyc);labels=[v for row in N for v in row];ix={v:i for i,v in enumerate(labels)}
 B=10*(max(max(row) for row in X)+2);lam=1/(Q(10**5)*kap*kap*B*B)
 anchors=[Q(2*p*g,q) for g in range(5)]
 def stockpoint(r):
  r%=2
  if Q(1,2)<r<Q(3,2):return rational_stock_point(r-1,-1)
  return rational_stock_point(r,1)
 P=[stockpoint(anchors[g]+lam*X[g][j]) for g,j in labels]
 assert len(set(P))==len(labels) and all(x*x+y*y==1 for x,y in P)
 t0=Q(p,q);Z=sq(sinpi(t0));a2=add(I(1/(kap*kap)),mul(I(1-1/(kap*kap)),Z));b2=div(a2,I(kap*kap));bb=sqrtI(b2)
 def orient(a,b):
  if (a[0]+1)%q==b[0]:return a,b
  if (b[0]+1)%q==a[0]:return b,a
  raise ValueError((a,b))
 def width(u,y):
  g,j=u;x=X[g][j];lo=X[g][j-1] if j else -B;hi=X[g][j+1] if j+1<len(X[g]) else B
  d0=abs(y-x);d1=min(y-lo,hi-y);assert d0<d1,(q,p,u,y,d0,d1)
  return (d0+d1)/2,(d1-d0)/4
 for pair,y in E.items():
  u,vv=orient(*pair);i,j=ix[u],ix[vv];w,mu=width(u,y);ww,mm=width(vv,y)
  al,be=lam*w,lam*ww;A=cospi(al);B0=cospi(be)
  H=add(sub(I(1),div(sq(add(A,B0)),I(4))),mul(I(kap*kap/4),sq(sub(A,B0))))
  SS=div(sub(Z,H),add(I(1),mul(I(kap*kap-1),H)))
  assert SS[0]>sq(sinpi(t0-lam*mm/2))[1] and SS[1]<Z[0],(q,p,u,vv)
  rot=sub(I(1),mul(I(2),SS)),mul(I(2),sqrtI(mul(SS,sub(I(1),SS))))
  V1=v(anchors[u[0]]+lam*y);V2=cvmul(V1,rot)
  for z,x in enumerate(P):
   F=mul(I(2),mul(sub(dot(x,V1),A),sub(dot(x,V2),B0)))
   assert (F[1]<0 if z in (i,j) else F[0]>0),(q,p,u,vv,z,F)
   scores+=1
  cross+=1
 for u,vv in P0:
  g,j=u;k=vv[1];assert vv[0]==g and k==j+1
  i,l=ix[u],ix[vv]
  t1=anchors[g]+lam*X[g][j];t2=anchors[g]+lam*X[g][k];d=(t2-t1)/2
  V=v((t1+t2)/2);WW=neg(V[1]),V[0];x0=cospi(d);y0=sinpi(d)
  c=add(x0,mul(bb,sqrtI(sub(I(1),div(sq(y0),a2)))))
  shift=min(bb[0]/100,(1-x0[1])/100);assert shift>0
  for _ in range(80):
   cc=sub(c,I(shift))
   FF=[]
   for z,x in enumerate(P):
    xx=dot(x,V);yy=dot(x,WW);F=sub(add(div(sq(sub(xx,cc)),b2),div(sq(yy),a2)),I(1));FF.append(F)
   if all((F[1]<0 if z in (i,l) else F[0]>0) for z,F in enumerate(FF)):break
   shift/=2
  else:raise AssertionError((q,p,u,vv))
  adj+=1;scores+=len(P)
 banks+=1
 print("real word cylinder q",q,"p",p,"events",len(W)*R,"labels",len(labels),"axis",kap,"cross",len(E),"same-row adjacent",len(P0))
print("actual rational-circle word banks",banks,"true strict cross ellipses",cross,"same-row ellipses",adj,"physical signs",scores)
print("PASS finite sweep words physical realization and exact unpruned periodic independence certificate")
