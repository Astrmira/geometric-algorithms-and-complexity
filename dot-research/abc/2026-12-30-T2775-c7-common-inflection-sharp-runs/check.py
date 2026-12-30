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
def audit(P):
    I=roots(P)
    if not I:return dict(pair_distinct_roots=0,strict_intervals=1,compressed_runs=1,isolated_top_ties=0,comparisons=len(P))
    X=[I[0][0]-1]+[(I[k][1]+I[k+1][0])/2 for k in range(len(I)-1)]+[I[-1][1]+1]
    winners=[]
    for x in X:
        V=[val(p,x) for p in P];m=max(V);i=V.index(m);assert V.count(m)==1;winners.append(i)
    switches=sum(a!=b for a,b in zip(winners,winners[1:]))
    isolated=0
    for k,(a,b,pairs) in enumerate(I):
        if winners[k]==winners[k+1] and any(winners[k] in e for e in pairs):isolated+=1
    raw=1+switches+isolated
    assert raw<=3*len(P)-2
    return dict(pair_distinct_roots=len(I),strict_intervals=raw,compressed_runs=switches+1,isolated_top_ties=isolated,comparisons=len(X)*len(P))
def sharp(m,eps=F(1,4)):
    P=[(F(0),)*4];R=[4*i for i in range(1,m)];maxdelta=0
    for r in R:
        s=2*r+1;M=max(val(p,-F(s)) for p in P)
        d=F(1+max(0,M//((s+r)**2)));maxdelta=max(maxdelta,d)
        P.append((-d,F(0),3*d*r*r,-2*d*r**3+eps))
    X=[-F(2*r+1) for r in reversed(R)]+[F(0)]+[x for r in R for x in (F(r),F(r+1))]
    target=list(reversed(range(1,m)))+[0]+[i for i in range(1,m) for i in (i,0)]
    if eps:
        assert len(X)==len(target)==3*m-2
        for x,i in zip(X,target):
            v=val(P[i],x);assert all(v>val(p,x) for j,p in enumerate(P) if j!=i)
    return P,maxdelta
if __name__=='__main__':
    for m in (2,3,5,8,12,20):
        P,d=sharp(m)
        z=audit(P);assert z['compressed_runs']==3*m-2 and z['strict_intervals']==3*m-2
        # Add common cubic and quadratic. Variable positive shifts with
        # exactly identical quadratic and linear finite difference coefficients.
        Q=[(a-1,b-F(1,2),c,e) for a,b,c,e in P]
        offsets=[]
        for a,b,c,e in Q:
            h=-F(1,3*a);assert h>0
            assert 3*a*h==-1 and 2*b*h-3*a*h*h==0
            k=c*h-b*h*h+a*h**3
            for t0 in (F(-7,3),F(0),F(8,5),F(19,2)):
                p=(a,b,c,e)
                assert val(p,t0)-val(p,t0-h)==-t0*t0+k
            offsets.append(h)
        print(json.dumps(dict(kind='sharp',m=m,max_delta_bits=d.numerator.bit_length(),shift_identity_checks=4*m,**z)),flush=True)
    for m in (4,8,12):
        P,_=sharp(m,F(0));z=audit(P);assert z['isolated_top_ties']==m-1
        # Uniform -eta a_i t breaks all positive tangencies.
        eta=F(1,2**32)
        Q=[(a,b,c-eta*a,e) for a,b,c,e in P]
        zz=audit(Q);assert zz['strict_intervals']>=z['strict_intervals']
        print(json.dumps(dict(kind='tangency',m=m,old=z,perturbed=zz)),flush=True)
    for m in (5,7,9):
        for j in range(3):
            R=random.Random(200*m+j)
            P=[]
            while len(P)<m:
                p=(F(R.randint(-20,20)),F(0),F(R.randint(-30,30)),F(R.randint(-30,30)))
                if p not in P:P.append(p)
            print(json.dumps(dict(kind='random',m=m,seed=200*m+j,**audit(P))),flush=True)
