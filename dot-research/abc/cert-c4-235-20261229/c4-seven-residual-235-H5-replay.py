#!/usr/bin/env python3
"""Outward fixed-rational interval proof in five compressed physical variables, signed U."""
from math import isqrt
import json,sys
S=10**12
class I:
 __slots__=('a','b')
 def __init__(self,a,b=None):self.a=a;self.b=a if b is None else b
 @staticmethod
 def co(x):return x if isinstance(x,I) else I(x*S)
 def __add__(x,y):y=I.co(y);return I(x.a+y.a,x.b+y.b)
 __radd__=__add__
 def __neg__(x):return I(-x.b,-x.a)
 def __sub__(x,y):return x+-I.co(y)
 def __rsub__(x,y):return I.co(y)+-x
 def __mul__(x,y):
  y=I.co(y);v=(x.a*y.a,x.a*y.b,x.b*y.a,x.b*y.b)
  return I(min(v)//S,-((-max(v))//S))
 __rmul__=__mul__
 def __truediv__(x,y):
  y=I.co(y);assert y.a*y.b>0
  v=[(a*S,b) for a in (x.a,x.b) for b in (y.a,y.b)]
  return I(min(a//b for a,b in v),max(-((-a)//b) for a,b in v))
 def __rtruediv__(x,y):return I.co(y)/x
 def sq(x):
  lo=0 if x.a<=0<=x.b else min(x.a*x.a,x.b*x.b)
  hi=max(x.a*x.a,x.b*x.b);return I(lo//S,-((-hi)//S))
 def sqrt(x):
  assert x.a>=0
  return I(isqrt(x.a*S),isqrt(x.b*S)+1)
P=lambda x:I(x)
R=lambda n,d=1:I(n*S//d,-((-n*S)//d))
G=R(47,20) if len(sys.argv)==1 else R(*map(int,sys.argv[1].split('/')))
K=G.sq();m=1-1/K;rho=(G-1/G)/2;gamma=(G+1/G)/2;lam=K/(K-1).sq()
# Initial p>0, U signed. Upper shape ratio G; all variable bounds outward on fixed rational lattice.
init=[((K/(K-1)).a,K.b),(0,(K-1).b),(S,(K-1).b),(0,((K-1)*K-K).b),(-G.b,G.b)]
def ub_hyper(c0,c1):
 crit=1+1/(2*lam)
 def f(a):v=P(a);return v-lam*(v-1).sq()
 if c1<=crit.a:return f(c1).b
 if c0>=crit.b:return f(c0).b
 return (1+1/(4*lam)).b
def ub_du(c0,c1):
 crit=K/2
 def f(a):v=P(a);return m*v*(1-v/K)
 if c1<=crit.a:return f(c1).b
 if c0>=crit.b:return f(c0).b
 return (m*K/4).b
def ub_slack(c0,c1,ua):
 crit=1+2*rho.sq()
 def f(a):v=P(a);return rho.sq()*v-(v-1).sq()/4
 if c1<=crit.a:b=f(c1)
 elif c0>=crit.b:b=f(c0)
 else:b=rho.sq()*(1+rho.sq())
 return (b-rho.sq()*P(ua).sq()).b
def corner_ext(fn,A,B):
 q=[fn(P(a),P(b)) for a in A for b in B];return min(t.a for t in q),max(t.b for t in q)
def bounds(box):
 C,g,x,p,U=[list(a) for a in box]
 for _ in range(5):
  c0,c1=C;g0,g1=g;x0,x1=x;pl,ph=p;ul,uh=U
  z0=max(((K*P(x0)+P(pl))/(K-1)).a,c0-g1);z1=c1-g0
  if z0>z1:return 'D',None
  C[0]=max(c0,z0+g0);g[1]=min(g1,c1-z0);x[1]=min(x1,(m*P(z1)-P(pl)/K).b);p[1]=min(ph,((K-1)*P(z1)-K*P(x0)).b)
  if any(a>b for a,b in (C,g,x,p,U)):return 'D',None
  c0,c1=C;g0,g1=g;x0,x1=x;pl,ph=p;ul,uh=U
  z0=max(((K*P(x0)+P(pl))/(K-1)).a,c0-g1);z1=c1-g0
  u2=ub_hyper(c0,c1)
  if u2<0:return 'U',None
  ub=P(u2).sqrt().b;uh=min(uh,ub);ul=max(ul,-ub);U[1]=uh;U[0]=ul
  if uh<ul:return 'U',None
  e0hi=corner_ext(lambda X,C:X*(C-1)-2*C,x,C)[1];e=e0hi+2*uh
  if e<=0:return 'E',None
  def zpart(cc):
   if z1*z1<=cc*S:Z=P(z1);v=Z+P(cc)/Z
   elif z0*z0>=cc*S:Z=P(z0);v=Z+P(cc)/Z
   else:v=2*P(cc).sqrt()
   return (P(x0)*(P(cc)-1)-2*P(cc)+v).a
  Zlo=max(0,min(zpart(cc) for cc in C));span=z1-x0
  if span<=0:return 'D',None
  coef=(K-1)*P(span)
  if (coef*P(e)-P(x0+pl)*P(Zlo)).b<=0:return 'F',None
  if Zlo>0:ph=min(ph,(coef*P(e)/P(Zlo)-P(x0)).b);p[1]=ph
  ul=max(ul,((P(x0+pl)*P(Zlo)/coef-P(e0hi))/2).a);U[0]=ul
  if ph<pl or ul>uh:return 'F',None
  lamlo=(P(c0)/K).a;ua=max(0,ul,-uh);ub=max(abs(ul),abs(uh))
  Vhi=P(max(0,(P(c1)-P(ua).sq()).b)).sqrt().b;Rhi=(rho*P(Vhi)).b
  dn=max(0,((P(c0)+P(Rhi).sq()).sqrt()-P(Rhi)).a)
  dh=max(lamlo,P(dn).sq().a)
  if dh>S:return 'B',None
  duhi=P(max(0,ub_du(c0,c1))).sqrt().b;q=ul-duhi
  if q>=0:
   if ul<=0 or P(ul).sq().b<=(m*P(c0)).a:w=(P(q)/(P(c1)/K)).a
   else:w=q
  else:w=(P(q)/P(lamlo)).a
  w=max(-S,w);whi=S
  Vlo2=max((P(c0)-P(ub).sq()).a,(lam*(P(c0)-1).sq()).a)
  if (gamma.sq()*P(Vlo2)).a>S:
   slack=ub_slack(c0,c1,ua)
   if slack<0:return 'B',None
   rt=P(slack).sqrt().b
   d2lo=(P(c0)+rho.sq()*P(Vlo2)).a;d2hi=(P(c1)+rho.sq()*P(Vhi).sq()).b
   aUlo=min(((P(cc)+1)*P(ul)/2).a for cc in C)
   aUhi=max(((P(cc)+1)*P(uh)/2).b for cc in C)
   diff=(gamma*P(Vhi)*P(rt)).b
   num=aUlo-diff
   w=max(w,(P(num)/P(d2hi if num>=0 else d2lo)).a)
   whi=min(S,(P(aUhi+diff)/P(d2lo)).b) if aUhi+diff>=0 else min(S,(P(aUhi+diff)/P(d2hi)).b)
  if w>whi:return 'B',None
  # Direct and square-decomposition bounds on chord energies.
  q6lo=max((P(Vlo2)+P(max(0,x0-uh,ul-x1)).sq()).a,
          P(x0).sq().a+min((-2*P(uh)*P(xx)).a for xx in x)+c0)
  q6hi=max((P(xx).sq()-2*P(ul)*P(xx)).b for xx in x)+c1
  q0lo=max((P(Vlo2)+P(max(0,pl+ul,-ph-uh)).sq()).a,
          P(pl).sq().a+min((2*P(ul)*P(pp)).a for pp in (pl,ph))+c0)
  q0hi=max((P(pp).sq()+2*P(uh)*P(pp)).b for pp in (pl,ph))+c1
  q0Hbase=P(pl).sq().a+min((2*P(w)*P(pp)).a for pp in (pl,ph));q6Hbase=P(x1).sq().b+max((-2*P(w)*P(xx)).b for xx in x)
  cr=I(ul,uh)*I(x0-ph,x1-pl);dotup=(P(ph)*P(x1)).b+cr.b-c0;dotlo=(P(pl)*P(x0)).a+cr.a-c1
  sin2=S;dabs=max(0,-dotup,dotlo)
  if dabs>0 and q0hi>0 and q6hi>0:sin2=min(S,(1-P(dabs).sq()/(P(q0hi)*P(q6hi))).b)
  if sin2<0:return 'B',None
  M=min(K.b,((1+rho.sq()*P(sin2)).sqrt()+rho*P(sin2).sqrt()).sq().b)
  RH=None
  if q6lo>0 and q0Hbase+dh>0:
   RH=max((P(q6Hbase+D)/P(q0Hbase+D)).b for D in (dh,S));M=min(M,(P(q0hi)*P(RH)/P(q6lo)).b)
  # Joint Apollonius contrast on the intersection of the H-ball and unit disk.
  if q0lo>0 and q0hi>0 and Vlo2>0:
   Vi=I(P(Vlo2).sqrt().a,Vhi);Q0=I(q0lo,q0hi);XP=I(x0+pl,x1+ph)
   cr=I(-dotup,-dotlo)/Q0;ci=gamma*Vi*XP/Q0;rad=rho*Vi*XP/Q0
   LL=(cr.sq()+ci.sq()).sqrt()
   assert LL.a>0
   fr=cr*(1+rad/LL);mod=(LL+rad).sq()
   test=I(x0,x1).sq()-1+2*(I(x0,x1)*I(pl,ph)+1)*fr+(I(pl,ph).sq()-1)*mod
   if test.a>0 and q6lo>0 and q0Hbase+S>0:
    RH2=(P(q6Hbase+S)/P(q0Hbase+S)).b;RH=RH2 if RH is None else min(RH,RH2)
    M=min(M,(P(q0hi)*P(RH2)/P(q6lo)).b)
  coef=P(M-S)*P(span)
  if M<=S or (coef*P(e)-P(x0+pl)*P(Zlo)).b<=0:return 'M',None
  aa=P(M-S)*P(e)
  g[1]=min(g[1],(P(c1-x0)-P(x0+pl)*P(Zlo)/aa).b,(P(c1-x0)-P(x0+pl)/P(M-S)).b)
  x[1]=min(x[1],((aa*P(z1)-P(pl)*P(Zlo))/(aa+P(Zlo))).b)
  if x[0]>x[1] or g[0]>g[1]:return 'M',None
  U[0]=max(ul,((P(x0+pl)*P(Zlo)/coef-P(e0hi))/2).a)
  if Zlo>0:p[1]=min(ph,(coef*P(e)/P(Zlo)-P(x0)).b)
  if any(a>b for a,b in (p,U)):return 'M',None
  Hmax=(K*P(e)).b
  if q6lo>0:Hmax=min(Hmax,(P(e)*P(q6Hbase+S)/P(q6lo)).b)
  if Hmax<=0:return 'B',None
  assert q0lo>0 # physical C-U^2 has a strictly positive lower bound on this domain
  bnorm=max(0,((P(q0lo)+P(Rhi).sq()).sqrt()-P(Rhi)).a)
  q0Hlo=max(q0Hbase+dh,P(bnorm).sq().a)
  eta=1-P(Rhi)/(P(q0lo)+P(Rhi).sq()).sqrt()
  if eta.a>0 and (eta*gamma*P(Vlo2).sqrt()).a>S:q0Hlo=max(q0Hlo,q0Hbase+S)
  p[0]=max(pl,(P(q0lo)/(P(M)*P(e))).a,(P(q0Hlo)/P(Hmax)).a)
  if p[0]>p[1]:return 'H',None
  pl=p[0]
  Bhi=min((P(Hmax)/P(q0Hlo)).b,(P(M)*P(e)/P(q0lo)).b)
  if RH is not None and q6lo>0:Bhi=min(Bhi,(P(e)*P(RH)/P(q6lo)).b)
  if Bhi<=0:return 'H',None
  p[0]=max(p[0],(1/P(Bhi)).a);pl=p[0]
  if pl>p[1]:return 'H',None
  Ahi=max(0,(P(ph)*P(Bhi)-1).b)
  if (P(Bhi)*P(ph)).b<=S:return 'H',None
  if 2*z0>=c1+S:cn=((1-1/P(z1))*P(g1)).b
  else:cn=((P(c1)-1).sq()/(4*P(z0))).b
  Plo=max(0,(P(z0)-2*P(uh)+P(c0)/P(z1)).a,(2*P(c0).sqrt()-2*P(uh)).a)
  D1=None
  if Plo>0:
   Lhi=(P(cn)/P(Plo)).b;Dhi=((1+P(Lhi))/P(z0)).b;siglo=(P(z0)/P(c1)).a
   if siglo>Dhi and Dhi<S:
    D1=(P(siglo-Dhi)*P(S-Dhi)).a
    rest=(P(Ahi)/P(dh)+2*P(Bhi+Dhi)*P(max(0,(P(uh)/P(c0)).b,(P(whi)/P(dh)).b))).b
    Bnum=((P(Bhi)+1)*(P(Bhi)+P(c1)/P(z0))).b
    den=(P(D1)-P(Lhi)*P(rest)).a
    if den>0:
     Ahi=min(Ahi,(P(Lhi)*P(Bnum)/P(den)).b);Bhi=min(Bhi,((1+P(Ahi))/P(pl)).b)
  ell=(P(x0+pl)/P(span)).a
  if ell>=M-S:return 'L',None
  T0lo=(P(M)*P(ell)*P(Plo)/P(M-S-ell)).a
  BQ=(P(Bhi)*P(q0hi)).b
  if T0lo>=BQ:return 'X',None
  if D1 is not None:
   for _ in range(2):
    Blo=(P(T0lo)/P(q0hi)).a;Alo=max(0,(P(pl)*P(Blo)-1).a)
    Llo=(P(D1)*P(Alo)/(P(Bnum)+P(Alo)*P(rest))).a
    if Llo>Lhi:return 'X',None
    if 2*z0>=c1+S:
     g[0]=max(g[0],(P(Llo)*P(Plo)/(1-1/P(z1))).a)
     if g[0]>g[1]:return 'X',None
    T0lo=(P(M)*P(ell)*P(Plo)*(1+P(Llo))/P(M-S-ell)).a
    if T0lo>=BQ:return 'X',None
 return None,[C,g,x,p,U]
nodes=depth=0;stats={}
def rec(box,d=0):
 global nodes,depth
 nodes+=1;depth=max(depth,d)
 if nodes%100000==0:print('PROGRESS',nodes,depth,dict(stats),file=sys.stderr,flush=True)
 tag,b=bounds(box)
 if tag:stats[tag]=stats.get(tag,0)+1;return tag
 assert d<72,(d,b,stats,nodes)
 a=max(range(5),key=lambda a:(b[a][1]-b[a][0])*10**15//(init[a][1]-init[a][0]))
 lo,hi=b[a];mid=(lo+hi)//2;assert lo<mid<hi
 left=[tuple(v) for v in b];right=left.copy();left[a]=(lo,mid);right[a]=(mid,hi)
 return str(a)+rec(left,d+1)+rec(right,d+1)
tree=rec(init)
print(json.dumps(dict(G=[G.a,G.b],scale=S,nodes=nodes,leaves=sum(stats.values()),depth=depth,types=stats,treePrefix=tree),separators=(",",":")))
