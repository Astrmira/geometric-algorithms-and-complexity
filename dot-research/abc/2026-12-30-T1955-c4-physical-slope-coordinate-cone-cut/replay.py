from itertools import combinations
from fractions import Fraction as F
from random import Random
from math import atan,pi
from collections import Counter
from slope_cone import choose,coordinate_row,verify_certificate,branch_thresholds,angle_bounds,choose_rows,find_certificate
rng=Random(20261230)

# Literal four-edge cycle, with an extra vertical adjacent chord.
n=6;E=list(combinations(range(n),2));v=E.index((4,5))
C=[[E.index((0,3)),1,'11/100','1'],[E.index((1,3)),-1,'89/100','1'],[E.index((1,2)),1,'101/100','1'],[E.index((0,2)),-1,'89/100','1']]
S=verify_certificate(n,v,C);assert S[:n-2]==[F(-78,100),F(-66,100),F(-78,100),0]
print('literal 4-cycle certificate',S,'PASS',flush=True)

def abstract(k):
    # Vary the inconsistent but triangle-betweenness-valid four-core slopes.
    a=F(rng.randrange(0,11),100);b=F(rng.randrange(90,111),100);c=F(rng.randrange(0,11),100)
    m={(0,1):a,(1,2):b,(2,3):c,(0,2):F(rng.randrange(80,90),100),(1,3):F(rng.randrange(80,90),100),(0,3):F(rng.randrange(15,25),100)}
    assert all(min(m[i,j],m[j,z])<m[i,z]<max(m[i,j],m[j,z]) for i,j,z in combinations(range(4),3))
    E=list(combinations(range(k),2));v=E.index((k-2,k-1));vals=[m.get(e,F(rng.randrange(-90,91),100)) for e in E]
    angles=[.5+atan(float(x))/pi for x in vals];angles[v]=1.
    return k,v,E,vals,angles

bank=[];counts=Counter();detected=0
for k in (6,7,8):
    for _ in range(20):
        n,v,E,m,a=abstract(k);z=choose(n,v,a)
        if z is None:continue
        score,C,T=z;assert score>0;S=verify_certificate(n,v,C)
        # Independently check all exact candidate slope bounds and corresponding
        # complement rows are strictly violated by its certified angle.
        for edge,side,t in T:
            l,h=angle_bounds(m[edge])
            assert t>h if side==1 else t<l
        bank.append((n,v,C,T));counts[len(C)]+=1;detected+=1
    print('synthetic banks up to n',k,'certificates',detected,flush=True)
assert detected>=50
print('support histogram',dict(counts),flush=True)

def physical(n,v):
    E=list(combinations(range(n),2));q,w=E[v];assert w==q+1
    xx=[0]
    for h in range(n-1):xx.append(xx[-1]+(0 if h==q else rng.randrange(1,30)))
    while True:
        yy=[rng.randrange(-100,101) for _ in range(n)]
        if yy[q]==yy[q+1]:continue
        if all((xx[j]-xx[i])*(yy[k]-yy[i])!=(xx[k]-xx[i])*(yy[j]-yy[i]) for i,j,k in combinations(range(n),3)):break
    slopes=[];angles=[]
    for e,(i,j) in enumerate(E):
        if e==v:slopes.append(None);angles.append(float(yy[j]>yy[i]));continue
        m=F(yy[j]-yy[i],xx[j]-xx[i]);slopes.append(m);angles.append(.5+atan(float(m))/pi)
    return slopes,angles

checks=direct=0
for n in (6,7,8):
    E=list(combinations(range(n),2))
    for _ in range(18):
        v=E.index((n-2,n-1));slopes,a=physical(n,v)
        # Direct LP discovery should find no exact contradiction if all chosen
        # slope thresholds actually hold strictly for this physical stock.
        for h in (.05,.0125,.003125):
            rr=choose_rows(n,v,a,h)
            assert all((slopes[e]<F(m)) if s==1 else (slopes[e]>F(m)) for e,s,m in rr)
            assert find_certificate(n,v,rr) is None;direct+=1
        for nn,vv,C,T in bank:
            if (nn,vv)!=(n,v):continue
            # At least one chart alternative holds; compare using actual
            # rational slopes to certified angle brackets.
            assert any((angle_bounds(slopes[e])[0]>=t if s==1 else angle_bounds(slopes[e])[1]<=t) for e,s,t in T)
            checks+=1
print('actual point banks',54,'strict bound-cone negative controls',direct,'physical branch covers',checks,'PASS',flush=True)
