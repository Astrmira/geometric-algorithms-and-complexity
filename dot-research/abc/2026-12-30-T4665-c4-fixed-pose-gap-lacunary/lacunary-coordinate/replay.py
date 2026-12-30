
from fractions import Fraction as F
from itertools import product
from math import ceil,lcm
from collections import defaultdict
from random import Random
rng=Random(5911)
def evalpoly(q,y):return sum(c*y**i for i,c in enumerate(q))
def constants(ys,dy,dx):
 r=dy+1;D=lcm(*(y.denominator for y in ys));C=max(sum(abs(y)**i for i in range(r)) for y in ys)
 eta=1/(2*r*D**(r*(r-1)//2)*(r*C)**(r-1))
 L=ceil(100*(dx+1)**2*(C/eta)**2)
 return C,eta,L
def runs(order,subset):
 z=[];cur=[]
 for a in order:
  if a in subset:cur.append(a)
  elif cur:z.append(cur);cur=[]
 if cur:z.append(cur)
 return z
def contiguous(order,S):return len(runs(order,S))<=1
def make_nets(stock,k):
 n=len(stock);s=set()
 if k<3:return set(range(n))
 X=sorted(range(n),key=lambda i:stock[i]);Y=sorted(range(n),key=lambda i:stock[i][::-1])
 s.update(X[k-1::k]);t=k//3
 for i in range(0,n,t):
  B=Y[i:i+t]
  s.add(min(B,key=lambda j:stock[j][0]));s.add(max(B,key=lambda j:stock[j][0]))
 Xfib=defaultdict(list);Yfib=defaultdict(list)
 for i in X:Yfib[stock[i][1]].append(i)
 for i in Y:Xfib[stock[i][0]].append(i)
 for B in list(Xfib.values())+list(Yfib.values()):s.update(B[k-1::k])
 assert len(s)<=20*n/k
 return s
ys=list(map(F,[-7,-3,-1,0,1,2,5,8]))
ys.insert(6,F(5,2));ys=sorted(set(ys))
C,eta,L=constants(ys,2,2);xs=sorted(F(L)**i for i in range(-4,5))
assert all(xs[i+1]/xs[i]>=L for i in range(len(xs)-1))
def stock_for(kind):
 return [(x,y) for i,x in enumerate(xs) for j,y in enumerate(ys) if kind==0 or (i+j)%4!=0]
total_scores=ellipse_tests=extray=extrax=netchecks=0;maxpieces=0;maxexlabels=0;totstrict=totclosed=0
for typ in (0,1):
 stock=stock_for(typ)
 for j,x0 in enumerate(xs):
  for d,e in ((F(0),F(-4)),(F(-1),F(0)),(F(-2),F(1)),(F(3),F(-4)),(F(-7,2),F(5,2))):
   for mode in range(5):
    if mode==0:a=F(1)/x0**2;c=F(0)
    elif mode==1:a=F(L)**3/x0**2;c=-a*x0
    elif mode==2:a=F(1)/x0**2;c=F(2)/x0
    elif mode==3:a=F(L)**2/x0**2;c=-a*x0*F(3,2)
    else:a=F(1,L)/x0**2;c=-F(1)/x0
    q=[e,d,F(1)];M=sum(map(abs,q));h=-c/(2*a);t=-d/2;b2=a*h*h+t*t-e
    if b2<=0:continue
    a2=b2/a
    Qval={y:evalpoly(q,y) for y in ys}
    E_y={y for y in ys if abs(Qval[y])<eta*M};assert len(E_y)<=2
    extray+=len(E_y);maxexlabels=max(maxexlabels,sum(y in E_y for x,y in stock))
    tails=[];headneg=[];vertical=[]
    for x in xs:
     W=max(a*x*x,abs(c)*x)
     if W<=eta*M/4:tails.append(x);continue
     if W<4*C*M:vertical.append(x);continue
     if c<0 and F(1,2)<=a*x/(-c)<=2:vertical.append(x);continue
     if c<0 and a*x/(-c)<F(1,2):headneg.append(x)
    assert len(vertical)<=2 and contiguous(xs,set(headneg)) and tails==xs[:len(tails)]
    extrax+=len(vertical)
    for strict in (False,True):
     act=set()
     for i,(x,y) in enumerate(stock):
      s=(x-h)**2/a2+(y-t)**2/b2
      g=a*x*x+c*x+Qval[y]
      assert s-1==g/b2
      if (s<1 if strict else s<=1):act.add(i)
      total_scores+=1
     pieces=[]
     if headneg:
      z={i for i,(x,y) in enumerate(stock) if x in headneg};assert z<=act;pieces.append(z)
     yruns=runs(ys,{y for y in ys if y not in E_y and Qval[y]<0})
     assert len(yruns)<=3
     for rr in yruns:
      z={i for i,(x,y) in enumerate(stock) if x in tails and y in rr}
      assert z<=act;pieces.append(z)
     for x0 in vertical:
      z={i for i,(x,y) in enumerate(stock) if x==x0 and i in act}
      assert contiguous(sorted(y for x,y in stock if x==x0),{stock[i][1] for i in z});pieces.append(z)
     for y0 in E_y:
      z={i for i,(x,y) in enumerate(stock) if y==y0 and i in act}
      assert contiguous(sorted(x for x,y in stock if y==y0),{stock[i][0] for i in z});pieces.append(z)
     assert set().union(*pieces)==act and all(z<=act for z in pieces) and len(pieces)<=8
     maxpieces=max(maxpieces,len(pieces))
     for K in [1,5,10,20,40,64]:
      if len(act)>=K:
       net=make_nets(stock,ceil(K/8));assert net&act;netchecks+=1
     ellipse_tests+=1
     if strict:totstrict+=1
     else:totclosed+=1
print("actual squared-axis ellipses",ellipse_tests,"strict/closed",totstrict,totclosed,"exact true scores",total_scores)
print("exceptional vertical layers",extrax,"exceptional ordinate levels",extray,"max labels on exceptional ordinates",maxexlabels,"max true pieces",maxpieces,"actual heavy net incidence checks",netchecks)
# General mixed-polynomial extension, exact dominance pieces.
C,eta,L=constants(ys,3,3);xs=sorted(F(L)**i for i in range(-4,5))
mixed=ptscores=exxs=exys=maxR=0
for typ in (0,1):
 stock=stock_for(typ)
 for u in range(120):
  pol=[]
  for j in range(4):
   v=[F(rng.randint(-9,9)) for _ in range(4)]
   if u%7==0 and j%2==1:v=[F(0)]*4
   if u%5==0:v=[-F(j+1),F(1),F(0),F(0)] # actual exact roots on some y levels
   ex=rng.randint(-7,7)
   v=[z*F(L)**ex for z in v];pol.append(v)
  coeffs=[sum(map(abs,v)) for v in pol]
  J=[j for j in range(4) if coeffs[j]>0]
  if not J:continue
  EY=set()
  for j in J:
   e0={y for y in ys if abs(evalpoly(pol[j],y))<eta*coeffs[j]}
   assert len(e0)<=3;EY.update(e0)
  exys+=len(EY)
  # exact strict dominance threshold, and candidate dominant x regions
  Dom=defaultdict(list);near=[]
  A=6*C/eta # 2 dx C/eta
  for x in xs:
   W=[c*x**i for i,c in enumerate(coeffs)];j=max(J,key=lambda j:W[j])
   if all(W[j]>A*W[l] for l in J if l!=j):Dom[j].append(x)
   else:near.append(x)
  assert len(near)<=6 and all(contiguous(xs,set(Dom[j])) for j in J)
  exxs+=len(near)
  for strict in (False,True):
   act=set()
   for i,(x,y) in enumerate(stock):
    v=sum(x**j*evalpoly(q,y) for j,q in enumerate(pol));ptscores+=1
    if (v<0 if strict else v<=0):act.add(i)
   R0=[]
   # rectangle pieces on regular ordinates
   for j,Dx in Dom.items():
    Y={y for y in ys if y not in EY and evalpoly(pol[j],y)<0}
    for rr in runs(ys,Y):
     H={i for i,(x,y) in enumerate(stock) if x in Dx and y in rr};assert H<=act;R0.append(H)
   maxR=max(maxR,len(R0))
   # Exceptional fibers split into univariate polynomial runs.
   for x in near:
    f=sorted(y for x0,y in stock if x==x0)
    S0={stock[i][1] for i in act if stock[i][0]==x}
    for rr in runs(f,S0):R0.append({i for i,(x0,y) in enumerate(stock) if x0==x and y in rr})
   for y in EY:
    f=sorted(x for x,y0 in stock if y0==y)
    S0={stock[i][0] for i in act if stock[i][1]==y}
    for rr in runs(f,S0):R0.append({i for i,(x,y0) in enumerate(stock) if y0==y and x in rr})
   assert all(r<=act for r in R0) and set().union(*R0)==act
   mixed+=1
print("actual fixed-degree mixed polynomial ranges",mixed,"exact true scores",ptscores,"near-tie whole x layers",exxs,"exceptional ordinate layers",exys,"max regular true rectangles",maxR)

# Robust 3-sided range nets: allow deletion of up to s entire ordinate
# levels even if each holds arbitrarily many labels.
def puncture_net(stock,k,s):
 n=len(stock)
 if k<3:return set(range(n))
 ans=set();X=sorted(range(n),key=lambda i:stock[i]);Y=sorted(range(n),key=lambda i:stock[i][::-1]);t=k//3
 for u in range(0,n,t):
  D=defaultdict(list)
  for i in X[u:u+t]:D[stock[i][1]].append(i)
  ys0=sorted(D)
  for y in set(ys0[:s+1]+ys0[-(s+1):]):ans.add(D[y][0])
 for u in range(0,n,t):
  D=defaultdict(list)
  for i in Y[u:u+t]:D[stock[i][1]].append(i)
  mins=sorted((min(v,key=lambda i:stock[i][0]) for v in D.values()),key=lambda i:stock[i][0])
  maxs=sorted((max(v,key=lambda i:stock[i][0]) for v in D.values()),key=lambda i:stock[i][0],reverse=True)
  ans.update(mins[:s+1]);ans.update(maxs[:s+1])
 xf=defaultdict(list);yf=defaultdict(list)
 for i in X:yf[stock[i][1]].append(i)
 for i in Y:xf[stock[i][0]].append(i)
 for v in list(xf.values())+list(yf.values()):ans.update(v[k-1::k])
 assert len(ans)<=20*(s+1)*n/k
 return ans
S=[(x,y) for x in range(16) for y in range(9) if (x*x+y)%5!=0]
netctrl=0
for k in (3,5,8,12,20,32):
 for s in (0,1,2,3):
  N=puncture_net(S,k,s)
  for case in range(300):
   excluded=set(rng.sample(list(range(9)),s))
   lx,rx=sorted(rng.sample(list(range(16)),2));ly,ry=sorted(rng.sample(list(range(9)),2))
   side=case%4
   if side==0:K={i for i,(x,y) in enumerate(S) if lx<=x<=rx and y>=ly and y not in excluded}
   elif side==1:K={i for i,(x,y) in enumerate(S) if lx<=x<=rx and y<=ry and y not in excluded}
   elif side==2:K={i for i,(x,y) in enumerate(S) if ly<=y<=ry and x>=lx and y not in excluded}
   else:K={i for i,(x,y) in enumerate(S) if ly<=y<=ry and x<=rx and y not in excluded}
   if len(K)>=k:assert N&K;netctrl+=1
print("exact deleted-ordinate three-sided heavy range checks",netctrl)
# Actual rotated ellipses and indefinite conics via degree-two
# coefficient dominance; regular pieces are all punctured three-sided
# ranges, not arbitrary rectangles.
C,eta,L=constants(ys,2,2);xs=sorted(F(L)**i for i in range(-4,5))
conics=rotreal=cscores=cparts=cnear=cey=cnets=0
for typ in (0,1):
 stock=stock_for(typ);tests=[]
 for i,x0 in enumerate(xs):
  for p in (F(1,3),F(1,7),F(3,5)):
   co,si=(1-p*p)/(1+p*p),2*p/(1+p*p)
   a2=x0*x0/F(4);b2=F(9)
   h=x0;t=F(-1,2)
   A=co*co/a2+si*si/b2;B=co*si/a2-co*si/b2;C0=si*si/a2+co*co/b2
   D=-2*A*h-2*B*t;E=-2*B*h-2*C0*t;F0=A*h*h+2*B*h*t+C0*t*t-1
   tests.append(([[F0,E,C0],[D,2*B],[A]],(co,si,a2,b2,h,t)))
 for j in range(70):
  Qs=[]
  for i,m in enumerate((3,2,1)):
   v=[F(rng.randint(-7,7))*F(L)**rng.randint(-4,4) for _ in range(m)]
   Qs.append(v)
  tests.append((Qs,None))
 for Qs,ellipse in tests:
  Ms=[sum(map(abs,q)) for q in Qs];J=[i for i in range(3) if Ms[i]]
  if not J:continue
  EY=set()
  for j in J:
   z={y for y in ys if abs(evalpoly(Qs[j],y))<eta*Ms[j]}
   assert len(z)<=len(Qs[j])-1
   EY.update(z)
  assert len(EY)<=3;cey+=len(EY)
  T=4*C/eta
  Dom=defaultdict(list);near=[]
  for x in xs:
   W=[c*x**j for j,c in enumerate(Ms)];j=max(J,key=lambda j:W[j])
   if all(W[j]>T*W[l] for l in J if j!=l):Dom[j].append(x)
   else:near.append(x)
  assert len(near)<=3 and all(contiguous(xs,set(Dom[j])) for j in J)
  if Dom[0]:assert Dom[0]==xs[:len(Dom[0])]
  cnear+=len(near)
  for strict in (False,True):
   act=set()
   for i,(x,y) in enumerate(stock):
    value=sum(x**j*evalpoly(q,y) for j,q in enumerate(Qs));cscores+=1
    if ellipse:
     co,si,a2,b2,h,t=ellipse
     z=(co*(x-h)+si*(y-t))**2/a2+(-si*(x-h)+co*(y-t))**2/b2-1
     assert z==value
    if (value<0 if strict else value<=0):act.add(i)
   parts=[]
   for j,DX in Dom.items():
    Yruns=runs(ys,{y for y in ys if evalpoly(Qs[j],y)<0})
    if j==1:assert len(Yruns)<=1 and all(rr[0]==ys[0] or rr[-1]==ys[-1] for rr in Yruns)
    if j==2:assert not Yruns or Yruns==[ys]
    for rr in Yruns:
     H={i for i,(x,y) in enumerate(stock) if x in DX and y in rr and y not in EY}
     assert H<=act;parts.append(H)
   for x in near:
    f=sorted(y for x0,y in stock if x0==x);S0={stock[i][1] for i in act if stock[i][0]==x}
    for rr in runs(f,S0):parts.append({i for i,(x0,y) in enumerate(stock) if x0==x and y in rr})
   for y in EY:
    f=sorted(x for x,y0 in stock if y0==y);S0={stock[i][0] for i in act if stock[i][1]==y}
    for rr in runs(f,S0):parts.append({i for i,(x,y0) in enumerate(stock) if y0==y and x in rr})
   assert all(z<=act for z in parts) and set().union(*parts)==act;cparts=max(cparts,len(parts))
   for kk in (12,24,40,60):
    if len(act)>=kk:
     N=puncture_net(stock,ceil(kk/max(1,len(parts))),3);assert N&act;cnets+=1
   conics+=1;rotreal+=ellipse is not None
print("actual conic tests",conics,"rotated real ellipses",rotreal,"exact scores",cscores,"exceptional x/y layers",cnear,cey,"max true punctured pieces",cparts,"heavy net checks",cnets)
print("PASS lacunary-coordinate physical trace decomposition and strong-net controls")

