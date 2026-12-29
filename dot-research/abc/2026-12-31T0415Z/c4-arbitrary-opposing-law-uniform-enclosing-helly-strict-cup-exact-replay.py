from fractions import Fraction as F
from itertools import combinations
from math import isqrt
from random import Random

def slope(a,b): return (b[1]-a[1])/(b[0]-a[0])
def cup(S):
    if len(S)<2: return list(range(len(S)))
    dp={(i,j):(i,j) for j in range(len(S)) for i in range(j)}
    for j in range(1,len(S)):
        for i in range(j):
            for h in range(i):
                if slope(S[h],S[i])<slope(S[i],S[j]):
                    cand=dp[h,i]+(j,)
                    if len(cand)>len(dp[i,j]): dp[i,j]=cand
    return max(dp.values(),key=len)
def check_law(S):
    assert all(r>0 and W>0 for r,W in S)
    assert all(a[0]<b[0] and a[1]<b[1] and a[1]/a[0]>b[1]/b[0] for a,b in zip(S,S[1:]))
def supporting(S):
    slopes=[slope(a,b) for a,b in zip(S,S[1:])]
    ans=[]
    for j,(r,W) in enumerate(S):
        left=slopes[j-1] if j else F(0)
        right=slopes[j] if j+1<len(S) else W/r
        a=(left+min(right,W/r))/2; b=W-a*r
        assert a>0 and b>0
        assert all(a*t+b<Y if i!=j else a*t+b==Y for i,(t,Y) in enumerate(S))
        ans.append((a,b))
    assert len({a for a,b in ans})==len(S)
    return ans
def root(q,K):
    return F(isqrt((q.numerator << (2*K))//q.denominator),1<<K)
def dist2(p,c,r):return r*(p[0]-c[0])**2+(p[1]-c[1])**2
def add(a,b):return (a[0]+b[0],a[1]+b[1])
def mul(a,t):return (a[0]*t,a[1]*t)
def centre(P,w):return tuple(sum(a*p[d] for p,a in zip(P,w)) for d in (0,1))
def line(P,w):
    c=centre(P,w)
    return tuple(sum(a*(p[d]-c[d])**2 for p,a in zip(P,w)) for d in (0,1))
def val(L,r): return L[0]*r+L[1]
def make_stock(S):
    lines=supporting(S)
    for power in range(3,70):
        h=F(1,2**power); L=1-h*h/64; d=h*h/(4*L); y0=h/4+d*d/(2*h)
        wC=y0/h; wA=(1-d*wC/L)/2; w=(wA,1-wA-wC,wC)
        assert min(w)>0 and L*L+y0*y0>1
        T=[(-L,F(0)),(L,F(0)),(L-d,h)]
        C=[(h*h,F(0)),(-d/2,h/2),(F(0),F(0))]
        P=[]; centers=[]
        for (r,W),(a,b) in zip(S,lines):
            K=128+power*4
            v=(root(a,K),root(b,K))
            t=root(r,K); u=(-v[1]/t,t*v[0])
            tr=lambda p:add(mul(v,p[0]),mul(u,p[1]))
            P.extend(map(tr,T)); centers.extend(map(tr,C))
        if len(set(P))!=len(P):continue
        if not all(val(line(P[3*j:3*j+3],w),r)>W for j,(r,W) in enumerate(S)):continue
        if not all(all(dist2(p,centers[i],S[i//3][0])<S[i//3][1] for j,p in enumerate(P) if j!=i) for i in range(len(P))):continue
        return P,centers,w,power
    raise AssertionError("rational witness failed")
def meb(P,r):
    # independent enumeration: circumscribed circles centered in support hull.
    best=None; nc=0
    def consider(T,w,c):
        nonlocal best,nc
        if min(w)<0:return
        L=line([P[i] for i in T],w); R=val(L,r)
        if best is not None and R>=best[0]:return
        nc+=1
        if all(dist2(p,c,r)<=R for p in P):
            best=(R,T,w,c,L)
    for i,p in enumerate(P):consider((i,),(F(1),),p)
    for i,j in combinations(range(len(P)),2):
        w=(F(1,2),F(1,2)); consider((i,j),w,centre([P[i],P[j]],w))
    for i,j,k in combinations(range(len(P)),3):
        p,q,z=P[i],P[j],P[k]
        dx,dy=q[0]-p[0],q[1]-p[1]
        ex,ey=z[0]-p[0],z[1]-p[1]
        D=dx*ey-dy*ex
        if D==0:continue
        B=(r*dx*dx+dy*dy)/2; C=(r*ex*ex+ey*ey)/2
        ux=(B*ey-dy*C)/(r*D); uy=(dx*C-B*ex)/D
        wb=(ux*ey-uy*ex)/D; wc=(dx*uy-dy*ux)/D
        w=(1-wb-wc,wb,wc)
        consider((i,j,k),w,add(p,(ux,uy)))
    assert best is not None
    R,T,w,c,L=best
    assert sum(w)==1 and min(w)>=0 and centre([P[i] for i in T],w)==c
    assert all(dist2(P[i],c,r)==R for i in T)
    assert all(dist2(p,c,r)<=R for p in P)
    return best,nc
def upper_check(P,S,opens=False):
    n=len(P); fail=lambda a,b:a>=b if opens else a>b
    cache=[meb(P,r) for r,W in S]
    assert all(fail(m[0],W) for (m,nc),(r,W) in zip(cache,S))
    # independent exact deletion minima; choose actual allowed scale.
    ids=[]
    for j in range(n):
        for k,(r,W) in enumerate(S):
            D=P[:j]+P[j+1:]
            # A known feasible center from computation alone suffices, but independently
            # enumerate minimum circle to avoid relying on the handcrafted centers.
            if not fail(meb(D,r)[0][0],W):
                ids.append(k);break
        else:raise AssertionError("not minimal")
    M=[cache[k][0] for k in ids]
    cover=[]
    for m in M:
        a={j for j,k in enumerate(ids) if fail(val(m[4],S[k][0]),S[k][1])}
        assert a<=set(m[1]); cover.append(a)
    assert all(i in cover[i] for i in range(n))
    retain=list(range(n)); allidx=set(retain)
    for i in retain[:]:
        other=[j for j in retain if j!=i]
        if set().union(*(cover[j] for j in other))==allidx:retain=other
    priv=[min(cover[i]-set().union(*(cover[j] for j in retain if j!=i))) for i in retain]
    V=[S[ids[j]] for j in priv]
    assert len(set(V))==len(V)
    for i,j in zip(retain,priv):
        L=M[i][4]; r,W=S[ids[j]]; delta=val(L,r)-W
        assert all(val(L,t)-delta<Y for t,Y in V if (t,Y)!=(r,W))
    V.sort()
    assert tuple(cup(V))==tuple(range(len(V)))
    assert n<=3*len(retain)<=3*len(cup(S))
    return len(retain),len(S),sum(nc for m,nc in cache)

banks=[]
banks.append(("singleton",[(F(2),F(3))],1))
banks.append(("concave",[(F(t),F(5)+t-F(t*t,32)) for t in range(1,10)],2))
for k in (2,3,4):
    x=list(range(1,3*k+1))
    banks.append(("convex-pl-"+str(k),[(F(t), F(20+t)+sum(F(max(0,t-(3*j+F(1,2))),8) for j in range(1,k))) for t in x],2*k))
# Strict opposing graph with irregular local curvature, exact DP choice.
rng=Random(783790)
for q in range(4):
    S=[(F(i),F(10+i)+F(rng.randrange(-5,6),20)) for i in range(1,10)]
    banks.append(("irregular-"+str(q),S,None))
totals=dict(banks=0,sites=0,strict_deletion_signs=0,weighted_obstructions=0,private_nodes=0)
for label,allS,expected in banks:
    check_law(allS); ind=cup(allS)
    if expected is not None: assert len(ind)==expected
    S=[allS[i] for i in ind]; P,C,w,exponent=make_stock(S)
    k=len(S); n=len(P)
    totals["banks"]+=1;totals["sites"]+=n;totals["strict_deletion_signs"]+=n*(n-1);totals["weighted_obstructions"]+=k
    # All strict inequalities mean same minimal witness for either convention.
    # Test line-cover compression independently for closed and open on smaller banks.
    # Large banks still independently enumerate full MEBs and check deletion via
    # exact actual selected physical centers above (not optimizer output).
    if n<=12:
        a,b,c=upper_check(P,S)
        aa,bb,cc=upper_check(P,S,True)
        assert a==aa==k
        totals["private_nodes"]+=a+aa
    else:
        a=b=c=0; M=[meb(P,r)[0] for r,W in S]
        assert all(m[0]>W for m,(r,W) in zip(M,S))
        # A known center certified feasible at each assigned scale defines the
        # upper proof's deletion graph; verify support lower lines and private nodes.
        cov=[{j for j in range(n) if val(m[4],S[j//3][0])>S[j//3][1]} for m in M]
        assert all(A<=set(m[1]) and len(A)==3 for A,m in zip(cov,M))
        assert set().union(*cov)==set(range(n))
        assert all(cov[j]=={3*j,3*j+1,3*j+2} for j in range(k))
        totals["private_nodes"]+=k
    print(label,"palette",len(allS),"cup",k,"sites",n,"h=2^-",exponent, "exact MEB deletion replay",n<=12,flush=True)
print(totals)
print("PASS: strict-cup uniform Helly lower and upper controls")
