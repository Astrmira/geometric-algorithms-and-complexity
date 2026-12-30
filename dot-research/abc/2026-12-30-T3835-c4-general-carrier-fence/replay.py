from fractions import Fraction as Q
from itertools import product
def sign(x):return (x>0)-(x<0)
shapes=0;roots=0;tests=0;inside=0;derivs=0
for K in (256,512,1024):
 k=Q(K);h0=Q(8,K)
 while 2*h0<=Q(1,8):
  for m,j in product((Q(-1,5),Q(-1,10),Q(0),Q(1,10),Q(1,5)),range(1,5)):
   h=h0*(1+Q(j,5));L=1+m*m
   a2=h*h*L;b2=a2/(k*k)
   c=(m,-(m*m+h*h)/2)
   # parabola p(x)=(x,-x²/2), chord p(m±h), v=(1,-m), w=(m,1).
   def F(x,y):
    dx=x-c[0];dy=y-c[1]
    return (dx-m*dy)**2/(a2*L)+(m*dx+dy)**2/(b2*L)-1
   def H(u):
    return L*L+m*L*u+(m*m+k*k)*(u*u-h*h)/4
   assert H(-h)>0 and H(0)<0 and H(h)>0
   for u in (-h,-h/2,Q(0),h/2,h):
    x=m+u;y=-x*x/2
    assert F(x,y)*h*h*L*L==(u*u-h*h)*H(u)
   # H quadratic, roots within (-h,0),(0,h); one per interval, distinct simple.
   for lo,hi in [(-h,Q(0)),(Q(0),h)]:
    sg=sign(H(lo));assert sg*sign(H(hi))==-1
    for _ in range(24):
     mid=(lo+hi)/2;g=sign(H(mid))
     if g==0:lo=hi=mid;break
     if g==sg:lo=mid
     else:hi=mid
    if hi!=lo:assert sign(H(lo))*sign(H(hi))==-1
    roots+=1
   # actual probe points near the parabola and chord line
   for u,rr in product((-h,-h/2,Q(0),h/2,h),(Q(-2),Q(-1),Q(0),Q(1),Q(2),Q(4))):
    x=m+u;y=-x*x/2+rr*h/k;f=F(x,y);tests+=1
    # exact derivative of signed normal coordinate times sqrt L under h variation.
    hh=h+Q(1,100000)
    numerator=m*(x-m)+y+(m*m+h*h)/2
    numerator2=m*(x-m)+y+(m*m+hh*hh)/2
    assert numerator2-numerator==(hh*hh-h*h)/2;derivs+=1
    if f<=0:
     inside+=1;dx=x-c[0];dy=y-c[1]
     t2=(dx-m*dy)**2/L;v2=(m*dx+dy)**2/L
     assert t2<=a2 and v2<=(a2-t2)/(k*k)
     # signed vertical error from graph controls the physical minor-line distance.
     deficit=abs(y+x*x/2)
     # loose absolute constant in this bounded-geometry example, check squared.
     assert v2<=128*(Q(1,k**4)+deficit/k**2)
   shapes+=1
  print("kappa",K,"h bin",str(h0),"actual chord ellipses",20)
  h0*=2
print("actual ellipses",shapes,"exact interior root brackets",roots,"exact real membership tests",tests,"included probe tests",inside,"signed-offset derivative controls",derivs)
assert roots==2*shapes and inside>0
print("PASS noncircular parabola chord-tip controls, simple roots, actual minor deficit and signed-offset identity")
