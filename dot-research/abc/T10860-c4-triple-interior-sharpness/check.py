#!/usr/bin/env python3
"""Exact algebraic/native controls for physical triple Jensen saturation construction."""
from fractions import Fraction as F
from math import comb
from random import Random
from itertools import product
r=Random(439981)
relationchecks=closurechecks=rootchecks=prefixchecks=saturation=convexchecks=masschecks=0

# Projective collinear center coordinate identity and equality line.
h=F(1,5);d1=-h;d2=h;d3=(d1+d2)/2
for xi,eta in product([F(j,1000) for j in range(-20,21)],
                       [F(j,1000) for j in range(-20,21)]):
    assert xi*xi+eta*eta<1 and eta!=h
    def rel(d):return (xi-d)/(eta-h)-d/h
    X,Y,Z=map(rel,(d1,d2,d3))
    assert 2*Z==X+Y
    assert (X==Y)==(eta==0)
    U1=X+d1/h;U2=Y+d2/h
    assert U1!=U2
    y=h+(d2-d1)/(U1-U2);x=d1+U1*(y-h)
    assert (x,y)==(xi,eta)
    relationchecks+=1

# Positive spanning correction with three rational tangent directions.
# (1,0),(-3/5,4/5),(-3/5,-4/5), positive kernel (6/5,1,1).
for _ in range(1000):
    vx=F(r.randrange(-100,101),r.randrange(1,20))
    vy=F(r.randrange(-100,101),r.randrange(1,20))
    b=5*vy/4;c=F(0);a=vx+3*b/5
    z=max(F(0),-b,-c,-5*a/6)+1
    a+=6*z/5;b+=z;c+=z
    assert min(a,b,c)>0
    assert a-3*b/5-3*c/5==vx and 4*b/5-4*c/5==vy
    closurechecks+=1

# Matching target convolution H_i(v)=F_i(v) F_i'(v)^5 for rational
# F_i(v)=v/(1-d*v): H=v/(1-d*v)^11. The analytic convergence
# proof in the text applies beyond this exact-coefficient control.
for _ in range(130):
    d=F(r.randrange(-10,11),r.randrange(2,20))
    H=[F(0)]+[F(comb(k+10,10))*d**k for k in range(35)]
    V=[F(1)]
    for k in range(1,35):
        V.append(((k+1)*H[k+1]-sum(V[j]*V[k-j]/comb(k,j)
                                  for j in range(1,k)))/2)
    for k in range(35):
        assert sum(V[j]*V[k-j]/comb(k,j) for j in range(k+1))/F(k+1)==H[k+1]
        rootchecks+=1
    for x in (F(1,1000),F(1,2000)):
        Fx=x/(1-d*x);Fp=1/(1-d*x)**2
        assert (x/(1-d*x)**11)/Fp**5==Fx

# Exact convolution prefix preservation and third truncation dominance
# using a positive rational piecewise-constant root control.
def conv(parts,x):
    z=F(0)
    for a,b,u in parts:
        for c,d,v in parts:
            z+=u*v*max(F(0),min(b,x-c)-max(a,x-d))
    return z
for k in range(100):
    b=F(r.randrange(1,10),20);R=3*b
    P=4*b;a=6*b;M=F(r.randrange(2,30))
    root=[(F(0),a,F(1)),]
    boosted=[(F(0),P,F(1)),(P,a,M)]
    third=[(F(0),b,F(1)),]
    for j in range(31):
        x=R*F(j,30)
        assert conv(boosted,x)==conv(root,x)==x
        if x<=2*b:
            assert conv(third,x)<=conv(root,x)
        if x<=b:assert conv(third,x)==conv(root,x)
        prefixchecks+=1

# Exact convex Jensen inequality; equality on positive low coordinate
# forces the physical line condition X=Y.
q=F(3,5)
phi=lambda x:max(F(0),q-x)**2
for x,y in product([F(i,100) for i in range(101)],repeat=2):
    z=(x+y)/2
    gap=(phi(x)+phi(y))/2-phi(z)
    assert gap>=0
    if min(x,y)<q and x!=y:assert gap>0
    if gap==0 and x<q:assert x==y
    convexchecks+=1

# Common quantile prefix (exact finite pressure-mass accounting).
for _ in range(500):
    low=[F(r.randrange(1,10),7) for j in range(r.randrange(2,8))]
    C_R=sum(low)
    high1=[F(r.randrange(1,10),7) for j in range(r.randrange(2,8))]
    high2=[F(r.randrange(1,10),7) for j in range(r.randrange(2,8))]
    total=max(sum(high1),sum(high2))
    high1[-1]+=total-sum(high1);high2[-1]+=total-sum(high2)
    assert C_R+sum(high1)==C_R+sum(high2)
    xs=[F(j,2*len(low)) for j in range(len(low))]
    # Low same-coordinate matched prefix; arbitrary coupling of tails >=1/2.
    A=list(zip(xs,low))+[(F(1,2)+F(j,20),m) for j,m in enumerate(high1)]
    B=list(zip(xs,low))+[(F(1,2)+F(j,20),m) for j,m in enumerate(high2)]
    av=[m for x,m in A];bv=[m for y,m in B];i=j=0;coupling=[]
    while i<len(A) and j<len(B):
        if av[i]==0:i+=1;continue
        if bv[j]==0:j+=1;continue
        m=min(av[i],bv[j]);x=A[i][0];y=B[j][0];z=(x+y)/2
        coupling.append((x,y,z,m));av[i]-=m;bv[j]-=m
    assert sum(m for x,y,z,m in coupling)==C_R+total
    assert all(x==y==z for x,y,z,m in coupling if min(x,y)<F(1,2))
    assert sum(m for x,y,z,m in coupling if z<F(1,2))==C_R
    # Third demand equals all low prefix except optionally its high end;
    # local convex cutoff below that omission gives equality.
    k=len(low)-1;q0=xs[k]
    test=lambda z:max(F(0),q0-z)**2
    third=list(zip(xs[:k],low[:k]))
    target=sum(test(z)*m for z,m in third)
    assert sum(test(x)*m for x,y,z,m in coupling)==target
    assert sum(test(y)*m for x,y,z,m in coupling)==target
    assert sum(test(z)*m for x,y,z,m in coupling)==target
    saturation+=sum(m for x,y,z,m in coupling if x<q0)==sum(low[:k])
    masschecks+=1
print("MATCH",relationchecks,closurechecks,rootchecks,prefixchecks,saturation,convexchecks,masschecks)
