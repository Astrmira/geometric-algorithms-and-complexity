from fractions import Fraction as Q
from itertools import product
from random import Random
from math import ceil

def unit(s):return (1-s*s)/(1+s*s),2*s/(1+s*s)
def dot(p,q):return sum(x*y for x,y in zip(p,q))
def F(p,E):
    (cx,cy),(a,b,d)=E
    x,y=p[0]-cx,p[1]-cy
    return a*x*x+2*b*x*y+d*y*y-1
def rot90(p,j):
    x,y=p
    return [(x,y),(-y,x),(-x,-y),(y,-x)][j]
def strip(x,M):
    if not -Q(3,4)<=x<=Q(3,4):return None
    return min(M-1,int((x+Q(3,4))*M/Q(3,2)))
def getrows(P,j,s,M):
    return sorted((i for i,p in enumerate(P) if rot90(p,j)[1]>=0 and strip(rot90(p,j)[0],M)==s),key=lambda i:rot90(P[i],j)[0])
def altword(rows,C,D):
    w=[]
    for i in rows:
        s=(i in C)-(i in D)
        if s and (not w or w[-1]!=s):w.append(s)
    return w
def near(E):
    (x,y),(a,b,d)=E
    e=Q(1,512)
    return a>0 and a*d-b*b==1 and x*x+y*y<=e*e and max(abs(a-1)+abs(b),abs(d-1)+abs(b))<=e
def mk(a,b,x,y):
    return ((x,y),(a,b,(1+b*b)/a))

rng=Random(46137)
banks=cols=marks=cover_tests=words=pairs=rows_count=0
maxword=0
for h in range(9):
    kappa=[2,3,5,7,11,13,17,19,23][h]
    M=ceil(12*kappa)
    E=[]
    for j in range(9):
        E.append(mk(1+Q(rng.randrange(-11,12),2**15),Q(rng.randrange(-11,12),2**15),Q(rng.randrange(-15,16),2**15),Q(rng.randrange(-15,16),2**15)))
    assert all(near(e) for e in E)
    P=[]
    for j in range(220):
        if j<60:
            p=(Q(rng.randrange(-1000,1001),997),Q(rng.randrange(-1000,1001),991))
        else:
            p0=unit(Q(rng.randrange(-3700,3701),971))
            z=1+Q(rng.randrange(-12,13),2**14)
            p=(z*p0[0],z*p0[1])
        if all(F(p,e)!=0 for e in E) and all(p[0]!=q[0] and p[1]!=q[1] for q in P):P.append(p)
    C=[{i for i,p in enumerate(P) if F(p,e)<0} for e in E]
    # Each trace lies in the union of physical chart windows; select rich subtrace.
    G=[[getrows(P,j,s,M) for s in range(M)] for j in range(4)]
    union=set(i for J in G for I in J for i in I)
    for B in C:
        assert B<=union
        cover_tests+=len(B)
        best=max(len(B.intersection(I)) for J in G for I in J)
        assert 4*M*best>=len(B)
        marks+=best
        cols+=1
    for J in G:
      for I in J:
        for a,b in product(range(len(E)),repeat=2):
            if b<=a:continue
            w=altword(I,C[a],C[b])
            assert len(w)<=4
            maxword=max(maxword,len(w))
            if w:words+=1
            pairs+=1
    rows_count+=len(P);banks+=1

# Actual 4 alternating exclusive rows within one common nearly-circular chart:
# use a near-circular congruent triple-contact perturbation.
def add(p,q):return tuple(x+y for x,y in zip(p,q))
def sub(p,q):return tuple(x-y for x,y in zip(p,q))
def point(a,b,q):
    x,y=unit(q);return a*x,b*y
def tang(a,b,q):
    x,y=unit(q);return -a*y,b*x
def rot(p,r):
    c,s=r;x,y=p;return c*x-s*y,s*x+c*y
def rot_for(a,b,q):
    v=tang(a,b,-q);w=tang(a,b,q)
    d=dot(v,v)
    return dot(v,w)/d,(v[0]*w[1]-v[1]*w[0])/d
def normE(a,b,cs,z):
    c,s=cs
    # A^T R diag(a^-2,b^-2) R^T A
    aa=a*a*(c*c/a**2+s*s/b**2)
    bb=a*b*c*s*(1/a**2-1/b**2)
    dd=b*b*(s*s/a**2+c*c/b**2)
    return ((z[0]/a,z[1]/b),(aa,bb,dd))
sharp=actual_signs=0
for h_exp in [4,6,9,12]:
    a=Q(10001,10000);b=1/a;q=Q(1,3)
    cs=rot_for(a,b,q);h=Q(1,10**h_exp)
    S=None
    for v in [Q(1,10**k) for k in range(1,8)]:
     for sg in [-1,1]:
        z=sub(point(a,b,q),rot(point(a,b,-q+sg*v*h*h),cs))
        e=normE(a,b,cs,z)
        assert near(e)
        Z=[unit(t) for t in [q-h,q-h/100,q+h/100,q+h]]
        V=[F(p,e) for p in Z]
        if all(x*y<0 for x,y in zip(V,V[1:])):
            S=(e,Z,V);break
     if S:break
    assert S
    e,Z,V=S
    P=[]
    for p,w in zip(Z,V):
        s=1 if w<0 else -1
        for j in range(1,1000):
            r=1+s*Q(1,2**j)
            p1=(r*p[0],r*p[1])
            if F(p1,e)*w>0:break
        else:raise AssertionError('strict exclusive perturbation')
        assert (dot(p1,p1)<1)!=(F(p1,e)<0)
        P.append(p1)
    C=[{i for i,p in enumerate(P) if dot(p,p)<1},{i for i,p in enumerate(P) if F(p,e)<0}]
    M=24
    found=False
    for j in range(4):
        for s in range(M):
            I=getrows(P,j,s,M)
            if len(I)==4:
                assert len(altword(I,*C))==4
                found=True
    assert found
    sharp+=1;actual_signs+=4

# Exact arithmetic for generalized constants and residue separation.
const_controls=color_controls=0
for kappa in [1,2,5,11,37]:
    P=4*ceil(12*kappa);m0=Q(1,2*P);J=10+P*P
    A=ceil(1792*(J+1)/m0);Gamma=ceil(10240*A/m0)+16*P+1;H=ceil(640/m0)
    assert 224*J<=m0*A/8
    assert Q(1280*A*A,Gamma)<=m0*A/8
    assert Q(160,H)<=m0/4
    assert Gamma>16*P
    # use squared physical bound: h=1/(1024 sqrt(kappa)); any distinct
    # same-residue bin index differs by L>2048 kappa+1, hence cannot contain
    # centers at distance <=2 sqrt(kappa).
    L=ceil(2048*kappa)+3
    assert Q((L-1)**2,1024**2*kappa)>4*kappa
    const_controls+=5
    color_controls+=1
print('actual near-circle grouping banks',banks,'columns',cols,'real rows',rows_count,'trace cover controls',cover_tests,'selected marks before trimming',marks)
print('ordered strip pair checks',pairs,'nonempty exclusive words',words,'max observed word length',maxword)
print('actual sharp four-alternation local stocks',sharp,'strict exclusive sign rows',actual_signs,'generalized constant checks',const_controls,'color residue checks',color_controls,'ALL PASS')
