#!/usr/bin/env python3
from fractions import Fraction as F
from random import Random
from itertools import product,permutations
rng=Random(20261230)
def dot(p,q):return p[0]*q[0]+p[1]*q[1]
def cross(p,q):return p[0]*q[1]-p[1]*q[0]
def norm(p):return dot(p,p)
def add(p,q):return (p[0]+q[0],p[1]+q[1])
def sub(p,q):return (p[0]-q[0],p[1]-q[1])
def mul(k,p):return (k*p[0],k*p[1])
def mod1(x):return x%1
def rot(p,c,s):return (c*p[0]-s*p[1],s*p[0]+c*p[1])
def gap(vals):
    z=sorted(set(mod1(v) for v in vals))
    assert z
    n=len(z)
    cand=[(z[i+1]-z[i],z[i],z[i+1]) for i in range(n-1)]+[(z[0]+1-z[-1],z[-1],z[0]+1)]
    return max(cand)
def orient_bank(v,w,P,i):
    if i==0:return v,w,P
    if i==1:return w,mul(-1,v),[(y,mod1(-x)) for x,y in P]
    if i==2:return sub(w,v),mul(-1,v),[(y,mod1(-x-y)) for x,y in P]
    assert False
def threshold(v,w,P,K):
    g,lo,hi=gap([u for t,u in P])
    return K*(cross(v,w)*g)**2/(4*norm(v))
def explicit_empty(v,w,P,K):
    m=len(P);A=cross(v,w);L2=norm(v);assert A>0 and L2>0
    g,lo,hi=gap([u for t,u in P]);assert g>=F(1,m)
    u0=(lo+hi)/2
    r=dot(v,w)/L2
    forbidden=set()
    for t,u in P:
        for k in (lo,hi):
            if (k-u).denominator==1:
                forbidden.add(mod1(t+(k-u0)*r))
    assert len(forbidden)<=2*m
    eta=next(F(i,2*m+1) for i in range(2*m+1) if F(i,2*m+1) not in forbidden)
    c=add(mul(eta,v),mul(u0,w))
    b2=(A*g)**2/(4*L2);a2=K*K*b2
    checks=0;ties=0
    for i,j in product(range(-2,3),repeat=2):
        for t,u in P:
            p=add(mul(t+i,v),mul(u+j,w));d=sub(p,c)
            normal=cross(v,d)**2/(L2*b2);major=dot(v,d)**2/(L2*a2)
            assert normal>=1 and normal+major>1
            if normal==1:assert major>0;ties+=1
            checks+=1
    assert ties>0
    return K*b2,checks,ties
def random_motif(m,dup):
    den=2*m+7
    S=set()
    while len(S)<m:
        S.add((F(rng.randrange(den),den),F(rng.randrange((m+1)//2 if dup else den),den)))
    return sorted(S)
total=[0]*7
for j,(u,h,c,s) in enumerate([(F(1,2),F(7,8),F(1),F(0)),(F(0),F(1),F(3,5),F(4,5)),
                             (F(1,3),F(1),F(5,13),F(12,13)),(F(1,4),F(5,4),F(20,29),F(21,29))]):
    L=F(j+2,j+1);v=rot((L,F(0)),c,s);w=rot((L*u,L*h),c,s)
    assert 0<=u<=F(1,2) and u*u+h*h>=1 and h*h>=F(3,4)
    assert all(norm(add(mul(i,v),mul(k,w)))>=norm(v) for i,k in product(range(-3,4),repeat=2) if i or k)
    for m in [1,2,3,4,5,8,11,17,32]:
        P=random_motif(m,j%2==1);K=F(3+j)
        A=cross(v,w);total[0]+=1
        for i in range(3):
            V,W,T=orient_bank(v,w,P,i)
            assert len(set(T))==m and cross(V,W)==A
            ss,n,b=explicit_empty(V,W,T,K)
            assert ss==threshold(V,W,T,K)
            total[1]+=1;total[2]+=n;total[3]+=b
    print('physical period',j,'9 motifs, all three actual gap-equality ellipses empty')
for m in [2,4,6,8]:
    n=0;mingap=m
    for p in permutations(range(m)):
        z=sorted(set((i+p[i])%m for i in range(m)))
        g=max([b-a for a,b in zip(z,z[1:])]+[m+z[0]-z[-1]])
        assert len(z)<m and g>=2
        n+=1;mingap=min(mingap,g)
    total[4]+=n
    print('even complete-mapping permutations',m,n,'minimum exact sum gap in grid units',mingap)
for m in [3,5,7,9,11,21]:
    P=[(F(i,m),F(i,m)) for i in range(m)]
    assert all(gap(vals)[0]==F(1,m) for vals in ([x for x,y in P],[y for x,y in P],[x+y for x,y in P]))
print('odd exact three-uniform residue controls 6')
# Genuine near-hexagonal period, arbitrary approximate permutation data.
v=(F(1),F(0));w=(F(1,2),F(8661,10000));A=cross(v,w)
assert norm(w)>1 and F(3,4)<A*A
for m in [2,4,6,8,10,12,16,24]:
    gs=[]
    for r in range(10):
        pp=list(range(m));rng.shuffle(pp)
        al,be=F(rng.randrange(13),13),F(rng.randrange(17),17)
        P=[(mod1(al+F(i,m)+F(rng.randint(-20,20),2000*m)),
            mod1(be+F(pp[i],m)+F(rng.randint(-20,20),2000*m))) for i in range(m)]
        K=F(10)
        gaps=[gap(vals)[0] for vals in ([x for x,y in P],[y for x,y in P],[x+y for x,y in P])]
        assert max(gaps)>F(1,m)*(1+F(1,6*m))
        opts=[orient_bank(v,w,P,i) for i in range(3)]
        ibest=max(range(3),key=lambda i:threshold(*opts[i],K))
        ss,n,b=explicit_empty(*opts[ibest],K)
        # This physical failure area exceeds even the corrected necessary lower
        # density, converted back into area at the actual fixed period/motif.
        md=ss*m*m/A;boundtest=(8*md/(K*(1+F(1,30*m))))**2
        assert boundtest>3
        gs.append(max(gaps)*m)
        total[5]+=1;total[6]+=n
    print('even approximate physical m',m,'stocks',len(gs),'min maximal normalized gap',min(gs))
print('totals period motifs/actual empty ellipses/power tests/forbidden-tangencies/permutations/even perturbed stocks/additional powers',*total)
