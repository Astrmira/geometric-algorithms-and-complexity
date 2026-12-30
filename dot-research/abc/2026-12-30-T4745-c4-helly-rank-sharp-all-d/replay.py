#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations
from math import isqrt,lcm,ceil
import random
rng=random.Random(669021)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def sc(a,t):return tuple(t*x for x in a)
def tr(A):return tuple(tuple(A[i][j] for i in range(len(A))) for j in range(len(A[0])))
def mm(A,B):return tuple(tuple(dot(a,b) for b in tr(B)) for a in A)
def mv(A,v):return tuple(dot(a,v) for a in A)
def eye(n):return tuple(tuple(F(i==j) for j in range(n)) for i in range(n))
I=eye(3)
def madd(A,B):return tuple(add(a,b) for a,b in zip(A,B))
def msub(A,B):return tuple(sub(a,b) for a,b in zip(A,B))
def msc(A,s):return tuple(sc(a,s) for a in A)
def outer(a,b):return tuple(tuple(x*y for y in b) for x in a)
def traceprod(A,B):return sum(A[i][j]*B[j][i] for i in range(len(A)) for j in range(len(A)))
def solve(A,b):
 n=len(A);M=[list(row)+[v] for row,v in zip(A,b)]
 for i in range(n):
  j=next((j for j in range(i,n) if M[j][i]),None)
  if j is None:return None
  M[i],M[j]=M[j],M[i];s=M[i][i];M[i]=[x/s for x in M[i]]
  for j in range(n):
   if j!=i and M[j][i]:
    t=M[j][i];M[j]=[x-t*y for x,y in zip(M[j],M[i])]
 return tuple(row[-1] for row in M)
def inv(A):return tr([solve(A,e) for e in eye(len(A))])
def det3(A):
 a,b,c=A
 return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def det(A):
 M=[list(row) for row in A];n=len(M);v=F(1)
 for i in range(n):
  j=next((j for j in range(i,n) if M[j][i]),None)
  if j is None:return F(0)
  if j!=i:M[i],M[j]=M[j],M[i];v=-v
  z=M[i][i];v*=z
  for j in range(i+1,n):
   r=M[j][i]/z
   if r:M[j]=[a-r*b for a,b in zip(M[j],M[i])]
 return v
def SPD(Q):return Q[0][0]>0 and Q[0][0]*Q[1][1]-Q[0][1]**2>0 and det3(Q)>0
def cayley(w):
 a,b,c=w;O=((F(0),-c,b),(c,F(0),-a),(-b,a,F(0)))
 U=mm(madd(I,O),inv(msub(I,O)))
 assert mm(tr(U),U)==I and det3(U)==1
 return U
def normal(H):return(H[0][0]-H[2][2],H[1][1]-H[2][2],2*H[0][1],2*H[0][2],2*H[1][2])
def Qz(z):
 u,v,w,k,l=z
 return ((F(1,3)+u,w,k),(w,F(1,3)+v,l),(k,l,F(1,3)-u-v))
def sqroot_floor(x,bits):
 D=1<<bits;k=isqrt(x.numerator*D*D//x.denominator)
 return F(k,D)
def gram_M(lower,up):
 v0=lower[0][1:];v1=lower[1][1:];v=up[1:]
 w=solve(tr((v0,v1)),sc(v,-1));assert w is not None and min(w)>0
 us=[up[0],lower[0][0],lower[1][0]];vs=[v,v0,v1];ww=[F(1),*w]
 h=sum(a*(1-u*u) for a,u in zip(ww,us))
 t=tuple(sum(a*u*vv[j] for a,u,vv in zip(ww,us,vs)) for j in range(2))
 S=tuple(tuple(sum(a*vv[i]*vv[j] for a,vv in zip(ww,vs)) for j in range(2)) for i in range(2))
 return ((-h,t[0],t[1]),(t[0],S[0][0],S[0][1]),(t[1],S[1][0],S[1][1])),w
def diffnorm(A,B):return sum(abs(a-b) for x,y in zip(A,B) for a,b in zip(x,y))
def local_gadget(h,delta):
 def f(s):return -delta*(1+h*h/4)*s*s+(delta+1+delta*delta)*s-delta
 assert f(F(0))<0 and f(delta)>0
 bits=4*max(delta.denominator.bit_length(),delta.numerator.bit_length(),h.denominator.bit_length())+150
 for attempt in range(6):
  lo=F(0);hi=delta
  for _ in range(bits):
   s=(lo+hi)/2
   if f(s)<0:lo=s
   else:hi=s
  alpha=sqroot_floor((lo+hi)/2,bits);beta=(delta-alpha*alpha)/alpha
  assert alpha>0 and beta>0
  gamma=sqroot_floor(beta*delta/alpha,bits);assert gamma>0
  kap=1/alpha;u0=h/(2*kap)
  lower=[(u0,-beta,gamma),(u0,-beta,-gamma)]
  upper=[(u0+kap,alpha,F(0)),(u0-kap,alpha,F(0))]
  ok=True
  for s,up in zip((1,-1),upper):
   M,w=gram_M(lower,up)
   ideal=((delta+s*h,F(s),F(0)),(F(s),delta,F(0)),(F(0),F(0),delta))
   if diffnorm(M,ideal)>=delta/16:ok=False
  if ok:return lower+upper
  bits*=2
 raise AssertionError
def witness(U,guards,Q):
 Q0=mm(mm(tr(U),Q),U);Qn=msc(Q0,1/Q0[0][0])
 b=Qn[0][1:];C=(Qn[1][1:],Qn[2][1:])
 def gb(r):
  u=r[0];v=r[1:]
  return 1-u*u-2*u*dot(b,v)-dot(v,mv(C,v))
 low=guards[:2];up=guards[2:];dl=[gb(x) for x in low];Al=[];weights=[]
 for p in up:
  M,w=gram_M(low,p);g=-dot(w,dl)-gb(p)
  assert g>0;Al.append(g);weights.append(sum(w))
 eps=min(Al)/(2*max(weights))
 ell2=solve([r[1:] for r in low],tuple(x+eps for x in dl));ell=(F(0),*ell2)
 def sg(x):return dot(x,mv(Qn,x))+dot(ell,x)-1
 gap=min(sg(r) for r in guards);assert gap>0
 expand=gap/2;center=sc(mv(inv(Qn),ell),F(-1,2));rad=dot(center,mv(Qn,center))+1+expand
 return Qn,ell,expand,center,rad
def local_score(p,w):
 Q,ell,ex,_,_=w
 return dot(p,mv(Q,p))+dot(ell,p)-1-ex
def global_score(T,U,p,w):return local_score(mv(tr(U),sub(p,T)),w)
def world(T,U,p):return add(T,mv(U,p))
def homog(p):
 d=lcm(*(x.denominator for x in p));return tuple(x.numerator*(d//x.denominator) for x in p)+(d,)
def diffhom(a,b):return tuple(a[i]*b[3]-b[i]*a[3] for i in range(3))
def cross(a,b):return(a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def gp_increment(existing,p):
 if p in existing:return False
 if len(existing)==2:return any(cross(diffhom(existing[1],existing[0]),diffhom(p,existing[0])))
 if len(existing)<3:return True
 return all(det3((diffhom(b,a),diffhom(c,a),diffhom(p,a)))!=0 for a,b,c in combinations(existing,3))
def perturbed_matrices(worldpair,worldguards,U):
 mid=sc(add(*worldpair),F(1,2));pp=sc(sub(worldpair[1],worldpair[0]),F(1,2))
 _,t,f=tr(U);B=tr((pp,t,f));Bi=inv(B)
 gs=[mv(Bi,sub(x,mid)) for x in worldguards]
 return [mm(mm(B,gram_M(gs[:2],up)[0]),tr(B)) for up in gs[2:]]
allcounts=[0]*7
for m in (6,8):
 U=[];H0=[]
 for i in range(m):
  while True:
   R=cayley(tuple(F(rng.randrange(-7,8),rng.randrange(4,13)) for _ in range(3)))
   p,t,_=tr(R);G=madd(outer(p,t),outer(t,p))
   if all(det(tuple(normal(H) for H in CC+(G,)))!=0 for CC in combinations(H0,4)):
    if G in H0:continue
    U.append(R);H0.append(G);break
 for tries in range(30):
  hs=[F(rng.randrange(-10,11),10**(8+tries//3)) for _ in range(m)]
  H=[madd(G,msc(outer(tr(R)[0],tr(R)[0]),h)) for G,R,h in zip(H0,U,hs)]
  aa=[normal(G) for G in H];qD={};ok=True
  for CC in combinations(range(m),5):
   z=solve([aa[i] for i in CC],[-hs[i]/3 for i in CC])
   if z is None:ok=False;break
   Q=Qz(z)
   if not SPD(Q) or max(abs(x) for x in z)>F(1,100):ok=False;break
   assert all(traceprod(H[i],Q)==0 for i in CC);qD[CC]=Q
  if not ok:continue
  gaps=[]
  for CC in combinations(range(m),6):
   w=solve(tr([aa[i] for i in CC[:5]]),sc(aa[CC[5]],-1))
   if w is None:ok=False;break
   w=(*w,F(1));c0=sum(w[k]*hs[i]/3 for k,i in enumerate(CC))
   if not c0:ok=False;break
   gaps.append(abs(c0)/(100*sum(abs(x) for x in w)))
  if ok:break
 else:raise AssertionError("arrangement failed")
 delta=min([F(1,10000)]+gaps);assert delta>0
 G=[local_gadget(h,delta) for h in hs]
 for i,(R,g) in enumerate(zip(U,G)):
  for s,up in zip((1,-1),g[2:]):
   M,w=gram_M(g[:2],up);WW=mm(mm(R,M),tr(R))
   assert diffnorm(WW,madd(msc(I,delta),msc(H[i],s)))<delta/16
 W=[[] for _ in range(m)]
 for CC,Q in qD.items():
  for i in CC:W[i].append((CC,Q,witness(U[i],G[i],Q)))
 bound=F(1)
 for guards,ws in zip(G,W):
  for p in guards:bound=max(bound,sum(abs(x) for x in p)+2)
  for CC,Q,w in ws:
   Qn,ell,eps,c,rad=w;lower=det3(Qn)/(sum(Qn[j][j] for j in range(3))**2)
   assert lower>0
   bound=max(bound,sum(abs(x) for x in c)+rad/lower+3)
 L=ceil(bound)+1;T=[(F(10*L*i),F(0),F(0)) for i in range(m)]
 stock=[]
 for i in range(m):stock.extend([world(T[i],U[i],r) for r in [(F(-1),F(0),F(0)),(F(1),F(0),F(0))]+G[i]])
 bits=4*max(delta.numerator.bit_length(),delta.denominator.bit_length())+500
 for attempt in range(4):
  eps=F(1,2**bits);pts=[];hy=[]
  for p in stock:
   while True:
    t=F(rng.randrange(1,10**9),10**9);z=add(p,sc((t,t*t,t*t*t),eps));Hh=homog(z)
    if gp_increment(hy,Hh):pts.append(z);hy.append(Hh);break
  ok=True
  for i in range(m):
   new=perturbed_matrices(pts[6*i:6*i+2],pts[6*i+2:6*i+6],U[i])
   for s,Gnew in zip((1,-1),new):
    if diffnorm(Gnew,madd(msc(I,delta),msc(H[i],s)))>=delta/2:ok=False
  if ok:break
  bits*=2
 else:raise AssertionError("GP perturbation too large")
 checks=0
 for i in range(m):
  for CC,Q,w in W[i]:
   vals=[global_score(T[i],U[i],p,w) for p in pts]
   assert all(x!=0 for x in vals)
   assert {j for j,x in enumerate(vals) if x<0}=={6*i,6*i+1}
   checks+=len(vals)
 for CC in combinations(range(m),6):
  ws=solve(tr([aa[i] for i in CC[:5]]),sc(aa[CC[5]],-1));ws=(*ws,F(1))
  const=sum(ws[k]*hs[i]/3 for k,i in enumerate(CC));assert 2*delta*sum(abs(x) for x in ws)<abs(const)
 counts=(m,len(pts),len(qD),sum(map(len,W)),checks,len(list(combinations(range(m),6))),len(list(combinations(pts,4))))
 allcounts=[a+b for a,b in zip(allcounts,counts)]
 print("d3 rank6 tight stock requested/actual GP/5-metric/ellipses/full scores/6-exclusions/GP quadruples",counts,"minimum palette",(m+4)//5,flush=True)
print("total counts",allcounts,flush=True)
print("PASS actual d3 five-compatible/six-forbidden metric palette sharp Helly rank",flush=True)
