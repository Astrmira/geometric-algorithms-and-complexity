from amplitude import *
import random,itertools
rng=random.Random(831)
RL=F(15811,5000);RH=F(8101,2500);assert RL*RL<10<F(21,2)<RH*RH
dot=lambda a,b:sum(x*y for x,y in zip(a,b))
det=lambda a,b:a[0]*b[1]-a[1]*b[0]
def angle_signed(v):
 a,b=atan(abs(v));return (a/P1,b/P0) if v>=0 else (-b/P0,-a/P1)
def gap(u,v):
 a,b=det(u,v),dot(u,v)
 if a<0 or a==0 and b<0:a,b=-a,-b
 if a==0:return F(0),F(0)
 if b==0:return F(1,2),F(1,2)
 p,q=angle_signed(a/b)
 return (p,q) if b>0 else (1+p,1+q)
ct=amp=orth=0
for _ in range(100):
 r=RL+(RH-RL)*F(rng.randrange(101),100);s=(r-1/r)/2
 V=[(F(rng.randrange(1,50)),F(rng.randrange(-50,51))) for j in range(10)]+[(F(1),F(1)),(F(1),F(-1))]
 for u,v in itertools.combinations(V,2):
    ti=2*s*u[0]*u[1]/dot(u,u);tj=2*s*v[0]*v[1]/dot(v,v)
    C=(dot(u,v)**2-det(u,v)**2)/(dot(u,u)*dot(v,v));S=2*dot(u,v)*det(u,v)/(dot(u,u)*dot(v,v))
    assert C*C+S*S==1
    assert ti*ti+tj*tj-2*ti*tj*C==s*s*S*S
    assert ti*ti+tj*tj>=s*s*(1-abs(C))
    assert abs(ti)+abs(tj)>=s*abs(S)
    ct+=1;orth+=C==-1
    a,b=gap(u,v)
    for half in (0,1):
       for t in map(F,['1/32','1/16','1/8','3/16','1/4']):
          if F(half,2)+t<=a<=b<=F(half+1,2)-t:
             X=angle_signed(ti);Y=angle_signed(tj)
             lo=lambda z: z[0] if z[0]>=0 else -z[1] if z[1]<=0 else F(0)
             assert lo(X)+lo(Y)>=bound(t,RL,RH,'sum')
             assert max(lo(X),lo(Y))>=bound(t,RL,RH,'max');amp+=2
print('literal phase-free pair identities',ct,'orthogonal',orth,'exact angular lower-amplitude bounds',amp)
