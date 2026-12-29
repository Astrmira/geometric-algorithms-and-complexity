#!/usr/bin/env python3
import collections,json

def contract(w):
    return ''.join(c for i,c in enumerate(w) if i==0 or w[i-1]!=c)
def projection(w,a,b):
    return contract(''.join(c for c in w if c in (a,b)))
def canonical(w):
    order={}
    return ''.join(order.setdefault(c,'ABCD'[len(order)]) if c not in order else order[c] for c in w)
def gen():
    def visit(w):
        if len(set(w))==4 and w[0]!=w[-1]:
            yield w
        for c in 'ABCD'[:min(4,len(set(w))+1)]:
            if c==w[-1]:continue
            z=w+c
            if all(len(projection(z,c,d))<=4 for d in 'ABCD' if d!=c):
                yield from visit(z)
    yield from visit('A')
def first(w):
    return any(w.count(c)==1 for c in 'ABCD') or w.count(w[0])<=2 or w.count(w[-1])<=2
def candidates(w):
    for X in 'ABCD':
        ix=[i for i,c in enumerate(w) if c==X]
        if len(ix)!=2 or any(i in (0,len(w)-1) or w[i-1]!=w[i+1] for i in ix):continue
        i,j=ix;Q,P=w[i-1],w[j-1]
        if Q==P:continue
        Z=next(c for c in 'ABCD' if c not in (X,Q,P))
        yield X,i,j,Q,P,Z
def ordinary(w):
    return any(projection(w,Q,P)==Q+P+Q+P and w.index(P)>i and w.rindex(Q)<j
               for X,i,j,Q,P,Z in candidates(w))
def bridge(w):
    for u in (w,w[::-1]):
        for X,i,j,Q,P,Z in candidates(u):
            if projection(u,Q,P)!=Q+P or u.rindex(Z)>=j:continue
            b=contract(u.replace(X,'')).translate(str.maketrans({Q:'Q',P:'P',Z:'Z'}))
            if b in ('QZQZPZP','ZQZPZP','QZQPZP'):return True
    return False



from fractions import Fraction as F
import random,json
def trim(p):
    p=list(p)
    while len(p)>1 and p[-1]==0:p.pop()
    return p
def add(p,q):
    n=max(len(p),len(q));return trim([(p[i] if i<len(p) else 0)+(q[i] if i<len(q) else 0) for i in range(n)])
def mul(p,q):
    r=[F(0)]*(len(p)+len(q)-1)
    for i,a in enumerate(p):
        for j,b in enumerate(q):r[i+j]+=a*b
    return trim(r)
def sc(p,a):return trim([x*a for x in p])
def sub(p,q):return add(p,sc(q,-1))
def roots(*a):
    p=[F(1)]
    for x in a:p=mul(p,[-x,F(1)])
    return p
def ev(p,x):
    s=F(0)
    for a in reversed(p):s=s*x+a
    return s
def der(p):return trim([F(0)] if len(p)==1 else [a*i for i,a in enumerate(p) if i])
def rem(p,q):
    r=list(p)
    while len(r)>=len(q) and any(r):
        h=r[-1]/q[-1];d=len(r)-len(q)
        for j in range(len(q)):r[j+d]-=h*q[j]
        r=trim(r)
    return r
def sturm(p):
    assert any(p)
    S=[p]
    q=der(p)
    if not any(q):return S
    S.append(q)
    while True:
        r=sc(rem(S[-2],S[-1]),-1)
        if not any(r):break
        S.append(r)
    return S
def sg(x):return 1 if x>0 else -1 if x<0 else 0
def side(p,x,d):
    if x is None:return sg(p[-1])*(-1 if d<0 and (len(p)-1)%2 else 1)
    k=0
    while ev(p,x)==0:p=der(p);k+=1;assert any(p)
    return sg(ev(p,x))*(-1 if d<0 and k%2 else 1)
def var(S,x,d):
    z=[side(p,x,d) for p in S];return sum(a!=b for a,b in zip(z,z[1:]))


import numpy as np
from scipy.optimize import linprog
import itertools
def unit(i,t,d=0):
    ans=[F(0)]*12
    if i:
        j=4*(i-1)
        for k in range(d,4):
            z=1
            for a in range(d):z*=k-a
            ans[j+k]=z*t**(k-d)
    return ans
def row(a,b,t,d=0):
    return [x-y for x,y in zip(unit(a,t,d),unit(b,t,d))]
def radd(x,y,z=1):
    return [a+z*b for a,b in zip(x,y)]
def rr(A):
    A=[list(x) for x in A];p=[];j=0
    for i in range(12):
       k=next((k for k in range(j,len(A)) if A[k][i]),None)
       if k is None:continue
       A[j],A[k]=A[k],A[j]
       h=A[j][i];A[j]=[x/h for x in A[j]]
       for k in range(len(A)):
            if k!=j and A[k][i]:A[k]=radd(A[k],A[j],-A[k][i])
       p.append(i);j+=1
       if j==len(A):break
    return A[:j],p
def constraints(w,t,sub,T):
    # Exact Bernstein positivity on refined intervals and positive outward-power coefficients at cutoff.
    N=len(w);ts=[F(-T)]+t+[F(T)]
    eq=[row(a,b,t[i]) for i,(a,b) in enumerate(zip(w,w[1:]))]
    S=[]
    for i,a in enumerate(w):
        l,r=ts[i],ts[i+1]
        for b in range(4):
            if b==a:continue
            if i==0 or i==N-1:
                z=l if i==0 else r
                for d in range(4):
                    S.append([v*((-1)**d if i==0 else 1) for v in row(a,b,z,d)])
            for j in range(sub):
                x=l+(r-l)*F(j,sub);y=l+(r-l)*F(j+1,sub)
                X=row(a,b,x);Y=row(a,b,y)
                if not (j==0 and i and w[i-1]==b):S.append(X)
                S.append(radd(X,row(a,b,x,1),(y-x)/3))
                S.append(radd(Y,row(a,b,y,1),-(y-x)/3))
                if not (j==sub-1 and i<N-1 and w[i+1]==b):S.append(Y)
    return eq,S
def find(w,t):
    eq=[row(a,b,t[i]) for i,(a,b) in enumerate(zip(w,w[1:]))]
    R,p=rr(eq);fs=[i for i in range(12) if i not in p]
    basis=[]
    for f in fs:
        z=[F(0)]*12;z[f]=F(1)
        for i,k in enumerate(p):z[k]=-R[i][f]
        basis.append(z)
    B=np.array(basis,dtype=float).T
    Q,_=np.linalg.qr(B)
    for sub,T in [(1,3),(2,3),(4,4),(8,8),(16,16),(32,32)]:
        _,S=constraints(w,t,sub,T)
        A=np.array(S,dtype=float)
        AA=A@Q
        norms=np.linalg.norm(AA,axis=1)
        if min(norms)<1e-14:continue
        AA=AA/norms[:,None]
        d=len(fs)
        result=linprog([0]*d+[-1],A_ub=np.column_stack((-AA,np.ones(len(AA)))),
                    b_ub=np.zeros(len(AA)),bounds=[(-1,1)]*d+[(0,None)],method="highs")
        if not result.success or result.x[-1]<1e-10:continue
        vec=Q@result.x[:-1]
        v=[F(0)]*12
        for f in fs:v[f]=F(float(vec[f]))
        for i,k in enumerate(p):
            v[k]=-sum(R[i][f]*v[f] for f in fs)
        ps=[[F(0)]]+[trim(v[4*i:4*i+4]) for i in range(3)]
        # Usually exact Sturm succeeds; Bernstein remains an independent construction.
        ok=True
        for i,(a,b) in enumerate(zip(w,w[1:])):
            z=t[i]
            if ev(ps[a],z)!=ev(ps[b],z) or ev(der(subpoly(ps[b],ps[a])),z)<=0:ok=False;break
            if any(ev(ps[a],z)<=ev(ps[c],z) for c in range(4) if c not in (a,b)):ok=False;break
        if not ok:continue
        z=[None]+t+[None]
        for i,a in enumerate(w):
            l,r=z[i],z[i+1]
            x=r-1 if l is None else l+1 if r is None else (l+r)/2
            for b in range(4):
                if a==b:continue
                pD=subpoly(ps[a],ps[b])
                if ev(pD,x)<=0:ok=False;break
                SS=sturm(pD)
                if var(SS,l,1 if l is not None else -1)!=var(SS,r,-1 if r is not None else 1):ok=False;break
            if not ok:break
        if ok:return ps
    return None
subpoly=sub


# Independent direct validation of the deletion/hidden-switch constructions.
def check(ps,w,t):
    for i,(a,b) in enumerate(zip(w,w[1:])):
        z=t[i]
        if ev(ps[a],z)!=ev(ps[b],z) or ev(der(subpoly(ps[b],ps[a])),z)<=0:return False
        if any(ev(ps[a],z)<=ev(ps[c],z) for c in ps if c not in (a,b)):return False
    z=[None]+t+[None]
    for i,a in enumerate(w):
        l,r=z[i],z[i+1]
        x=r-1 if l is None else l+1 if r is None else (l+r)/2
        for b in ps:
            if a==b:continue
            pD=subpoly(ps[a],ps[b])
            if ev(pD,x)<=0:return False
            S=sturm(pD)
            if var(S,l,1 if l is not None else -1)!=var(S,r,-1 if r is not None else 1):return False
    return True

def erase(w,t,X,repair=True):
    ind=[i for i,a in enumerate(w) if a!=X]
    z=[w[ind[0]]];u=[];hidden=0
    for i,j in zip(ind,ind[1:]):
        if w[i]==w[j]:continue
        u.append((t[i]+t[j-1])/2)
        z.append(w[j])
        if j>i+1:hidden+=1
    z=''.join(z)
    alt=None
    if repair and z[0]==z[-1]:
        for a,b in itertools.combinations(sorted(set(z)),2):
            proj=projection(z,a,b)
            if len(proj)==4:alt=proj
    forced=False
    if alt:
        if w[0]==X:z=alt[0]+z;u=[t[0]-1]+u
        else:assert w[-1]==X;z+=alt[-1];u=u+[t[-1]+1]
        hidden+=1;forced=True
    assert all(a!=b for a,b in zip(z,z[1:]))
    assert all(len(projection(z,a,b))<=4 for a,b in itertools.combinations(set(z),2))
    assert z[0]!=z[-1] or all(len(projection(z,a,b))<=3 for a,b in itertools.combinations(set(z),2))
    assert all(a<b for a,b in zip(u,u[1:]))
    return z,u,hidden,forced

def interp(xs,ys):
    p=[F(0)]
    for i,x in enumerate(xs):
        rr=roots(*(y for j,y in enumerate(xs) if j!=i))
        p=add(p,sc(rr,ys[i]/ev(rr,x)))
    return p

def insert(ps,w,t,X):
    bounds=[t[i] for i,(a,b) in enumerate(zip(w,w[1:])) if X in (a,b)]
    # matches to the true old maximum at its unique winning label
    y=[]
    for x in bounds:
        v=sorted((ev(p,x),a) for a,p in ps.items())
        assert len(v)<2 or v[-1][0]>v[-2][0]
        y.append(v[-1][0])
    if w[0]==X or w[-1]==X:
        assert len(bounds) in (1,3)
        phi=roots(*bounds)
        if len(bounds)==1:
            phi=mul(phi,add([F(1)],roots(bounds[0],bounds[0])))
        if w[0]==X:phi=sc(phi,-1)
        g=interp(bounds,y)
    else:
        assert len(bounds)==2
        phi=sc(roots(*bounds),-1)
        c=F(min((p[3] if len(p)>3 else 0) for p in ps.values())+
           max((p[3] if len(p)>3 else 0) for p in ps.values()))/2
        g=add(interp(bounds,[q-c*x**3 for x,q in zip(bounds,y)]),[F(0),F(0),F(0),c])
    for logK in range(100):
        new=dict(ps);new[X]=add(g,sc(phi,2**logK))
        if check(new,w,t):return new,logK
    raise AssertionError(("K",w,t,X))
def same_tail(w,t):
    if len(set(w))==1:return {w[0]:[F(0)]}
    X=next(c for c in w if w.count(c)==1)
    assert X not in (w[0],w[-1])
    z,u,_,_=erase(w,t,X)
    ps=same_tail(z,u)
    result,_=insert(ps,w,t,X)
    return result

def old_bank(w,t):
    if w[0]==w[-1]:return same_tail(w,t)
    labs=sorted(set(w)); assert len(labs)==3
    # Normalize hidden coordinates before independent Bernstein feasibility and map back.
    lo,hi=t[0],t[-1];q=((hi-lo)/2)
    tt=[(x-(hi+lo)/2)/q for x in t]
    pp=find([labs.index(a) for a in w],tt)
    assert pp is not None,(w,t)
    line=[-(hi+lo)/(2*q),F(1)/q]
    ps={}
    for i,a in enumerate(labs):
        p=[F(0)];v=[F(1)]
        for c in pp[i]:
            p=add(p,sc(v,c));v=mul(v,line)
        ps[a]=p
    assert check(ps,w,t)
    return ps

rng=random.Random(729024)
stats=collections.Counter();exceptions=[]
for w in gen():
    if not first(w):continue
    X=next((a for a in sorted(set(w)) if w.count(a)==1),None)
    if X is None:X=next(a for a in (w[0],w[-1]) if w.count(a)<=2)
    for k in range(2):
        t=[F(-3)]
        for j in range(len(w)-2):
            t.append(t[-1]+(1 if k==0 else rng.choice([F(1,3), F(1),F(2),F(5)])))
        z,u,h,f=erase(w,t,X)
        stats['hidden_switches']+=h
        stats['forced_tail_repairs']+=f
        if z[0]==z[-1]:stats['common_tail_bases']+=1
        ps=old_bank(z,u)
        new,e=insert(ps,w,t,X)
        assert check(new,w,t)
        stats['banks']+=1
        stats['switches']+=len(w)-1
        stats['sturm']+=len(w)*3
        stats['tails']+=6
        stats['max_doublings']=max(stats['max_doublings'],e)
        if X in (w[0],w[-1]):stats['tail_insertions']+=1
        else:stats['bounded_insertions']+=1
print(json.dumps(dict(stats=stats),indent=2))
