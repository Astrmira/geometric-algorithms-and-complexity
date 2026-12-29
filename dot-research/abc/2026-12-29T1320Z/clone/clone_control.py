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



def check_bank(ps,w,t):
    for i,(a,b) in enumerate(zip(w,w[1:])):
        x=t[i]
        if ev(ps[a],x)!=ev(ps[b],x) or ev(der(subpoly(ps[b],ps[a])),x)<=0:return False
        if any(ev(ps[a],x)<=ev(ps[c],x) for c in ps if c not in (a,b)):return False
    z=[None]+t+[None]
    for i,a in enumerate(w):
        l,r=z[i],z[i+1]
        x=r-1 if l is None else l+1 if r is None else (l+r)/2
        for b in ps:
            if a==b:continue
            dd=subpoly(ps[a],ps[b]);S=sturm(dd)
            if ev(dd,x)<=0 or var(S,l,1 if l is not None else -1)!=var(S,r,-1 if r is not None else 1):return False
    return True
def correction(E,rhs):
    A=[list(a)+[b] for a,b in zip(E,rhs)];j=0;p=[]
    for i in range(12):
      k=next((k for k in range(j,len(A)) if A[k][i]),None)
      if k is None:continue
      A[j],A[k]=A[k],A[j];r=A[j][i];A[j]=[v/r for v in A[j]]
      for k in range(len(A)):
        if k!=j and A[k][i]:A[k]=radd(A[k],A[j],-A[k][i])
      p.append(i);j+=1
      if j==len(A):break
    assert j==len(E)
    v=[F(0)]*12
    for i,k in enumerate(p):v[k]=A[i][-1]
    return v
def clone(w,t,X,Y):
    orig=[Y if a==X else a for a in w]
    surv=[i for i,(a,b) in enumerate(zip(orig,orig[1:])) if a!=b]
    v=orig[0]+''.join(orig[i+1] for i in surv);u=[t[i] for i in surv]
    labs=sorted(set(v));assert len(labs)==4
    # independent exact Bernstein/Sturm old-bank solver in normalized old coordinates
    lo,hi=u[0],u[-1];q=(hi-lo)/2;uu=[(x-(hi+lo)/2)/q for x in u]
    pp=find([labs.index(a) for a in v],uu)
    assert pp is not None,(w,v,u)
    line=[-(hi+lo)/(2*q),F(1)/q];p={}
    for i,a in enumerate(labs):
        z=[F(0)];basis=[F(1)]
        for c in pp[i]:z=add(z,sc(basis,c));basis=mul(basis,line)
        p[a]=z
    assert check_bank(p,v,u)
    for a in (v[0],v[-1]):
      for b in labs:
        if a==b:continue
        dd=subpoly(p[a],p[b]);assert len(dd)==4 and dd[3]*(-1 if a==v[0] else 1)>0
    # phi has roots at each X/Y projected transition, direct or hidden.
    ix=[i for i,a in enumerate(w) if a in (X,Y)]
    rt=[(t[i]+t[j-1])/2 for i,j in zip(ix,ix[1:]) if w[i]!=w[j]]
    phi=roots(*rt)
    i=ix[0]
    x=t[0]-1 if i==0 else t[-1]+1 if i==len(w)-1 else (t[i-1]+t[i])/2
    if (ev(phi,x)>0)!=(w[i]==X):phi=sc(phi,-1)
    E=[row(labs.index(orig[i]),labs.index(orig[i+1]),t[i]) for i in surv]
    rhs=[((w[i+1]==X)-(w[i]==X))*ev(phi,t[i]) for i in surv]
    cor=correction(E,rhs)
    d={labs[0]:[F(0)]}
    for i,a in enumerate(labs[1:]):d[a]=trim(cor[4*i:4*i+4])
    for k in range(1,200):
        eps=F(1,2**k)
        z={a:add(p[a],sc(d[a],eps)) for a in p}
        z[X]=add(z[Y],sc(phi,eps))
        if check_bank(z,w,t):return k
    raise AssertionError(("clone",w,X,Y))
rng=random.Random(619002)
C={"ABACABDECEDE":{"X":"D","Y":"E"},"ABACACBDEDEC":{"X":"D","Y":"E"},"ABACACDBEDEC":{"X":"B","Y":"D"},"ABACACDEBDEC":{"X":"B","Y":"D"},"ABACACDEDBEC":{"X":"B","Y":"D"},"ABACACDEDEBC":{"X":"D","Y":"E"},"ABACADBDECED":{"X":"B","Y":"A"},"ABACADBECEDE":{"X":"B","Y":"A"},"ABACADBEDECE":{"X":"B","Y":"D"},"ABACADCDEBED":{"X":"C","Y":"A"},"ABACADCEBEDE":{"X":"C","Y":"D"},"ABACADCEDEBE":{"X":"C","Y":"D"},"ABACADEBCEDE":{"X":"B","Y":"A"},"ABACADEBDECE":{"X":"B","Y":"A"},"ABACADEBECDE":{"X":"B","Y":"A"},"ABACADEBEDCD":{"X":"C","Y":"D"},"ABACADEBEDCE":{"X":"B","Y":"A"},"ABACADECBEDE":{"X":"C","Y":"A"},"ABACADECDEBE":{"X":"C","Y":"A"},"ABACADECEBDE":{"X":"C","Y":"A"},"ABACADECEDBD":{"X":"C","Y":"E"},"ABACADECEDBE":{"X":"C","Y":"A"},"ABACADEDBECE":{"X":"D","Y":"A"},"ABACADEDCEBE":{"X":"D","Y":"A"},"ABACADEDEBCE":{"X":"D","Y":"A"},"ABACADEDECBE":{"X":"D","Y":"A"},"ABACDABECEDE":{"X":"D","Y":"E"},"ABACDABEDECE":{"X":"D","Y":"E"},"ABACDACEBEDE":{"X":"D","Y":"E"},"ABACDACEDEBE":{"X":"D","Y":"E"},"ABACDADBECED":{"X":"C","Y":"E"},"ABACDADCEBED":{"X":"B","Y":"E"},"ABACDADEBCED":{"X":"E","Y":"D"},"ABACDADEBECD":{"X":"B","Y":"E"},"ABACDADEBECE":{"X":"D","Y":"E"},"ABACDADECBED":{"X":"E","Y":"D"},"ABACDADECEBD":{"X":"C","Y":"E"},"ABACDADECEBE":{"X":"D","Y":"E"},"ABACDAEBCEDE":{"X":"D","Y":"E"},"ABACDAEBDECE":{"X":"B","Y":"A"},"ABACDAEBECDE":{"X":"D","Y":"E"},"ABACDAEBEDCE":{"X":"D","Y":"E"},"ABACDAECBEDE":{"X":"D","Y":"E"},"ABACDAECDEBE":{"X":"C","Y":"A"},"ABACDAECEBDE":{"X":"C","Y":"A"},"ABACDAECEDBE":{"X":"C","Y":"A"},"ABACDAEDBECE":{"X":"D","Y":"A"},"ABACDAEDCEBE":{"X":"D","Y":"A"},"ABACDAEDEBCE":{"X":"D","Y":"E"},"ABACDAEDECBE":{"X":"D","Y":"E"},"ABACDCAEBEDE":{"X":"C","Y":"A"},"ABACDCAEDEBE":{"X":"C","Y":"A"},"ABACDCEAEBDE":{"X":"C","Y":"D"},"ABACDCEAEDBE":{"X":"C","Y":"D"},"ABACDEACEBDE":{"X":"C","Y":"A"},"ABACDEACEDBE":{"X":"C","Y":"A"},"ABACDEADBECE":{"X":"D","Y":"A"},"ABACDEADEBCE":{"X":"D","Y":"E"},"ABACDEADECBE":{"X":"D","Y":"E"},"ABACDEAEBDCE":{"X":"C","Y":"D"},"ABACDEAECBDE":{"X":"D","Y":"E"},"ABACDEAECDBE":{"X":"C","Y":"D"},"ABACDEAEDBCD":{"X":"E","Y":"A"},"ABACDEAEDBCE":{"X":"D","Y":"E"},"ABACDEAEDCBD":{"X":"E","Y":"A"},"ABACDEAEDCBE":{"X":"C","Y":"D"},"ABACDECAEBDE":{"X":"C","Y":"A"},"ABACDECAEDBE":{"X":"C","Y":"A"},"ABACDECEADBE":{"X":"D","Y":"E"},"ABACDEDAEBCE":{"X":"D","Y":"E"},"ABACDEDAECBE":{"X":"D","Y":"E"},"ABCADABDECED":{"X":"C","Y":"E"},"ABCADABECEDE":{"X":"D","Y":"E"},"ABCADABEDECE":{"X":"D","Y":"E"},"ABCADACDEBED":{"X":"B","Y":"E"},"ABCADACEBEDE":{"X":"D","Y":"E"},"ABCADACEDEBE":{"X":"D","Y":"E"},"ABCADADBECED":{"X":"C","Y":"E"},"ABCADADCEBED":{"X":"C","Y":"E"},"ABCADADEBCED":{"X":"E","Y":"D"},"ABCADADEBECD":{"X":"B","Y":"E"},"ABCADADEBECE":{"X":"D","Y":"E"},"ABCADADECBED":{"X":"C","Y":"E"},"ABCADADECEBD":{"X":"C","Y":"E"},"ABCADADECEBE":{"X":"D","Y":"E"},"ABCADAEBCEDE":{"X":"B","Y":"A"},"ABCADAEBDECE":{"X":"B","Y":"A"},"ABCADAEBECDE":{"X":"B","Y":"A"},"ABCADAEBEDCD":{"X":"B","Y":"E"},"ABCADAEBEDCE":{"X":"B","Y":"A"},"ABCADAECBEDE":{"X":"C","Y":"A"},"ABCADAECDEBE":{"X":"C","Y":"A"},"ABCADAECEBDE":{"X":"C","Y":"A"},"ABCADAECEDBD":{"X":"C","Y":"E"},"ABCADAECEDBE":{"X":"C","Y":"A"},"ABCADAEDBECE":{"X":"D","Y":"A"},"ABCADAEDCEBE":{"X":"D","Y":"A"},"ABCADAEDEBCE":{"X":"D","Y":"A"},"ABCADAEDECBE":{"X":"D","Y":"A"},"ABCADEABDECE":{"X":"D","Y":"E"},"ABCADEABECDE":{"X":"B","Y":"A"},"ABCADEABEDCD":{"X":"E","Y":"D"},"ABCADEABEDCE":{"X":"B","Y":"A"},"ABCADEACDEBE":{"X":"D","Y":"E"},"ABCADEACEBDE":{"X":"C","Y":"A"},"ABCADEACEDBD":{"X":"E","Y":"D"},"ABCADEACEDBE":{"X":"C","Y":"A"},"ABCADEADBECE":{"X":"D","Y":"A"},"ABCADEADCEBE":{"X":"D","Y":"A"},"ABCADEAEBCDE":{"X":"B","Y":"C"},"ABCADEAEBDCD":{"X":"E","Y":"A"},"ABCADEAEBDCE":{"X":"D","Y":"E"},"ABCADEAECBDE":{"X":"B","Y":"C"},"ABCADEAECDBD":{"X":"E","Y":"A"},"ABCADEAECDBE":{"X":"D","Y":"E"},"ABCADEAEDBCD":{"X":"E","Y":"A"},"ABCADEAEDBCE":{"X":"B","Y":"C"},"ABCADEAEDCBD":{"X":"E","Y":"A"},"ABCADEAEDCBE":{"X":"B","Y":"C"},"ABCADEDABECE":{"X":"D","Y":"A"},"ABCADEDACEBE":{"X":"D","Y":"A"},"ABCADEDAEBCE":{"X":"D","Y":"A"},"ABCADEDAECBE":{"X":"D","Y":"A"},"ABCBADADECED":{"X":"B","Y":"A"},"ABCBADAECEDE":{"X":"B","Y":"A"},"ABCBADAEDECE":{"X":"B","Y":"A"},"ABCBADEAECDE":{"X":"B","Y":"A"},"ABCBADEAEDCE":{"X":"B","Y":"A"},"ABCBCDAEAEDE":{"X":"B","Y":"C"},"ABCBDAEACEDE":{"X":"B","Y":"C"},"ABCBDAEADECE":{"X":"B","Y":"C"},"ABCBDAEAECDE":{"X":"B","Y":"A"},"ABCBDAEAEDCE":{"X":"B","Y":"A"},"ABCBDCAEAEDE":{"X":"B","Y":"C"},"ABCDAEABDECE":{"X":"B","Y":"A"},"ABCDAEABECDE":{"X":"C","Y":"D"},"ABCDAEABEDCE":{"X":"C","Y":"D"},"ABCDAEACBEDE":{"X":"B","Y":"C"},"ABCDAEACDEBE":{"X":"C","Y":"D"},"ABCDAEACEBDE":{"X":"C","Y":"A"},"ABCDAEACEDBD":{"X":"C","Y":"A"},"ABCDAEACEDBE":{"X":"C","Y":"A"},"ABCDAEADBECE":{"X":"D","Y":"A"},"ABCDAEADCEBE":{"X":"C","Y":"D"},"ABCDAEADEBCE":{"X":"B","Y":"C"},"ABCDAEADECBE":{"X":"B","Y":"C"},"ABCDAEAEBDCE":{"X":"C","Y":"D"},"ABCDAEAECBDE":{"X":"B","Y":"C"},"ABCDAEAECDBE":{"X":"C","Y":"D"},"ABCDAEAEDBCE":{"X":"C","Y":"D"},"ABCDAEAEDCBE":{"X":"B","Y":"C"},"ABCDBAEACEDE":{"X":"B","Y":"A"},"ABCDBAEADECE":{"X":"B","Y":"A"},"ABCDBAEAECDE":{"X":"B","Y":"A"},"ABCDBAEAEDCE":{"X":"B","Y":"A"},"ABCDBCAEAEDE":{"X":"B","Y":"C"},"ABCDBDAEAECE":{"X":"B","Y":"D"},"ABCDCAEABEDE":{"X":"C","Y":"D"},"ABCDCAEADEBE":{"X":"C","Y":"D"},"ABCDCAEAEBDE":{"X":"C","Y":"A"},"ABCDCAEAEDBE":{"X":"C","Y":"A"},"ABCDCDAEAEBE":{"X":"C","Y":"D"}}
stat=collections.Counter()
for w,v in C.items():
    for k in range(2):
        t=[F(0)]
        for i in range(10):t.append(t[-1]+(1 if k==0 else rng.choice([F(1,3),F(1),F(2),F(5),F(9)])))
        n=clone(w,t,v['X'],v['Y'])
        stat['banks']+=1;stat['switches']+=11;stat['sturm']+=48;stat['tails']+=8
        stat['max_halvings']=max(stat['max_halvings'],n)
print(json.dumps(stat,indent=2))
