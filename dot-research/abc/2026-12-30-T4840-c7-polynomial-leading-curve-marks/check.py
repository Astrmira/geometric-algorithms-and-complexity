from fractions import Fraction as F
from itertools import combinations
import random,json,collections
import sympy as sp
a,h,t=sp.symbols('a h t')
def norm_polys(B,C):
    db=sp.Poly(sp.expand(B.subs(a,a+h)-B),h,a).as_expr()/h
    dc=sp.Poly(sp.expand(C.subs(a,a+h)-C),h,a).as_expr()/h
    return sp.Poly(sp.cancel(sp.Rational(2,3)*db**2-2*dc),h,a).as_expr().expand()
def evenG(G):return sp.expand(G-G.subs(h,-h))==0
def check_norm():
    rng=random.Random(91927);stat=collections.Counter();badrows=[]
    for rep in range(80):
        B=sum(sp.Rational(rng.randrange(-7,8),3)*a**i for i in range(rng.randrange(1,6)))
        C=sum(sp.Rational(rng.randrange(-7,8),5)*a**i for i in range(rng.randrange(1,7)))
        G=norm_polys(B,C)
        expected=sp.Poly(B,a).degree()<=2 and sp.diff(sp.diff(C,a)-sp.diff(B,a)**2/3,a)==0
        assert evenG(G)==expected
        D=max(0,int(sp.Poly(G,h,a).total_degree())) if G!=0 else 0
        odd=sp.Poly(G-G.subs(h,-h),h)
        ts=list(range(-8,9));exc=[i for i in ts if evenG(G.subs(a,i))]
        if not evenG(G):
            f=[sp.Poly(v,a) for (k,),v in odd.terms() if v]
            assert len(exc)<=min(q.degree() for q in f)<=D-1
        stat['random_polynomial_fibers']+=1;stat['owners']+=len(ts);stat['exceptional_owners']+=len(exc)
        values=sp.lambdify((a,h),G,'math')
        # exact evaluation through polynomial coefficients (no float)
        coeff=[(i,j,F(v)) for (i,j),v in sp.Poly(G,a,h).terms()]
        ev=lambda x,y:sum(v*x**i*y**j for i,j,v in coeff)
        for i in ts:
            if i in exc:continue
            groups=collections.defaultdict(list)
            for j in ts:
                if j!=i:groups[ev(i,j-i)].append(j)
            ratio=collections.Counter()
            for nu,L in groups.items():
                if nu<=0:continue
                for j in L:
                    for k in L:
                        if j==k:continue
                        sig=1 if (k-i)*(j-i)>0 else -1
                        alpha=F(sig*(k-i),j-i)
                        assert alpha>0
                        ratio[alpha]+=1;stat['positive_norm_transfers']+=1
            assert all(x<=2*max(D-1,0) for x in ratio.values())
            stat['ratio_checks']+=len(ratio)
    # All globally even polynomial families and variance identity.
    for rep in range(40):
        B=sum(sp.Rational(rng.randrange(-8,9),7)*a**i for i in range(3))
        gamma=sp.Rational(rng.randrange(-8,9),5)
        C=sp.integrate(sp.diff(B,a)**2/3+gamma,a)+sp.Rational(rng.randrange(-8,9),13)
        G=norm_polys(B,C)
        assert evenG(G)
        assert sp.expand(G+2*gamma+sp.diff(B,a,2)**2*h*h/18)==0
        stat['even_fibers']+=1
        if sp.Poly(B,a).degree()==2:
            u=sp.Poly(B,a).coeff_monomial(a*a);v=sp.Poly(B,a).coeff_monomial(a);d=2*u/3;beta=v/3
            phi=lambda z:z**4/(4*d)+gamma*z*z/(2*d)
            g=sp.Poly(sp.expand(phi(t+beta+d*a)-phi(t+beta)),t)
            assert g.coeff_monomial(t**3)==a
            assert sp.expand(g.coeff_monomial(t**2)-(u*a*a+v*a))==0
            assert sp.expand(g.coeff_monomial(t)-(C-C.subs(a,0)))==0
            stat['quartic_translate_identities']+=1
    for n in (32,64,128,256):
        # B=a^2, C=2a^3/5, positive stock. Equal norm partners j+k=4i.
        vals=list(range(1,n+1));bad=set();ref=0;ratio=0
        for i in vals:
            G=lambda j:F(2,15)*(-i*i-j*j+4*i*j)
            for j in vals:
                if j==i:continue
                k=4*i-j
                if k==j or k==i or k not in vals or G(j)<=0:continue
                assert G(j)==G(k)
                bad.add(tuple(sorted((i,j))))
                if (i-j)*(i-k)<0:ref+=1
            al=[F(-(i-(4*i-j)),i-j) for j in vals if j!=i and 4*i-j in vals and (i-j)*(j-3*i)<0 and G(j)>0]
            assert len(al)==len(set(al));ratio+=len(al)
        badrows.append(dict(n=n,bad_colors=len(bad),reflection_candidates=ref,ratio_unique=ratio))
    return dict(summary=dict(stat),quadratic_bad_colors=badrows)
def compress(L):
    out=[]
    for i in L:
        if not out or out[-1]!=i:out.append(i)
    return out
def ds2(W):
    for x,y in combinations(set(W),2):
        assert len(compress([z for z in W if z in (x,y)]))<=3
def fpoly(coeff):
    return sp.Poly(sum(sp.Rational(c)*t**i for i,c in enumerate(coeff)),t,domain=sp.QQ)
def coefff(P):return tuple(F(v) for v in reversed(P.all_coeffs()))
def ev(C,x):
    z=F(0)
    for c in reversed(C):z=z*x+c
    return z
def profile(roots,sgn):
    f2=sp.prod(t-sp.Rational(x) for x in roots)*sgn
    return sp.Poly(sp.integrate(sp.integrate(f2,t),t),t,domain=sp.QQ)
def exact_translate(P,roots,shifts,D):
    n=len(shifts);Cs=[coefff(sp.Poly(P.as_expr().subs(t,t+sp.Rational(s))+sp.Rational(d),t,domain=sp.QQ)) for s,d in zip(shifts,D)]
    # All band interval endpoints and finite-band bin boundaries.
    points={r-s for r in roots for s in shifts}
    bands=list(zip([None]+roots,roots+[None]))
    for l,u in bands:
        if l is None or u is None:continue
        W=u-l;start=min(l-s for s in shifts);end=max(u-s for s in shifts)
        points.update(j*W for j in range(start//W,end//W+2))
    for K in (24,48,96,144):
        cut=[(x,x) for x in points];ok=True
        for i,j in combinations(range(n),2):
            Z=sp.Poly(sum(sp.Rational(x-y)*t**k for k,(x,y) in enumerate(zip(Cs[i],Cs[j]))),t,domain=sp.QQ)
            assert Z
            intervals=Z.intervals(eps=sp.Rational(1,2**K))
            if any(mult!=1 for ab,mult in intervals):ok=False;break
            cut += [(F(ab[0]),F(ab[1])) for ab,mult in intervals]
        if not ok:return None
        cut=sorted(set(cut))
        if all(u<l for (a0,u),(l,b0) in zip(cut,cut[1:])):break
    else:return None
    times=[cut[0][0]-1]+[(a0[1]+b0[0])/2 for a0,b0 in zip(cut,cut[1:])]+[cut[-1][1]+1]
    globalword=[];words=[[] for _ in bands];cat=collections.defaultdict(list);seen=collections.defaultdict(set)
    for x in times:
        vals=[ev(C,x) for C in Cs];assert len(set(vals))==n
        best=max(range(n),key=lambda i:vals[i]);globalword.append(best)
        bw=[]
        for r,(l,u) in enumerate(bands):
            active=[i for i,s in enumerate(shifts) if (l is None or x+s>l) and (u is None or x+s<u)]
            w=max(active,key=lambda i:vals[i]) if active else None
            words[r].append(w)
            if w is not None:bw.append(w)
            if l is None or u is None:continue
            W=u-l;j=x//W;bl=j*W;bu=bl+W
            groups=[[],[],[]]
            for i,s in enumerate(shifts):
                lo=l-s;hi=u-s
                if max(lo,bl)>=min(hi,bu):continue
                if lo<=bl and hi>=bu:z=0
                elif lo<=bl and hi<bu:z=1
                else:
                    assert lo>bl and hi>=bu
                    z=2
                seen[r,j,z].add(i)
                if i in active:groups[z].append(i)
            for z,G in enumerate(groups):
                if G:cat[r,j,z].append(max(G,key=lambda i:vals[i]))
        assert best in bw
    R=[]
    for r,(l,u) in enumerate(bands):
        W=compress(words[r]);R.append(sum(w is not None for w in W))
        if l is None or u is None:
            ds2([w for w in W if w is not None]);assert R[-1]<=2*n-1
        else:
            assert sum(len(V) for (q,j,z),V in seen.items() if q==r)<=2*n
            assert R[-1]<=24*n
    for key,W in cat.items():
        word=compress(W);ds2(word);assert len(word)<=2*len(seen[key])-1
    G=compress(globalword);B=len(bands);d=P.degree()
    assert len(G)<=(1+48*B*n)*(1+(d-1)*B*(B-1)//2)
    return dict(n=n,degree=d,band_runs=R,global_runs=len(G),labels=G,sample_cells=len(times),active_bin_categories=len(cat),band_cat_runs=sum(len(compress(w)) for w in cat.values()),root_power=K)
def check_translates():
    rng=random.Random(72341);out=[]
    for roots,sgn in [([F(-1),F(1)],1),([F(-1),F(1)],-1),([F(-2),F(0),F(3,2)],1),([F(-3),F(-1,2),F(1),F(3)],-1)]:
        P=profile(roots,sgn)
        for n in (6,10,14):
            for trial in range(12):
                S=sorted(F(i,5) for i in rng.sample(range(-25,26),n))
                D=[F(rng.randrange(-2000,2001),101) for _ in S]
                r=exact_translate(P,roots,S,D)
                if r is not None:break
            else:raise ValueError('no separation')
            out.append(dict(profile_coeff=list(map(str,coefff(P))),band_roots=list(map(str,roots)),shifts=list(map(str,S)),offsets=list(map(str,D)),**r))
    return out
if __name__=='__main__':
    print(json.dumps(dict(norm=check_norm()),separators=(',',':')),flush=True)
    print(json.dumps(dict(translates=check_translates()),separators=(',',':')),flush=True)
