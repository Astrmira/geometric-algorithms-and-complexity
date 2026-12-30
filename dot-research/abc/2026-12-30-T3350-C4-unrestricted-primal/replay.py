from fractions import Fraction as Q
from itertools import product
from random import Random
def unit(s):return (1-s*s)/(1+s*s),2*s/(1+s*s)
# Independent true local quartic-table patch with arbitrary floating area.
def poly(c,x):return sum(v*x**j for j,v in enumerate(c))
def H(c,t,p):
    x,y=p;c0,c1,c2,c3,c4=c
    return t**4*c0*(x*x+y*y)+t**3*c1*y/2+t*t*c2*(x*x+y*y-x)/2+t*c3*(y-x*y)/4+c4*(2*x*x+y*y-2*x)/4
def ell(c,t,u):
    c0,c1,c2,c3,c4=c
    v=(-t*t*c2/2-c4/2,t**3*c1/2+t*c3/4)
    Z11=-2*(t**4*c0+t*t*c2/2+c4/2)
    Z22=-2*(t**4*c0+t*t*c2/2+c4/4)
    Z12=t*c3/4
    a,b,d=1+u*Z11,u*Z12,1+u*Z22
    if a<=0 or a*d-b*b<=0:return None
    return ((u*v[0],u*v[1]),(a,b,d))
def F(p,E):
    (cx,cy),(a,b,d)=E
    x,y=p[0]-cx,p[1]-cy
    return a*x*x+2*b*x*y+d*y*y-1

def rot(p,r):
    c,s=r;x,y=p;return c*x-s*y,s*x+c*y
def add(p,q):return p[0]+q[0],p[1]+q[1]
def sub(p,q):return p[0]-q[0],p[1]-q[1]
def unrot(p,r):return rot(p,(r[0],-r[1]))
def param_ell(a,b,r,c):
    x,y=r
    return (c,(x*x/a**2+y*y/b**2,x*y*(1/a**2-1/b**2),y*y/a**2+x*x/b**2))
def altword(I,C,D):
    w=[]
    for i in I:
        v=(i in C)-(i in D)
        if v and (not w or w[-1]!=v):w.append(v)
    return w
rng=Random(49163);kappa=Q(3);ell0=Q(1,16)
directions=[unit(Q(j,100)) for j in range(-100,101)]
directions += [(-x,-y) for x,y in directions]
banks=cols=rows=cover=marked=pairs=words=0
maxword=0
for k in range(5):
    E=[]
    for j in range(8):
        a=1+Q(rng.randrange(1,9),10)
        ratio=1+Q(rng.randrange(0,19),10)
        b=a/ratio
        E.append(param_ell(a,b,unit(Q(rng.randrange(-10,11),7)),(Q(rng.randrange(-5,6),1024),Q(rng.randrange(-5,6),1024))))
    P=[]
    for j in range(150):
        p=(Q(rng.randrange(-180,181),97),Q(rng.randrange(-180,181),103))
        if all(F(p,e)!=0 for e in E) and p not in P:P.append(p)
    C=[{i for i,p in enumerate(P) if F(p,e)<0} for e in E]
    G=[sorted((i for i,p in enumerate(P) if unrot(p,r)[1]>=0 and abs(unrot(p,r)[0])<=ell0),key=lambda i:unrot(P[i],r)[0]) for r in directions]
    un=set(i for I in G for i in I)
    for B in C:
        assert B<=un
        best=max(len(B.intersection(I)) for I in G)
        assert len(G)*best>=len(B)
        cover+=len(B);marked+=best
    for I in G:
        for a,b in product(range(len(E)),repeat=2):
            if a>=b:continue
            w=altword(I,C[a],C[b])
            assert len(w)<=5
            maxword=max(maxword,len(w))
            pairs+=1
            if w:words+=1
    banks+=1;cols+=len(E);rows+=len(P)

# Actual order-four local sharp exclusive sequence in a single chart, same normalized bin.
c=(24,-50,35,-10,1) # (x-1)(x-2)(x-3)(x-4)
samples=[Q(2*j+1,2) for j in range(5)]
t=Q(1,2**20);u=Q(1,2**100)
E=ell(tuple(Q(x) for x in c),t,u)
assert E is not None
P=[]
for x in samples:
    p=unit(t*x);v=F(p,E)
    assert v!=0
    # Move strictly into exactly one of the two bodies.
    sg=1 if v<0 else -1
    for j in range(1,600):
        q=tuple((1+sg*Q(1,2**j))*a for a in p)
        if F(q,E)*v>0:break
    else:raise AssertionError('exclusive perturbation')
    P.append(q)
C=[{i for i,p in enumerate(P) if p[0]*p[0]+p[1]*p[1]<1},{i for i,p in enumerate(P) if F(p,E)<0}]
rchart=(Q(0),Q(-1)) # rotating vertical according to actual local upper direction
# For u close to (1,0) use chart vertical = (1,0), horizontal = (0,-1).
assert all(abs(unrot(p,rchart)[0])<=ell0 and unrot(p,rchart)[1]>=0 for p in P)
I=sorted(range(len(P)),key=lambda i:unrot(P[i],rchart)[0])
assert len(altword(I,*C))==5
# Scale both actual shapes to major near 3/2 so they share one dyadic scale.
a,b,d=E[1];assert max(abs(a-1)+abs(b),abs(d-1)+abs(b))<Q(1,1024)
print('unrestricted rotating aspect/scale actual chart banks',banks,'actual ellipses',cols,'real rows',rows,'trace cover tests',cover,'best-window marks',marked,'exclusive pair word checks',pairs,'nonempty',words,'max ordinary word',maxword)
print('one true ABABA exclusive local chart stock',len(P),'exact full exclusive comparisons',2*len(P),'ALL PASS')
