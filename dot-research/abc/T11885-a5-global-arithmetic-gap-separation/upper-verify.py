from fractions import Fraction as F
import json
checks=0
def chk(x): global checks; assert x; checks+=1
ns=[1,2,3,4,5,7,11,20,53,101,1001]
ms=[2,3,4,5,8,13,50,101,1001]
cols=0; banks=0; br=0
for n in ns:
 for m in ms:
  a=F(m,n*m+1); b=F(1,n*m+1); K=n*a*a+b*b; E=a*K
  u=F(m+1,n*(m+1)+1)
  chk(u-a==F(1,(n*m+1)*(n*(m+1)+1)))
  chk((u-a)/2<b*b/2)
  chk(0<K<=a)
  if n<=2:
   beta=2*b-3*K
   chk(-3<beta<0)
   if n==1:
    def small(s):return s*(s*s+(a-b)*s-a*a)
    def price(s):return small(s) if s<=F(1,2) else -small(1-s)
    cs=(-beta)*(1-a)/(1-E); chk(cs>=F(1,3))
    cmin=F(1,3)
   else:
    As=1-2*b
    def small(s):return s*(s*s+As*s-2*a*a)
    def price(s):
     if s<=F(1,3):return small(s)
     if s<=F(1,2):return -small(1-2*s)/2
     if s<F(2,3):return small(2*s-1)/2
     return -small(1-s)
    cs=(-beta)*(1-a)/(1-E); R0=(-beta*a-cs*E)/(-2*a*a-beta)
    chk(cs>2*a*a>=F(8,25))
    cmin=F(8,25)
   for r in [F(j,500) for j in range(1,501)]+[a,1]:
    if r*r<=E:continue
    c=(price(r)-beta*(r-a))/(r*r-E) if n==1 or r<R0 else cs
    chk(c>=cmin);chk(-beta/c<10);cols+=1
   continue
  Rs=F(2,n+2); Rh=F(2,n+1)
  gg=Rs/a+(Rs-a)**2/(a*(Rh-Rs)); gh=Rh/a
  chk(a/Rs<=F(5,6));chk(1-b+b/m>F(81,100));chk(E>F(1,(n+1)**2))
  chk(K*gg>a+5*b/4);chk(K*gh>5*b/4)
  for frac in [F(1,1000),F(1,7),F(1,4),F(1,2)]:
   delta=(u-a)*frac; ap=a+delta
   chk(delta/a<=F(1,28))
   # Rational lower bound on the gap from r0 obtained by squaring.
   amin=ap-Rs*b*F(25,57)
   chk(amin<=0 or amin*amin<E)
   low=a-(a-E/a)/3
   chk(low*low>E)
   for rhi in [(ap+Rs)/2,(Rs+Rh)/2,Rh,1,10,1000]:
    p=(ap-low)/(rhi-low)
    chk(0<p<1)
    r=[low,rhi]; w=[1-p,p]
    caps=[x if x<=Rs else Rs if x<Rh else Rh for x in r]
    ag=sum(y*(x-Rs)/Rs for x,y in zip(r,w) if Rs<x<Rh)
    ah=sum(y*(x-Rh)/Rh for x,y in zip(r,w) if x>=Rh)
    al=ag+ah
    H=a*sum(y/R for R,y in zip(caps,w))-1; Hp=H+delta/a
    chk(al==sum(y*x/R for x,y,R in zip(r,w,caps))-1)
    chk(al<b/2);chk(Hp>=gg*ag+gh*ah>=0)
    chk(0<1+H<=F(4,3))
    chk(E*((1+Hp)**2-1)>=2*a*b*al+2*a*a*ag+a*al*al)
    v=a*al-delta
    chk(v*v/ap<=a*al*al+delta)
    chk(ap*((1+Hp)**2-(1+H)**2)<3*delta)
    for q in [1,2,10,10000]:
     lhs=-q*H*H+(q*H+v)**2/(q+ap)
     rhs=v*v/ap-q*ap/(q+ap)*(H-v/ap)**2
     chk(lhs==rhs);chk(lhs<=v*v/ap)
    banks+=1
   br+=1
print(json.dumps(dict(checks=checks,scalar_columns=cols,shifted_margin_banks=banks,half_gap_points=br,parameter_pairs=len(ns)*len(ms)),separators=(',',':')))
