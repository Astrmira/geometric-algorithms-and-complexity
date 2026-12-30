from fractions import Fraction as F
import sympy as sp
import random,json,collections
a,h=sp.symbols('a h')
def degree(P):return int(sp.Poly(P,a).degree()) if P!=0 else 0
def ratG(B,C):
    return sp.cancel(sp.Rational(2,3)*((B.subs(a,a+h)-B)/h)**2-2*(C.subs(a,a+h)-C)/h)
def at(B,i):
    v=B.subs(a,i)
    if v.is_finite and v.is_Rational:return F(v)
    return None
def check_one(B,C):
    G=ratG(B,C);U,V=sp.fraction(G)
    d=max(degree(P) for f in (B,C) for P in sp.fraction(sp.cancel(f)))
    assert max(sp.Poly(U,a,h).total_degree(),sp.Poly(V,a,h).total_degree())<=6*d
    assert max(sp.Poly(U,h).degree(),sp.Poly(V,h).degree())<=3*d
    W=sp.expand(U*V.subs(h,-h)-V*U.subs(h,-h));assert sp.expand(W+W.subs(h,-h))==0
    odd=sp.Poly(W,h)
    tbl={i:(at(B,i),at(C,i)) for i in range(-10,11)}
    tbl={i:v for i,v in tbl.items() if all(x is not None for x in v)}
    exc=[i for i in tbl if W.subs(a,i)==0 or sp.expand(W.subs(a,i))==0]
    if W!=0:
        f=[sp.Poly(v,a) for (j,),v in odd.terms() if v]
        assert len(exc)<=min(q.degree() for q in f)<=12*d-1
    ratios=0;trans=0
    for i,(x,y) in tbl.items():
        if i in exc:continue
        groups=collections.defaultdict(list)
        for j,(u,v) in tbl.items():
            if i==j:continue
            nu=F(2,3)*((u-x)/(j-i))**2-2*(v-y)/(j-i)
            groups[nu].append(j)
        R=collections.Counter()
        for nu,L in groups.items():
            if nu<=0:continue
            for j in L:
                for k in L:
                    if j==k:continue
                    sig=1 if (j-i)*(k-i)>0 else -1
                    alpha=F(sig*(k-i),j-i);assert alpha>0
                    R[alpha]+=1;trans+=1
        assert all(r<=2*(6*d-1) for r in R.values())
        ratios+=len(R)
    return dict(d=d,owners=len(tbl),exceptional=len(exc),global_even=W==0,ratio_checks=ratios,transfers=trans)
def main():
    rng=random.Random(81693);total=collections.Counter();out=[]
    special=[(a/(1+a*a),2*a/(1+a*a)),(1/a,-F(1,9)/a**3+2*a),(a/(a*a+2),-a/(a*a+1))]
    for rep in range(24):
        P=sum(rng.randrange(-5,6)*a**i for i in range(rng.randrange(2,4)))
        Q=sum(rng.randrange(-5,6)*a**i for i in range(rng.randrange(2,4)))
        U=sum(rng.randrange(-5,6)*a**i for i in range(rng.randrange(2,4)))
        V=sum(rng.randrange(-5,6)*a**i for i in range(rng.randrange(2,4)))
        if Q==0:Q=1+a*a
        if V==0:V=1+a*a
        special.append((sp.cancel(P/Q),sp.cancel(U/V)))
    for i,(B,C) in enumerate(special):
        B=sp.sympify(B);C=sp.sympify(C);R=check_one(B,C)
        total.update({x:y for x,y in R.items() if x in ('owners','exceptional','ratio_checks','transfers')})
        total['fibers']+=1
        if i<3:out.append(dict(B=str(B),C=str(C),**R))
    # The first odd coefficient vanishes but the third does not.
    B=1/a;C=-sp.Rational(1,9)/a**3+2*a
    G=ratG(B,C);ser=sp.series(G,h,0,4).removeO().expand()
    assert sp.expand(ser.coeff(h,1))==0
    assert sp.cancel(ser.coeff(h,3)+sp.diff(B,a,2)*sp.diff(B,a,3)/18)==0
    assert ser.coeff(h,3)!=0
    print(json.dumps(dict(summary=dict(total),special=out,vanishing_first_odd_nonzero_third=str(ser.coeff(h,3))),separators=(',',':')),flush=True)
if __name__=='__main__':main()
