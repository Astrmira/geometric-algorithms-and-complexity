from fractions import Fraction as F
def vec(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def rot(x,y):
 return (x[0]*y[0]-x[1]*y[1],x[0]*y[1]+x[1]*y[0])
def sqd(x,y):return sum((a-b)**2 for a,b in zip(x,y))
N=3
ang=[F(0),F(1,4),F(1,2)]
ws=[F(1,100),F(1,1000),F(1,10000)]
sa=[F(2,25),F(1,125),F(1,1250)]
t=[F(a,10000)for a in range(3)]
scale=[F(10)**(-10*j)for j in range(N)]
tau=F(1,8); l=F(10)**-60
hits={}; total=0
for j,mu in enumerate(scale):
 for order,raw in enumerate(sa):
  u=mu*raw/16; ca=2*u/(1+u*u);rho=2*u*u/(1+u*u)
  cv=rot(vec(ang[j]),vec(t[order]))
  C=(ca,rho*cv[0],rho*cv[1])
  assert dot(C,C)<1
  A=mu*raw/8; B=1+ang[j]+t[order]
  Cp=(2*tau*tau*l*A,2*tau**3*l*A*A/B,1-tau*tau*A*A/B**2)
  R2=Cp[1]**2+Cp[2]**2
  assert R2<1 and sqd(Cp,(0,0,1))<R2
  for k,sig in enumerate(scale):
   for i,w in enumerate(ws):
    vv=rot(vec(ang[k]),vec(t[i]));P=(sig*w,*vv)
    x,y=sig*w,1+ang[k]+t[i]
    Pp=(2*tau*tau*l*x,2*tau*l*y,2*tau*tau*l*l*y*y)
    E=(x/A-1)**2+(y/B-1)**2-1
    z=sqd(P,C)-1;zp=sqd(Pp,Cp)-R2
    assert z!=0 and zp!=0 and (zp<0)==(E<0)
    assert (z<0)==(zp<0)==(j==k and i>=order)
    hits[j,k]=hits.get((j,k),0)+(z<0);total+=1
for j in range(N):print('arm',j,'inside counts across arms',[hits[j,k]for k in range(N)])
print('exact squared comparisons across both physical families',2*total)

