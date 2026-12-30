from phase_cells import *
import random
rng=random.Random(415)
RL=F(15811,5000);RH=F(8101,2500);assert RL*RL<10<F(21,2)<RH*RH
M=4;K=2
rawct=jointct=0
for i,j in [(0,0),(1,1),(3,0),(4,1),(7,0),(8,1),(11,0),(12,1),(15,0),(15,1)]:
 R0,R1,A,B,u,r,dp,dr,S,Z=cell(M,K,i,j,RL,RH)
 for n in range(9):
    q=F(n,8);v=(q*A[0]+(1-q)*B[0],q*A[1]+(1-q)*B[1])
    rr=R0+(R1-R0)*F(rng.randrange(9),8)
    assert det(A,v)>=0 and det(v,B)>=0 and R0<=rr<=R1
    for z,(L,H) in zip((rr,1/rr),S):
       x,y=raw(v,z);assert L<=x<=y<=H;rawct+=1
    for m in range(3):
       w=(F(rng.randrange(-30,31)),F(rng.randrange(-30,31)))
       if not any(w):w=(F(1),F(0))
       # Independent angle construction: projective orientation by determinant,
       # separately transform actual rational directions with the two maps.
       vv=w if det(v,w)>0 or det(v,w)==0 and dot(v,w)>0 else neg(w)
       AA=gap(v,vv);BB=gap((v[0],rr*v[1]),(vv[0],rr*vv[1]));CC=gap((v[0],v[1]/rr),(vv[0],vv[1]/rr))
       for a,b,c,L,H in Z:
          x,y=add(mul(AA,a),mul(BB,b),mul(CC,c));assert L<=x<=y<=H,(i,j,a,b,c,L,H,x,y)
          jointct+=1
 # exact reference stationary controls: actual random directions at reference
 for _ in range(4):
    w=(F(rng.randrange(1,30)),F(rng.randrange(-30,31)));AA,BB,CC=triplet(u,w,r)
    for a,b,c,_,__ in Z:
       L,H=extrema_ref(u,r,a,b,c);x,y=add(mul(AA,a),mul(BB,b),mul(CC,c));assert L<=x<=y<=H;jointct+=1
print('actual cells',10,'raw shift controls',rawct,'joint exact angle support controls',jointct,'normals',len(normals()))
