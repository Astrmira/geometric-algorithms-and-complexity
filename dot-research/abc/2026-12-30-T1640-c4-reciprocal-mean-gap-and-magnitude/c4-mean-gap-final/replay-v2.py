from mean_gap import *
import random
rng=random.Random(7281);count=productct=sharp=amb=0
R=F(8101,2500);Q=(R+1/R)/2
ss=[F(0),F(1,2),F(3,4),F(1),F(5,4),F(3,2),F(2),Q]
for z in range(60):
 r=1+(R-1)*F(rng.randrange(101),100);t=F(rng.randrange(-30,31),rng.randrange(1,30));X=(1-t*t)/(1+t*t);Y=2*t/(1+t*t)
 a=r*X*X+Y*Y/r;c=r*Y*Y+X*X/r;b=(r-1/r)*X*Y;q=(r+1/r)/2;assert a*c-b*b==1
 for m in map(F,[-20,-5,-1,0,1,5,20]):
    p=c*m+b;v=a*m-b
    assert p+v==2*q*m and m*m-(q*q-1)<=p*v<=q*q*m*m;productct+=1
    A=angle(m);P=angle(p);V=angle(v);B=((P[0]+V[0])/2,(P[1]+V[1])/2)
    if m==0:assert p==-v;B=(F(1,2),F(1,2)) # exact oddness, not redundant interval averaging
    L,H=mean_bounds(Q,m)
    assert L<=B[0]<=B[1]<=H
    for s in ss:
       h=support(Q,s);assert B[1]-s*A[0]<=h and -B[0]+s*A[1]<=h+s-1
       count+=2
    for m0 in [F(-2),F(-1,2),F(0),F(1,2),F(2)]:
       alo,ahi=angle_grid(m0);L,H=mean_bounds(Q,m0)
       U=min(alo-A[0],B[1]-H);D=min(A[1]-ahi,L-B[0])
       if U>0 or D>0:
          assert max(U,D)<F(1,10**20);amb+=1
       count+=2
# Rational explicit extremal orientations at Pythagorean slopes.
for m,n in [(F(3,4),F(5,4)),(F(4,3),F(5,3)),(F(5,12),F(13,12)),(F(-3,4),F(5,4))]:
 for r in (F(5,4),F(2),R):
    q=(r+1/r)/2;d=r-1/r
    for mode in (0,1):
       u,w=(d/n,-d*m/n) if mode==0 else (d*m/n,d/n)
       a=q-u/2;c=q+u/2;b=w/2
       assert a*c-b*b==1
       p=c*m+b;v=a*m-b
       assert p+v==2*q*m
       assert p*v==(q*q*m*m if mode==0 else m*m-(q*q-1));sharp+=1
print('actual reciprocal product bounds',productct,'exact affine/conditional mean gap controls',count,'near-equality interval ambiguities',amb,'sharp rational orientations',sharp)
