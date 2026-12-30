from fractions import Fraction as F
from itertools import combinations
import sympy as S
import random,json
t=S.symbols('t')
def val(p,x):return ((p[0]*x+p[1])*x+p[2])*x+p[3]
def diff(a,b):return tuple(x-y for x,y in zip(a,b))
def roots(P):
    # Squarefree irreducible factors, with original pair incidence.
    factors={}
    for i,j in combinations(range(len(P)),2):
        q=diff(P[i],P[j]);assert any(q)
        h=S.Poly(sum(S.Rational(x.numerator,x.denominator)*t**(3-k) for k,x in enumerate(q)),t)
        for f,e in h.factor_list()[1]:
            if f.degree()==0:continue
            f=f.monic()
            factors.setdefault(tuple(f.all_coeffs()),set()).add((i,j))
    eps=S.Rational(1,2**16)
    while True:
        I=[]
        for f,labels in factors.items():
            h=S.Poly.from_list(f,t)
            for (a,b),_ in h.intervals(eps=eps):
                I.append((F(a),F(b),labels))
        I.sort(key=lambda r:(r[0],r[1]))
        if all(I[k][1]<I[k+1][0] for k in range(len(I)-1)):break
        eps/=2**16
    return I
def compressed(P,I):
    X=[I[0][0]-1]+[(I[k][1]+I[k+1][0])/2 for k in range(len(I)-1)]+[I[-1][1]+1] if I else [F(0)]
    W=[]
    for x in X:
        V=[val(p,x) for p in P];i=V.index(max(V));assert V.count(V[i])==1
        W.append(i)
    C=[w for j,w in enumerate(W) if j==0 or w!=W[j-1]]
    isolated=sum(W[k]==W[k+1] and any(W[k] in e for e in pairs) for k,(_,_,pairs) in enumerate(I))
    return C,isolated,len(X)*len(P)
def convex(P):
    A={}
    for a,b,c,d in P:
        if a in A:assert A[a]==b
        A[a]=b
    T=sorted(A.items())
    slopes=[(T[i+1][1]-T[i][1])/(T[i+1][0]-T[i][0]) for i in range(len(T)-1)]
    assert all(a<=b for a,b in zip(slopes,slopes[1:]))
def audit(P):
    convex(P);I=roots(P);W,isolated,comp=compressed(P,I);m=len(P)
    first={v:W.index(v) for v in set(W)};last={v:len(W)-1-W[::-1].index(v) for v in set(W)}
    usedfirst=set();usedlast=set();mixed=0;gaps=0;orderchecks=0
    for b in set(W):
        Q=[i for i,x in enumerate(W) if x==b]
        for l,r in zip(Q,Q[1:]):
            assert r>l+1;gaps+=1
            S=set(W[l+1:r]);A=[];C=[]
            side={P[x][0]>P[b][0] for x in S};assert len(side)==1 and all(P[x][0]!=P[b][0] for x in S)
            for x in S:
                before=first[x]<l;after=last[x]>r
                assert not(before and after)
                if before:
                    assert P[x][0]<P[b][0];A.append(x)
                if after:
                    assert P[x][0]>P[b][0];C.append(x)
            if A and C:mixed+=1
            for a in A:
                for c in C:
                    ai=next(k for k in range(l+1,r) if W[k]==a)
                    ci=max(k for k in range(l+1,r) if W[k]==c)
                    assert ci<ai;orderchecks+=1
            if first[W[l+1]]==l+1:
                assert l+1 not in usedfirst;usedfirst.add(l+1)
            else:
                assert last[W[r-1]]==r-1 and r-1 not in usedlast;usedlast.add(r-1)
    assert gaps==len(W)-len(first)==len(usedfirst)+len(usedlast)
    assert len(W)+isolated<=3*m-2
    return dict(roots=len(I),compressed=len(W),raw=len(W)+isolated,isolated=isolated,gaps=gaps,mixedgaps=mixed,mixed_orderchecks=orderchecks,first_charges=len(usedfirst),last_charges=len(usedlast),comparisons=comp)
def sharp(m):
    P=[(F(0),)*4];R=[4*i for i in range(1,m)];prev=F(0)
    for r in R:
        s=2*r+1;M=max(val(p,-F(s)) for p in P)
        d=max(prev+1,F(1+max(0,M//((s+r)**2))));prev=d
        P.append((-d,F(0),3*d*r*r,-2*d*r**3+F(1,4)))
    X=[-F(2*r+1) for r in reversed(R)]+[F(0)]+[x for r in R for x in (F(r),F(r+1))]
    target=list(reversed(range(1,m)))+[0]+[v for i in range(1,m) for v in (i,0)]
    eps=F(1)
    while True:
        G=[(a,eps*a*a,c,d) for a,b,c,d in P]
        if all(all(val(G[i],x)>val(p,x) for j,p in enumerate(G) if j!=i) for x,i in zip(X,target)):break
        eps/=2
    return G,eps
def random_bank(n,seed):
    R=random.Random(seed);A=sorted(R.sample(range(-4*n,4*n),n))
    v=F(R.randint(-50,50));s=F(R.randint(-10,10));B=[v]
    for i in range(1,n):
        s+=R.randint(0,7);v+=s*(A[i]-A[i-1]);B.append(v)
    return [(F(a),b,F(R.randint(-300,300)),F(R.randint(-300,300))) for a,b in zip(A,B)]
if __name__=='__main__':
    for m in (3,5,8,12,20):
        P,eps=sharp(m);z=audit(P);assert z['raw']==3*m-2
        print(json.dumps(dict(kind='sharp_strictly_convex',m=m,epsilon_denominator_bits=eps.denominator.bit_length(),**z)),flush=True)
    for m in (5,8,12):
        for j in range(4):
            print(json.dumps(dict(kind='random_convex',m=m,seed=100*m+j,**audit(random_bank(m,100*m+j)))),flush=True)
    # A convex bank on a^2, with a genuine isolated tangency at t=1.
    P=[(F(1),F(1),-F(5),F(3)),(F(0),)*4,(F(-1),F(1),F(0),-F(20))]
    z=audit(P);assert z['isolated']>=1
    h=F(1,2**32);Q=[(a,b,c-3*h*a,d-h*b) for a,b,c,d in P]
    zz=audit(Q);assert zz['raw']>=z['raw'] and zz['isolated']==0
    print(json.dumps(dict(kind='noncommon_center_tangency',m=3,old=z,perturbed=zz)),flush=True)
