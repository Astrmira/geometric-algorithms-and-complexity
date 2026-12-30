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
# Sorted cyclic errors: exact balanced means including sharp sawtooth.
tot=[0]*8
for m in [2,4,6,8,10,16,24,48,100]:
    n=m//2;eta=F(2,3*m)
    for j in range(21):
        if j==0:
            slack=[F(0)]*(m-1)+[eta]
        else:
            ws=[rng.randint(1,1000) for _ in range(m)]
            slack=[eta*w/sum(ws) for w in ws]
        gg=[(1+eta)/m-w for w in slack]
        assert sum(gg)==1 and min(gg)>0
        E=[F(0)]
        for d in gg[:-1]:E.append(E[-1]+d-F(1,m))
        assert E[0]-E[-1]==gg[-1]-F(1,m)
        S=sorted(E);assert all(b-a<=eta/m for a,b in zip(S,S[1:]))
        assert S[-1]-S[0]<eta
        bound=(sum(S[n:])-sum(S[:n]))/n
        assert bound<=eta/2
        if j==0:assert bound==eta/2;tot[1]+=1
        else:assert bound<eta/2
        for r in range(20):
            I=set(rng.sample(range(m),n))
            diff=(sum(E[i] for i in I)-sum(E[i] for i in range(m) if i not in I))/n
            assert abs(diff)<=bound;tot[2]+=1
        tot[0]+=1
    print('error-sort m',m,'21 exact cyclic stocks, sawtooth equality eta/2')
for m in range(4,202,2):
    g=F(3*m+2,3*m*m)
    assert g.denominator>=F(3*m*m,4)>3*(m-1)
    tot[3]+=1
P=[(F(0),F(0)),(F(1,3),F(1,3))]
def projgap(P):
    return max(gap(vals)[0] for vals in ([x for x,y in P],[y for x,y in P],[x+y for x,y in P]))
assert projgap(P)==F(2,3)
print('m=2 exact motif gap',projgap(P),'even equality-denominator controls',tot[3])
for m in range(2,52):
    if m%2:
        P=[(F(i,m),F(i,m)) for i in range(m)]
        assert projgap(P)==F(1,m)
    else:
        P=[(F(i,m-1),F(i,m-1)) for i in range(m-1)]
        P.append((F(1,2*m),F(1,3*m)))
        assert len(set(P))==m and projgap(P)<=F(1,m-1)
        assert projgap(P)>=F(1,m)+F(2,3*m*m)
    tot[4]+=1
print('odd uniform/even one-extra upper actual motif stocks',tot[4])
v=(F(1),F(0));w=(F(1,2),F(8661,10000));A=cross(v,w)
for m in [2,4,6,8,10,12,16,24]:
    for r in range(11):
        if r==0:
            P=[(F(i,m-1),F(i,m-1)) for i in range(m-1)]+[(F(1,2*m),F(1,3*m))]
        else:
            pp=list(range(m));rng.shuffle(pp)
            al,be=F(rng.randrange(13),13),F(rng.randrange(17),17)
            P=[(mod1(al+F(i,m)+F(rng.randint(-20,20),2000*m)),
                mod1(be+F(pp[i],m)+F(rng.randint(-20,20),2000*m))) for i in range(m)]
        assert projgap(P)>=F(1,m)+F(2,3*m*m)
        K=F(10);opts=[orient_bank(v,w,P,i) for i in range(3)]
        ibest=max(range(3),key=lambda i:threshold(*opts[i],K))
        ss,n,b=explicit_empty(*opts[ibest],K)
        md=ss*m*m/A
        assert (8*md/(K*(1+F(2,15*m))))**2>3
        tot[5]+=1;tot[6]+=n;tot[7]+=b
print('totals cyclic error stocks/sawtooth exact/balanced tests/denominator checks/motif uppers/physical strengthened barrier stocks/powers/tangencies',*tot)

# Exact four-label orientation cases of the g4 proof.
def match(order):return frozenset(frozenset((order[i],order[i+2])) for i in [0,1])
def edges(order):return {(order[i],order[(i+1)%4]) for i in range(4)}
X=(0,1,2,3);mx=match(X);EX=edges(X);same=0;other=0
for rem in permutations([1,2,3]):
    Y=(0,)+rem;my=match(Y);EY=edges(Y)
    if mx==my:
        assert EY==EX or EY=={(b,a) for a,b in EX};same+=1
    else:
        assert sum((a,b) in EY for a,b in EX)==1
        assert sum((b,a) in EY for a,b in EX)==1
        other+=1
assert (same,other)==(2,4)
assert projgap([(F(0),F(0)),(F(1,3),F(1,3)),(F(2,3),F(2,3)),(F(1,8),F(1,12))])==F(1,3)
print('exact g4 order cases',same,other,'upper actual gap 1/3')
