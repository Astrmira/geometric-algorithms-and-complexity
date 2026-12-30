from fractions import Fraction as F
from itertools import combinations
import sympy as S
import json
t=S.symbols('t')
def val(p,x,d):return p[0]*x**d+p[1]*x**(d-1)+p[2]*x+p[3]
def polyroots(P,d):
    factors={}
    for i,j in combinations(range(len(P)),2):
        a,b,c,e=[x-y for x,y in zip(P[i],P[j])]
        q=[a,b,c,e];assert any(q)
        h=S.Poly(sum(S.Rational(x.numerator,x.denominator)*t**k for x,k in zip(q,(d,d-1,1,0))),t)
        for f,m in h.factor_list()[1]:
            if f.degree()==0:continue
            f=f.monic();factors.setdefault(tuple(f.all_coeffs()),set()).add((i,j))
    eps=S.Rational(1,2**16)
    while True:
        I=[]
        for f,labels in factors.items():
            h=S.Poly.from_list(f,t)
            for (a,b),_ in h.intervals(eps=eps):I.append((F(a),F(b),labels))
        I.sort(key=lambda r:(r[0],r[1]))
        if all(I[k][1]<I[k+1][0] for k in range(len(I)-1)):return I
        eps/=2**16
def audit(P,d):
    T=sorted((p[0],p[1]) for p in P);sec=[(y-b)/(x-a) for (a,b),(x,y) in zip(T,T[1:])];assert all(s1<=s2 for s1,s2 in zip(sec,sec[1:]))
    I=polyroots(P,d);X=[I[0][0]-1]+[(I[k][1]+I[k+1][0])/2 for k in range(len(I)-1)]+[I[-1][1]+1]
    W=[]
    for x in X:
        V=[val(p,x,d) for p in P];i=V.index(max(V));assert V.count(V[i])==1;W.append(i)
    W0=[w for i,w in enumerate(W) if not i or w!=W[i-1]]
    first={v:W0.index(v) for v in set(W0)};last={v:len(W0)-1-W0[::-1].index(v) for v in set(W0)}
    g=0
    for b in set(W0):
        Q=[i for i,x in enumerate(W0) if x==b]
        for l,r in zip(Q,Q[1:]):
            Z={P[x][0]>P[b][0] for x in W0[l+1:r]};assert len(Z)==1;g+=1
            if True in Z:assert first[W0[l+1]]==l+1
            else:assert last[W0[r-1]]==r-1
    raw=len(W0)+sum(W[i]==W[i+1] and any(W[i] in e for e in ps) for i,(_,_,ps) in enumerate(I))
    assert raw<=3*len(P)-2
    return dict(pair_root_inventory=len(I),word=len(W0),literal_runs=raw,gaps=g,comparisons=len(P)*len(X))
def construct(d,m):
    P=[(F(0),)*4];R=[F(4**i) for i in range(1,m)];prev=F(0)
    for r in R:
        s=3*r;h=s**d-d*r**(d-1)*s-(d-1)*r**d
        assert h>0
        a=max(prev+1,F(1+max(0,max(val(p,-s,d) for p in P)//h)));prev=a
        P.append((-a,F(0),a*d*r**(d-1),-a*(d-1)*r**d+F(1,4)))
    X=[-3*r for r in reversed(R)]+[F(0)]+[x for r in R for x in (r,r+1)]
    W=list(reversed(range(1,m)))+[0]+[v for i in range(1,m) for v in (i,0)]
    assert all(all(val(P[i],t,d)>val(q,t,d) for j,q in enumerate(P) if i!=j) for i,t in zip(W,X))
    eps=F(1)
    while True:
        Q=[(a,eps*a*a,c,b) for a,_,c,b in P]
        if all(all(val(Q[i],t,d)>val(q,t,d) for j,q in enumerate(Q) if i!=j) for i,t in zip(W,X)):break
        eps/=2
    return Q,eps
def divided_diff(f,r):
    a,b,c=r;return ((f(c)-f(b))/(c-b)-(f(b)-f(a))/(b-a))/(c-a)
def root_monotone(d):
    # Exact independent checks of ratio monotonicity across arbitrary rational triples,
    # including asymmetric large roots and a crossing of the inflection.
    R=[F(i,3) for i in range(-9,13)]
    phi=lambda x:x**d;psi=lambda x:x**(d-1)
    count=0
    for p in combinations(R,3):
        old=divided_diff(phi,p)/divided_diff(psi,p)
        for i in range(3):
            for x in R:
                if x<=p[i] or (i<2 and x>=p[i+1]):continue
                q=p[:i]+(x,)+p[i+1:];new=divided_diff(phi,q)/divided_diff(psi,q)
                assert new>old;count+=1
    return count
if __name__=='__main__':
    for d in (3,5,7,11):
        R=root_monotone(d)
        for m in (3,5,8):
            P,e=construct(d,m);z=audit(P,d);assert z['literal_runs']==3*m-2
            print(json.dumps(dict(degree=d,m=m,strictly_convex_eps_bits=e.denominator.bit_length(),monotone_ratio_checks=R if m==3 else 0,**z)),flush=True)
