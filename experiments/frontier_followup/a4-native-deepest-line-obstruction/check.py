from fractions import Fraction as F
from itertools import combinations
from math import hypot

def dot(a,b): return sum(x*y for x,y in zip(a,b))
def sub(a,b): return tuple(x-y for x,y in zip(a,b))
def cross(a,b): return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def circ(t): return (2*t/(1+t*t),(1-t*t)/(1+t*t))
def det(a,b): return a[0]*b[1]-a[1]*b[0]

def oppose(v,w):
    a,b=(-float(x+y) for x,y in zip(v,w))
    d=hypot(a,b); a/=d;b/=d
    if b<-.9:
        t=F(str(-a/(1-b))).limit_denominator(10**9)
        n=tuple(-x for x in circ(t))
    else:
        t=F(str(a/(1+b))).limit_denominator(10**9)
        n=circ(t)
    assert dot(n,v)<0 and dot(n,w)<0 and dot(n,n)==1
    return n

def run(m):
    tt=[u for j in range(1,m+1) for u in (F(1,j),-F(j)+F(1,4))]
    v=[circ(t) for t in tt]; n=len(v)
    gap=min(1-dot(a,b) for a,b in combinations(v,2))
    delta=gap/(100*m)
    C=[(3+delta*t**3/(1+t*t),*w) for t,w in zip(tt,v)]
    bad=set()
    for x,y,z in combinations(C,3):
        normal=cross(sub(y,x),sub(z,x))
        if normal[0]: bad.add(dot(normal,x)/normal[0])
    ax=lambda j:(next(F(j)+F(i,100*(len(bad)+1)) for i in range(len(bad)+1)
                      if F(j)+F(i,100*(len(bad)+1)) not in bad),F(0),F(0))
    a,b=ax(1),ax(2); P=[a,b]+C
    ds={}
    for i,j in combinations(range(len(P)),2):
        q=[]
        for h in range(len(P)):
            if h in (i,j): continue
            z=cross(sub(P[j],P[i]),sub(P[h],P[i]))
            pos=neg=0
            for k,x in enumerate(P):
                if k in (i,j,h): continue
                u=dot(z,sub(x,P[i]));assert u!=0
                pos+=u>0;neg+=u<0
            q.append(min(pos,neg))
        ds[i,j]=min(q)
    assert ds[0,1]==m-1
    assert max(d for ij,d in ds.items() if ij!=(0,1))<m-1
    assert max(d for (i,j),d in ds.items() if i>=2)<=(n-2)//3+2
    assert max(d for (i,j),d in ds.items() if i<2<=j)<=1
    u=(F(5),F(0),F(0)); assert [i for i,p in enumerate(P) if 2*dot(p,u)<=dot(u,u)]==[0,1]
    win=[v[0],v[1],v[-1]]
    rho=min(det(win[i-1],win[i]) for i in range(3));assert rho>0
    eps=min(F(1,100),rho/4)
    D={oppose(x,y) for x,y in combinations(v,2)}
    ca,sa=F(5,13),F(12,13)
    for y,z in v:
        for s in (-1,1): D.add((-ca*y+s*sa*z,-ca*z-s*sa*y))
    T=P+[u]+[(F(0),eps*y,eps*z) for y,z in sorted(D)]
    masks=[]
    for x in T:
        mask=0
        for j,w in enumerate(T):
            if 2*dot(x,w)>dot(w,w): mask|=1<<j
        masks.append(mask)
    full=(1<<len(T))-1
    assert all(x|y!=full for x,y in combinations(masks,2))
    assert masks[2]|masks[3]|masks[n+1]==full
    cover=[sum(2*dot(x,w)>dot(w,w) for x in P) for w in T]
    assert min(cover)>=m-2  # at most one antipodal pair ambiguous, plus tiny probe thresholds checked
    print(m,len(T),ds[0,1],max(d for ij,d in ds.items() if ij!=(0,1)),min(cover))
for m in (8,11,16): run(m)
