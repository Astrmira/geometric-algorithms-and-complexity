from fractions import Fraction as F
from itertools import combinations, product
from math import isqrt,ceil
import random,json
rng=random.Random(53509)
stats={"color_banks":0,"axis_shapes":0,"same_color_comparisons":0,"cross_block_comparisons":0,"local_block_comparisons":0,"max_colors":0,"irrational_round_tables":0,"irrational_axes":0,"irrational_rows":0,"irrational_incidence_signs":0}
def sqrt_bracket(q,den):
    q=F(q);n=isqrt((q*den*den).numerator//(q*den*den).denominator)
    l=F(n,den);u=F(n+1,den)
    assert l*l<=q<u*u
    return l,u
def allowed(a,b,Q,w):
    x=F(a,b)
    return (x+w)**2>=Q and (x-w<=0 or (x-w)**2<=Q)
for Q in (F(2),F(3),F(5,7),F(1,13),F(7,2)):
    rl,ru=sqrt_bracket(Q,10**12)
    # One fixed low-denominator approximant; deliberately not fitted to w.
    approx=next(F(p,q) for q in range(1,21) for p in range(1,100)
                if F(3,4)**2*Q<F(p*p,q*q)<F(5,4)**2*Q)
    pp,qq=approx.numerator,approx.denominator
    for M in (37,83,143):
        for w in (F(1,M*M),F(1,3*M),F(1,M),F(3,M),rl/8):
            if 4*w>rl:continue
            eta=M*w;L=int(8*eta/rl)+1
            assert F(L)>8*eta/rl
            bank=[(a,b) for a,b in product(range(1,M+1),repeat=2) if allowed(a,b,Q,w)]
            local={}
            for a,b in bank:
                j=(b-1)//L
                local.setdefault(j,set()).add(qq*a-pp*b)
            ords={j:{v:i for i,v in enumerate(sorted(vals))} for j,vals in local.items()}
            colors={}
            for a,b in bank:
                j=(b-1)//L;c=(j%2,ords[j][qq*a-pp*b])
                colors.setdefault(c,[]).append((a,b,j))
            stats["color_banks"]+=1;stats["axis_shapes"]+=len(bank)
            stats["max_colors"]=max(stats["max_colors"],len(colors))
            for col,vals in colors.items():
                for (a,b,j),(A,B,k) in combinations(vals,2):
                    aa=F(a*a,b**4);bb=F(b*b,a**4)
                    AA=F(A*A,B**4);BB=F(B*B,A**4)
                    assert (aa-AA)*(bb-BB)>=0
                    stats["same_color_comparisons"]+=1
                    if j==k:
                        assert qq*a-pp*b==qq*A-pp*B
                        stats["local_block_comparisons"]+=1
                    else:
                        assert abs(b-B)>=L
                        stats["cross_block_comparisons"]+=1
def evalp(p,x):return sum(c*x**i for i,c in enumerate(p))
def patch(rows,polys,t,u):
    points=[]
    for x,y in rows:
        v=t*x;den=1+v*v
        x0=(1+2*v-v*v)/den;y0=(1-2*v-v*v)/den
        points.append((x0,y0+u*t**3*y))
    conics=[]
    for c0,c1,c2,c3 in polys:
        H0=t**3*c0+t*c2/2+c3/8
        Hx=t*t*c1/4-t*c2/4+c3/8
        Hy=-t*t*c1/4-t*c2/4-c3/8
        A=1+u*c3/4
        h=u*Hx/A;k=u*Hy
        K=2+2*u*H0+A*h*h+k*k
        assert A>0 and K>0
        conics.append((h,k,A,K))
    return points,conics
def patchsign(e,z,w):
    h,k,A,K=e
    return A*(z-h)**2+(w-k)**2-K
def nearest(x):
    return (x+F(1,2)).numerator//(x+F(1,2)).denominator
def sqrt_near(r):
    assert r>0
    n=isqrt(r.numerator//r.denominator)
    assert n*n<=r<(n+1)**2
    return n+int((n+F(1,2))**2<=r)
def margin_bound(rows,polys):
    mm=max(abs(c) for p in polys for c in p)
    mm=max(mm,max(max(abs(x),abs(y)) for x,y in rows),F(10))
    mg=min(abs(y-evalp(p,x)) for x,y in rows for p in polys)
    assert mg>0
    sep=min((abs(x-xx) for i,(x,y) in enumerate(rows) for xx,yy in rows[i+1:]),default=F(1))
    assert sep>0
    return max(10,ceil(mm),ceil(1/mg),ceil(1/sep))
def table(i):
    xs=sorted(F(x,13) for x in rng.sample(range(1,12),6))
    polys=[(F(rng.randrange(-3,4),5),F(rng.randrange(-5,6),7),F(rng.randrange(-4,5),5),-F(j+1)) for j in range(4)]
    rows=[]
    for x in xs:
        y=evalp(rng.choice(polys),x)+F(rng.choice((-1,1)),19)
        while any(y==evalp(p,x) for p in polys):y+=F(1,361)
        rows.append((x,y))
    return rows,polys


for Q in (F(2),F(3,4),F(5),F(1,13)):
    for seed in range(6):
        rows,polys=table(seed);m=margin_bound(rows,polys)
        truth=[[y<evalp(p,x) for p in polys] for x,y in rows]
        for J in (100,1000,10**11):
            w=F(1,J);den=J*m**90
            rl,ru=sqrt_bracket(Q,den);assert 4*w<rl
            rhat=rl
            M=J*m**70;S=F(M,4)/max(F(1),rhat)
            pts,es=patch(rows,polys,F(1,m**12),w/(rhat*m**12))
            ip=[(nearest(S*rhat*x),nearest(S*y)) for x,y in pts]
            iq=[(nearest(S*rhat*h),nearest(S*k),sqrt_near(S*S*rhat*rhat*K/A),sqrt_near(S*S*K)) for h,k,A,K in es]
            assert len(set(ip))==len(ip)
            assert all(abs(v)<=M for point in ip for v in point)
            assert all(abs(v)<=M for e in iq for v in e)
            for h,k,a,b in iq:
                assert a>0 and b>0
                assert F(a,b)>ru and F(a,b)<rl+w
                assert Q<F(a*a,b*b)
            assert min(x for x,y in ip)>max(h for h,k,a,b in iq)
            assert min(y for x,y in ip)>max(k for h,k,a,b in iq)
            for ri,(x,y) in enumerate(ip):
                for j,(h,k,a,b) in enumerate(iq):
                    v=b*b*(x-h)**2+a*a*(y-k)**2-a*a*b*b
                    assert v!=0 and (v<0)==truth[ri][j]
                    stats["irrational_incidence_signs"]+=1
            stats["irrational_round_tables"]+=1
            stats["irrational_axes"]+=len(iq)
            stats["irrational_rows"]+=len(ip)
print(json.dumps(stats,sort_keys=True))
