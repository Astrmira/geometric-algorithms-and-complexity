#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product
from random import Random
rng=Random(20261229)
def power(e):return F(2**e) if e>=0 else F(1,2**(-e))
def axes(lam,k):
    p,q=lam.numerator,lam.denominator
    return power((p+q)*k),power((p-q)*k)
def hit(pt,h,v,a,b,closed):
    x,y=pt
    u=(x-h)**2/a**2+(y-v)**2/b**2
    return u<=1 if closed else u<1
def runs(bits):return sum(v and (i==0 or not bits[i-1]) for i,v in enumerate(bits))
def mingap(values):
    z=sorted(set(values))
    return min((b-a for a,b in zip(z,z[1:])),default=None)
def checktail(lam,positive):
    D=F(4)
    k=1
    if positive:
        # For chosen stock below, y gap will exceed 1/2. Use actual W bound.
        while True:
            a,b=axes(lam,k);r=(b/a)**2;W=4*D*b*b/a+5*r*D*D
            if W<F(1,4):break
            k+=1
        # Choose rational exact contact on two rows. For tiny b use ordinary grid instead.
        if b>=1:
            u=1/(2*b)
            y0=2*b*u/(1+u*u)
            points=[(F(x,2),j*y0) for x,j in product(range(-6,7),range(-3,4))]
            h0=a*(1-u*u)/(1+u*u)
            centers=[(h0,F(0)),(-h0,F(0))]
            # Strict and closed modes must both have exactly two partial contact rows.
            for h,v in centers:
                for closed in [False,True]:
                    mixed=sum(0<sum(hit(P,h,v,a,b,closed) for P in points if P[1]==Y)<len([P for P in points if P[1]==Y]) for Y in [-y0,y0])
                    assert mixed==2
        else:
            points=[(F(x,2),F(j)) for x,j in product(range(-6,7),range(-3,4))]
            centers=[]
        dy=mingap(y for x,y in points)
        assert max(max(abs(x),abs(y)) for x,y in points)<=D and W<dy*dy
        ordered=sorted(points,key=lambda p:(p[1],p[0]))
        for _ in range(40):
            x,y=rng.choice(points)
            # Many centers cause real point incidences/tips; vary y center and x near actual tip.
            v=y+F(rng.randint(-8,8),8)*min(b,1)
            h=x+rng.choice([-1,1])*a*F(rng.randint(24,32),32)
            centers.append((h,v))
    else:
        while True:
            a,b=axes(lam,-k)
            if 2*a<F(1,2):break
            k+=1
        points=[(F(x,2),F(y,2)) for x,y in product(range(-6,7),range(-6,7))]
        assert 2*a<mingap(x for x,y in points)
        ordered=sorted(points,key=lambda p:(p[0],p[1]))
        centers=[]
        for _ in range(40):
            x,y=rng.choice(points)
            centers.append((x+F(rng.randint(-8,8),8)*a,y+F(rng.randint(-8,8),8)*min(b,1)))
    check=positive_count=0
    for h,v in centers:
        for closed in [False,True]:
            bits=[hit(P,h,v,a,b,closed) for P in ordered]
            if any(bits):
                assert abs(h)<=a+D
                assert runs(bits)<=(3 if positive else 1)
                positive_count+=1
            check+=len(bits)
    print("tail",lam,"side","+" if positive else "-","scale integer",k,"strict/open-or-closed sign checks",check,"nonempty",positive_count)
    return check,positive_count
# Balanced trace geometry: independently round physical product points, use exact ellipses.
def round_down(x,n):
    return F((x*2**n).__floor__(),2**n)
def balanced(lam,T):
    p,q=lam.numerator,lam.denominator
    gap=max((3+q+p-1)//(q+p),(3+q-p-1)//(q-p))
    ab=[axes(lam,-j*gap) for j in range(T)]
    a=[x for x,y in ab];b=[y for x,y in ab]
    c=F(59,100)
    rows=[]
    for u,v in product(range(2**T),range(2**(T-1))):
        x=sum((a[i]/c for i in range(T) if (u>>(T-1-i))&1),F(0))
        y=sum((b[j]/c for j in range(T-1) if (v>>j)&1),F(0))
        rows.append([u,v,x,y])
    n=len(rows);dy=b[0]/(4*c*(n+1))
    for j,R in enumerate(rows):R[3]+=(j+1)*dy
    # Rounding much smaller than all normalized gap margins and all physical site separations.
    quantum=0
    while power(-quantum)>=min(a[-1],b[0],dy)/100:
        quantum+=1
    coords=[(round_down(R[2],quantum),round_down(R[3],quantum)) for R in rows]
    assert len(set(coords))==n
    checks=true=0
    for i in range(1,T+1):
        sx=sum((a[j]/c for j in range(i,T)),F(0))
        sy=sum((b[j]/c for j in range(i-1)),F(0))+b[0]/(4*c)
        for pre,bucket in product(range(2**i),range(2**(T-i))):
            start_u=pre<<(T-i);start_v=bucket<<(i-1)
            cx=sum((a[j]/c for j in range(i) if (start_u>>(T-1-j))&1),F(0))+sx/2
            cy=sum((b[j]/c for j in range(i-1,T-1) if (start_v>>j)&1),F(0))+sy/2
            # Use raw exact inequality, independently compare membership to bit block.
            for (u,v,_,_), XY in zip(rows,coords):
                X,Y=XY
                norm=(X-cx)**2/a[i-1]**2+(Y-cy)**2/b[i-1]**2
                assert isinstance(norm,F)
                goal=(u>>(T-i)==pre and v>>(i-1)==bucket)
                assert (norm<F(1))==goal and norm!=1
                # Strong slack deliberately remains after quantization.
                assert norm<F(1,2) if goal else norm>F(5,4)
                checks+=1;true+=goal
    bits=max(max(abs(v.numerator).bit_length(),v.denominator.bit_length()) for P in coords for v in P)
    print("rounded balanced",lam,"T",T,"points",n,"actual signs",checks,"true",true,"coordinate bits",bits)
    return checks,true
t=[0,0]
for lam,pos in product(map(F,["0","1/2","1","5/4","2","11/4","29/10"]),[False,True]):
    r=checktail(lam,pos);t=[a+b for a,b in zip(t,r)]
print("TAIL TOTAL",t)
t=[0,0]
for lam,T in product(map(F,["0","1/4","3/4"]),[4,5]):
    r=balanced(lam,T);t=[a+b for a,b in zip(t,r)]
print("BALANCED TOTAL",t)
