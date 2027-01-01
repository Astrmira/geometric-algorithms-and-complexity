from fractions import Fraction as F
from itertools import combinations, product
from math import isqrt,comb,ceil
import random,json
rng=random.Random(73302)
stats={"fixed_defect_pairs":0,"rational_defect_pairs":0,"real_intersections":0,"two_intersection_pairs":0,"defect_class_tests":0,"axis_round_tables":0,"axis_round_columns":0,"axis_round_rows":0,"axis_round_signs":0,"replica_cross_signs":0,"replica_full_signs":0,"palette_lock_checks":0,"full_budget_round_signs":0,"full_budget_round_tables":0}

def trim(p):
    while p and p[-1]==0:p.pop()
    return p
def add(p,q):
    return trim([(p[i] if i<len(p) else 0)+(q[i] if i<len(q) else 0) for i in range(max(len(p),len(q)))])
def mul(p,q):
    r=[F(0)]*(len(p)+len(q)-1) if p and q else []
    for i,a in enumerate(p):
        for j,b in enumerate(q):r[i+j]+=a*b
    return trim(r)
def scale(p,b):return trim([x*b for x in p])
def deriv(p):return trim([p[i]*i for i in range(1,len(p))])
def rem(p,q):
    p=p[:]
    while p and len(p)>=len(q):
        c=p[-1]/q[-1];k=len(p)-len(q)
        for j,v in enumerate(q):p[k+j]-=c*v
        trim(p)
    return p
def sign_inf(p,minus=False):
    s=1 if p[-1]>0 else -1
    return s*(-1 if minus and (len(p)-1)%2 else 1)
def variations(xs):return sum(a!=b for a,b in zip(xs,xs[1:]))
def roots_real(p):
    p=trim(p[:])
    if len(p)<=1:return 0
    seq=[p,deriv(p)]
    while seq[-1]:
        r=scale(rem(seq[-2],seq[-1]),-1)
        if not r:break
        seq.append(r)
    return variations([sign_inf(v,True) for v in seq])-variations([sign_inf(v) for v in seq])
def intersections(E,G):
    h,t,a,b=E;H,T,A,B=G
    # Rational circle parameter z, first ellipse's x,y numerators.
    den=[F(1),F(0),F(1)]
    X=[h-H+a,F(0),h-H-a]
    Y=[t-T,2*b,t-T]
    poly=add(add(scale(mul(X,X),B*B),scale(mul(Y,Y),A*A)),scale(mul(den,den),-A*A*B*B))
    assert poly
    at_inf=(B*B*(h-a-H)**2+A*A*(t-T)**2-A*A*B*B)==0
    n=roots_real(poly)+int(at_inf)
    return n

def trial(a,b,A,B):
    # Centers rational, a mix of nearby, contained and separated cases.
    H=F(rng.randrange(-3*max(a,A),3*max(a,A)+1),2)
    T=F(rng.randrange(-3*max(b,B),3*max(b,B)+1),2)
    if H==T==0 and a==A and b==B:H=F(1,3)
    return intersections((F(0),F(0),F(a),F(b)),(H,T,F(A),F(B)))

for d in range(0,22):
    for rep in range(80):
        b= rng.randrange(max(1,d),max(1,d)+51)
        B= rng.randrange(max(1,d),max(1,d)+51)
        a=b+d;A=B+d
        assert F(a,b)<=2 and F(A,B)<=2
        n=trial(a,b,A,B)
        assert n<=2
        stats["fixed_defect_pairs"]+=1;stats["real_intersections"]+=n
        stats["two_intersection_pairs"]+=n==2
for p,q in ((2,3),(3,2),(5,7),(7,5),(11,13),(13,11)):
    for d in range(-14,15):
        bank=[]
        for b in range(1,151):
            if (p*b+d)%q:continue
            a=(p*b+d)//q
            if a>0 and F(1,2)<=F(q*a,p*b)<=2:bank.append((a,b))
        if len(bank)<2:continue
        for rep in range(8):
            (a,b),(A,B)=rng.sample(bank,2)
            assert q*a-p*b==q*A-p*B==d
            n=trial(a,b,A,B)
            assert n<=2
            stats["rational_defect_pairs"]+=1;stats["real_intersections"]+=n
            stats["two_intersection_pairs"]+=n==2

# Actual integer axis palettes and exact arithmetic defect counts.
for M in (17,31,100):
    for p,q in ((1,1),(2,3),(3,2),(7,5),(19,13)):
        r=F(p,q)
        for w in (F(1,100),F(1,M),r/5):
            vals={q*a-p*b for a,b in product(range(1,M+1),repeat=2) if abs(F(a,b)-r)<=w}
            bound=M*q*w
            assert all(abs(v)<=bound for v in vals)
            assert len(vals)<=1+2*ceil(bound)
            stats["defect_class_tests"]+=1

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

for i in range(24):
    rows,polys=table(i); m=margin_bound(rows,polys)
    D=m**64;t=F(1,m**12)
    truth=[[y<evalp(p,x) for p in polys] for x,y in rows]
    for J in (1,7,1000,10**7,10**14):
        w=F(1,J); M= 2*D*J
        u=w/m**12;S=F(M,4)
        pts,es=patch(rows,polys,t,u)
        ints=[(nearest(S*x),nearest(S*y)) for x,y in pts]
        assert len(set(ints))==len(ints)
        queries=[]
        for h,k,A,K in es:
            assert F(1,2)<A<1
            a=sqrt_near(S*S*K/A); b=sqrt_near(S*S*K)
            assert 0<b<a<=M and F(a,b)<1+w
            assert a-b<=M*w
            queries.append((nearest(S*h),nearest(S*k),a,b))
        for ii,(x,y) in enumerate(ints):
            for j,e in enumerate(queries):
                h,k,a,b=e
                exact=b*b*(x-h)**2+a*a*(y-k)**2-a*a*b*b
                raw=patchsign(es[j],*pts[ii])
                assert exact!=0 and raw!=0 and (exact<0)==(raw<0)==truth[ii][j]
                stats["axis_round_signs"]+=1
        stats["axis_round_tables"]+=1;stats["axis_round_columns"]+=len(polys);stats["axis_round_rows"]+=len(rows)

for i in range(18):
    rows,polys=table(i);copies=4
    T=[F(10*j)*(1+max(abs(x) for x,y in rows)) for j in range(copies)]
    H=F(1)
    for j,l in product(range(copies),repeat=2):
        if j==l:continue
        for x,y in rows:
            xi=x+T[j]-T[l];d=xi*xi-x*x;assert d>0
            for p in polys:H=max(H,ceil((evalp(p,xi)-y)/d)+1)
    bigrows=[(T[j]+x,y-H*x*x) for j in range(copies) for x,y in rows]
    bigp=[]
    for j in range(copies):
        for p in polys:
            q=[sum(p[k]*comb(k,l)*(-T[j])**(k-l) for k in range(l,4)) for l in range(4)]
            q[0]-=H*T[j]**2;q[1]+=2*H*T[j];q[2]-=H
            assert q[3]==p[3];bigp.append(tuple(q))
    bigtruth=[]
    for ri,(x,y) in enumerate(bigrows):
        j,k=divmod(ri,len(rows));rt=[]
        for ci,p in enumerate(bigp):
            l,v=divmod(ci,len(polys))
            tr=(j==l and rows[k][1]<evalp(polys[v],rows[k][0]))
            assert y!=evalp(p,x) and (y<evalp(p,x))==tr
            rt.append(tr)
            if j!=l:stats["replica_cross_signs"]+=1
        bigtruth.append(rt)
    m=margin_bound(bigrows,bigp)
    pts,es=patch(bigrows,bigp,F(1,m**12),F(1,m**12))
    assert min(x for x,y in pts)>max(h for h,k,A,K in es)
    assert min(y for x,y in pts)>max(k for h,k,A,K in es)
    assert len(set(A for h,k,A,K in es))==len(set(p[3] for p in polys))
    for c,p in enumerate(bigp):
        assert es[c][2]==es[c%len(polys)][2]
        stats["palette_lock_checks"]+=1
    for ri,pt in enumerate(pts):
        for j,e in enumerate(es):
            val=patchsign(e,*pt)
            assert val!=0 and (val<0)==bigtruth[ri][j]
            stats["replica_full_signs"]+=1
    # All physical parameters share M, after one replica-table patch.
    for J in (1,10**9):
        M=2*J*m**64;S=F(M,4);w=F(1,J)
        pts2,es2=patch(bigrows,bigp,F(1,m**12),w/m**12)
        ip=[(nearest(S*x),nearest(S*y)) for x,y in pts2]
        iq=[(nearest(S*h),nearest(S*k),sqrt_near(S*S*K/A),sqrt_near(S*S*K)) for h,k,A,K in es2]
        assert len(set(ip))==len(ip)
        assert all(abs(v)<=M for p in ip for v in p)
        assert all(abs(v)<=M for e in iq for v in e)
        assert min(x for x,y in ip)>max(h for h,k,a,b in iq)
        assert min(y for x,y in ip)>max(k for h,k,a,b in iq)
        assert all(0<b<a<=M and F(a,b)<1+w for h,k,a,b in iq)
        for ri,(x,y) in enumerate(ip):
            for j,(h,k,a,b) in enumerate(iq):
                sig=b*b*(x-h)**2+a*a*(y-k)**2-a*a*b*b
                assert sig!=0 and (sig<0)==bigtruth[ri][j]
                stats["full_budget_round_signs"]+=1
        stats["full_budget_round_tables"]+=1
print(json.dumps(stats,sort_keys=True))
