from phase_box import *
from atan_helper import atan
import random,itertools
rng=random.Random(827);RL=F(15811,5000);RH=F(8101,2500)
def at(t):
 if t<0:a,b=at(-t);return -b,-a
 a,b=atan(t);return a/P1,b/P0
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def gap(a,b):
 u,v=det(a,b),dot(a,b)
 if u<0 or u==0 and v<0:u,v=-u,-v
 if u==0:return F(0),F(0)
 if v==0:return F(1,2),F(1,2)
 l,h=at(u/v);return (l,h) if v>0 else (1+l,1+h)
def widen(I,t=F(1,10**6)):return F(math.floor(I[0]*10**6),10**6)-t,F(math.ceil(I[1]*10**6),10**6)+t
cnt=0
for _ in range(30):
 r=RL+(RH-RL)*F(rng.randrange(101),100);s=(r-1/r)/2
 V=[(F(rng.randrange(1,40)),F(rng.randrange(-40,41))) for j in range(8)]
 for u,v in itertools.combinations(V,2):
    A=widen(gap(u,v));A=(max(F(0),A[0]),min(F(1),A[1]))
    ti=2*s*u[0]*u[1]/dot(u,u);tj=2*s*v[0]*v[1]/dot(v,v)
    X=widen(at(ti));Y=widen(at(tj))
    l,h=residual(A,X,Y,RL,RH);assert l<=0<=h;cnt+=1
bad=[
 (F(24,100),F(26,100),F(-1,100),F(1,100),F(-1,100),F(1,100)),
 (F(1,1000),F(2,1000),F(19,100),F(21,100),F(-21,100),F(-19,100))
]
for B in bad:
 l,h=residual(B[:2],B[2:4],B[4:],RL,RH);assert l>0 or h<0
 R=box_rows(0,1,0,*B,RL,RH);assert len(R)==6
 print('strict residual box sign','positive' if l>0 else 'negative')
print('actual exact angle box containments',cnt,'impossible boxes',len(bad))
