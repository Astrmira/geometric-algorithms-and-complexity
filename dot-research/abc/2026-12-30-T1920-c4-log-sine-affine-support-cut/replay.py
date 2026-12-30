from fractions import Fraction as F
from itertools import combinations,product
from math import atan2,pi
from random import Random
from log_support import logsine,secant,tangent,verify_support,numeric_choose,PI
rng=Random(20261230)

def atan_short(t):
    t=F(t);assert 0<=t<=F(1,2)
    s=sum((-1)**j*t**(2*j+1)/F(2*j+1) for j in range(28));u=s+t**57/57
    return s,u

def at(t):
    t=F(t);assert t>=0
    if t>1:
        l,h=at(1/t);return PI[0]/2-h,PI[1]/2-l
    if t<=F(1,2):return atan_short(t)
    l,h=atan_short(F(1,2));a,b=atan_short((t-F(1,2))/(1+t/2));return l+a,h+b

def sub(a,b):return a[0]-b[0],a[1]-b[1]
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def angle(a,b,c):
    u,v=sub(a,b),sub(c,b);D=dot(u,v);K=abs(cross(u,v));assert K>0
    if not D:bounds=(F(1,2),F(1,2))
    else:
        al,ah=at(F(K,abs(D)));al,ah=al/PI[1],ah/PI[0]
        bounds=(al,ah) if D>0 else (1-ah,1-al)
    return F(K*K,dot(u,u)*dot(v,v)),bounds,atan2(K,D)/pi

def stock(k):
    P=[]
    while len(P)<k+1:
        p=(rng.randrange(-100,101),rng.randrange(-100,101))
        if p not in P and all(cross(sub(b,a),sub(p,a)) for a,b in combinations(P,2)):P.append(p)
    N=[];D=[];O=P[0];A=P[1:];R=F(1)
    for a,b in zip(A,A[1:]+A[:1]):
        N.append(angle(O,a,b));D.append(angle(O,b,a))
        q=N[-1][0]/D[-1][0];assert q==F(dot(sub(b,O),sub(b,O)),dot(sub(a,O),sub(a,O)));R*=q
    assert R==1
    return N,D

def linbox(m,c,b):return min(m*b[0],m*b[1])+c,max(m*b[0],m*b[1])+c

def make(a,b):
    z=numeric_choose([float(x) for x in a],[float(x) for x in b]);assert z
    score,swap,L,T=z;L=[tuple(map(F,p)) for p in L];T=list(map(F,T));A,B=verify_support(L,T)
    if swap:a,b=b,a
    assert all(l<x<h for x,(l,h) in zip(a,L))
    delta=sum(m*x+c for x,(m,c) in zip(a,A))-sum(m*x+c for x,(m,c) in zip(b,B));assert delta>0
    return swap,L,T,A,B

def covered(N,D,box):
    swap,L,T,A,B=box
    if swap:N,D=D,N
    for (_,x,_),(l,h) in zip(N,L):
        if x[1]<=l or x[0]>=h:return True
    upper=sum(linbox(m,c,x[1])[1] for (m,c),x in zip(A,N))-sum(linbox(m,c,x[1])[0] for (m,c),x in zip(B,D))
    return upper<=0

# Exact log supports on independent rational angle-grid probes.
countl=countu=0
for _ in range(200):
    a,b=sorted(rng.sample(range(1,1000),2));l,h=F(a,1000),F(b,1000);t=F(rng.randrange(1,1000),1000)
    m,c=secant(l,h);M,C=tangent(t)
    for j in range(11):
        x=l+(h-l)*F(j,10);lo,hi=logsine(x);assert m*x+c<=lo;countl+=1
        u=F(rng.randrange(1,1000),1000);lo,hi=logsine(u);assert M*u+C>=hi;countu+=1
print('rational support checks',countl,countu,'PASS',flush=True)
for k in (3,4,5):
    basea=[F(1,10),F(2,5),F(2,5)]+[F(17,50)]*(k-3);baseb=[F(1,5)]*3+[F(17,50)]*(k-3)
    # Sample independent angle reflections and reversed cycles; every box exact certified.
    bank=[]
    for i in range(80):
        a=[1-x if rng.randrange(2) else x for x in basea];b=[1-x if rng.randrange(2) else x for x in baseb]
        if i%2:a,b=b,a
        bank.append(make(a,b))
    for i in range(30):
        a=[F(rng.randrange(30,971),1000) for _ in range(k)];b=[F(rng.randrange(30,971),1000) for _ in range(k)]
        if numeric_choose([float(x) for x in a],[float(x) for x in b]):bank.append(make(a,b))
    n=0
    for _ in range(40):
        N,D=stock(k)
        z=numeric_choose([x[2] for x in N],[x[2] for x in D]);assert z is None
        for box in bank:assert covered(N,D,box);n+=1
    print('cycle',k,'synthetic boxes',len(bank),'literal squared ratios',40*k,'physical affine cover checks',n,'PASS',flush=True)
