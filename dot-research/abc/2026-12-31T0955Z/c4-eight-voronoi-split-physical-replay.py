from random import Random
from itertools import combinations

def ori(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def lt(f,g):return f[0]*g[1]<g[0]*f[1]
def pair(P,i,j,A,B):
    p,q=P[i],P[j];lo=hi=None
    for k,s in enumerate(P):
        if k==i or k==j:continue
        O=ori(p,q,s)
        v=A*(s[0]-p[0])*(s[0]-q[0])+B*(s[1]-p[1])*(s[1]-q[1])
        if O>0:
            z=(v,O)
            if hi is None or lt(z,hi):hi=z
        elif O<0:
            z=(-v,-O)
            if lo is None or lt(lo,z):lo=z
        elif v<=0:return False
        if lo is not None and hi is not None and not lt(lo,hi):return False
    return True
def graph(P,A,B):return {p for p in combinations(range(len(P)),2) if pair(P,*p,A,B)}
def allowed(P,i,j,axis):
    p,q=P[i],P[j];a,b=sorted((p[axis],q[axis]))
    sign=set()
    for k,s in enumerate(P):
        if k in (i,j):continue
        if a<s[axis]<b:
            v=ori(p,q,s)
            assert v
            sign.add(v>0)
            if len(sign)==2:return False
    return True
def hull(P):
    def chain(seq):
        S=[]
        for p in seq:
            while len(S)>=2 and ori(S[-2],S[-1],p)<=0:S.pop()
            S.append(p)
        return S
    S=sorted(P);return chain(S)[:-1]+chain(S[::-1])[:-1]

P=[[ -17420087279760321640,1945810794749550245621],[8406156571967106152,-938961465584553146101],[-12072106623747236963985391616,9598030292045452735661735936],[1087997843980159156953808896,14799033092643022084987944960],[-35461243560024086470102876160,14919693735063454767258796032],[-568722144872790461960421376,15108690555886090956803407872],[3687569195599232139018633216,15388855942304323948712558592],[12937203762409398299149729792,28531959732066649904326377472]]

from fractions import Fraction as F
G=F(454717,10000)
def witness(i,j,A,B):
    p,q=P[i],P[j];lo=hi=None
    for k,s in enumerate(P):
        if k in (i,j):continue
        O=ori(p,q,s);v=A*(s[0]-p[0])*(s[0]-q[0])+B*(s[1]-p[1])*(s[1]-q[1])
        assert O
        z=F(v,O)
        if O>0:hi=z if hi is None else min(hi,z)
        else:lo=z if lo is None else max(lo,z)
    if lo is not None and hi is not None and not lo<hi:return None
    u=(lo+hi)/2 if lo is not None and hi is not None else lo+1 if lo is not None else hi-1 if hi is not None else F(0)
    t=u/(2*A*B);dx=q[0]-p[0];dy=q[1]-p[1]
    c=(F(p[0]+q[0],2)-B*dy*t,F(p[1]+q[1],2)+A*dx*t)
    norm=lambda s:A*(s[0]-c[0])**2+B*(s[1]-c[1])**2
    d=norm(p);assert norm(q)==d
    md=min(norm(s) for k,s in enumerate(P) if k not in (i,j))
    assert md>d
    r=(d+md)/2
    assert all((norm(s)<r)==(k in (i,j)) for k,s in enumerate(P))
    return r-d
E=graph(P,G.numerator,G.denominator);B=graph(P,G.denominator,G.numerator)
assert len(E)==len(B)==18 and len(E|B)==28
margins=[]
for a,b in ((G.numerator,G.denominator),(G.denominator,G.numerator)):
    actual=set()
    for i,j in combinations(range(len(P)),2):
        w=witness(i,j,a,b)
        if w is not None:assert w>0;actual.add((i,j));margins.append(w)
    assert actual==graph(P,a,b)
# Exact crossing root extrema from affine interpolation.
def diff(p,q):return (p[0]-q[0],p[1]-q[1])
def cross(p,q):return p[0]*q[1]-p[1]*q[0]
roots=[]
for e,f in combinations(list(combinations(range(8),2)),2):
    if len(set(e+f))!=4:continue
    a,b,c,d=map(P.__getitem__,e+f)
    v=diff(b,a);w=diff(d,c);z=diff(c,a);D=cross(v,w)
    if not D:continue
    t=F(cross(z,w),D);u=F(cross(z,v),D)
    if not 0<t<1 or not 0<u<1:continue
    dx=t*(1-t)*v[0]**2-u*(1-u)*w[0]**2
    dy=t*(1-t)*v[1]**2-u*(1-u)*w[1]**2
    assert dx*dy<0
    roots.append(-dy/dx)
assert len(roots)==21 and 1/G<min(roots)<=max(roots)<G
print("G",G,"sites",len(P),"edges",len(E),len(B),"common",len(E&B),"union",len(E|B))
print("min_orient",min(abs(ori(P[i],P[j],P[k])) for i,j,k in combinations(range(8),3)))
print("crossings",len(roots),"root_min",min(roots),"root_max",max(roots))
print("physical strict ellipse signs",36*8,"min_positive_radius_margin",min(margins))
print("PASS: literal K8 at G=45.4717")

from itertools import permutations
T=sorted(combinations(range(8),3),key=lambda z:(z[2],z[0]))
W=1653244581380607
match=None
for p in permutations(range(8)):
    c=sum((ori(P[p[i]],P[p[j]],P[p[k]])>0)<<e for e,(i,j,k) in enumerate(T))
    if c==W or (c^((1<<56)-1))==W:
        match=(p,c!=W);break
assert match is not None
print("atlas class 3 verified via representative",W,"permutation",match[0],"reflection",match[1])
