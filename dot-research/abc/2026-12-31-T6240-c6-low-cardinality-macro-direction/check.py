from fractions import Fraction as F
from itertools import product, combinations, permutations
from math import gcd,lcm,comb
from collections import defaultdict,Counter
import json,random

K=6;theta=(1,11,128,1802,25013,350183)
prime=2305843009213693951
assert len({F(theta[b]-theta[a],theta[c]-theta[a]) for a,b,c in permutations(range(K),3)})==K*(K-1)*(K-2)
def counts(w):return tuple(w.count(j) for j in range(K))
def keyline(a,b):
    x,y=a;u,v=b;A=y-v;B=u-x;C=-(A*x+B*y)
    g=gcd(gcd(abs(A),abs(B)),abs(C));assert g
    p=(A//g,B//g,C//g)
    return tuple(-q for q in p) if next(v for v in p if v)<0 else p
def det3(a,b,c):
    return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def detmod(mat):
    a=[list(z) for z in mat];n=len(a);d=1
    for i in range(n):
        j=next((j for j in range(i,n) if a[j][i]%prime),None)
        if j is None:return 0
        if j!=i:a[i],a[j]=a[j],a[i];d=-d
        c=a[i][i]%prime;d=d*c%prime
        ci=pow(c,-1,prime)
        for j in range(i+1,n):
            f=(a[j][i]*ci)%prime
            for l in range(i+1,n):a[j][l]=(a[j][l]-f*a[i][l])%prime
    return d%prime
def pattern4(U,uden):
    Z=[(s,r) for s in range(K) for r in (0,1)]
    for pat in combinations(Z,4):
        if len({s for s,r in pat})<3:continue
        rows=[(1,theta[s],r*uden+U[s]) for s,r in pat]
        la=[(-1)**i*det3(*[rows[j] for j in range(4) if i!=j]) for i in range(4)]
        # All these finite controls avoid mean-collinear triples generically.
        assert any(la)
        g=gcd(*la);la=[x//g for x in la]
        assert sum(la)==sum(z*row[1] for z,row in zip(la,rows))==sum(z*row[2] for z,row in zip(la,rows))==0
        A=sum(z*theta[s]**2 for z,(s,r) in zip(la,pat))
        B=sum(F(z*theta[s]*(r*uden+U[s]),uden) for z,(s,r) in zip(la,pat))
        C=sum(F(z*r*(r*uden+2*U[s]),uden) for z,(s,r) in zip(la,pat))
        yield pat,la,(F(A),B,C)
def site(p,r,u,delta):
    x,y=p;v=y+delta*r
    return (F(x),v+delta*u,F(x*x),x*(v+delta*u),v*v+2*delta*u*v)
def tensor(e,A,B,C,delta):
    x,y=e # d=(0,1)
    return (A*x*x,A*x*y+delta*B*x,A*y*y+2*delta*B*y+delta*delta*C)
def normalize(z):
    D=lcm(*(F(x).denominator for x in z));a=[int(x*D) for x in z];g=gcd(*a)
    if g==0:return tuple(a)
    a=[v//abs(g) for v in a];return tuple(-v for v in a) if next(v for v in a if v)<0 else tuple(a)
def check(H):
    W=list(product(range(K),repeat=H));n=len(W);cs=[counts(w) for w in W]
    X=[sum(theta[j] for j in w) for w in W]
    assert len(set(X))==comb(H+K-1,K-1)
    assert len({x:c for x,c in zip(X,cs)})==len(set(cs))
    assert all(sum(c[j]*theta[j] for j in range(K))==x for x,c in zip(X,cs))
    rng=random.Random(112+H)
    for _ in range(10):
        v=tuple(rng.randrange(100,100000000) for _ in range(H))
        P=list(zip(X,[sum(v[i]*theta[j] for i,j in enumerate(w)) for w in W]))
        if len(set(P))!=n:continue
        lines=defaultdict(set)
        for i,j in combinations(range(n),2):lines[keyline(P[i],P[j])].update((i,j))
        rich=[];vert=[];ok=True
        for key,ids in lines.items():
            if key[1]==0:
                if not all(cs[i]==cs[next(iter(ids))] for i in ids):ok=False;break
                if len(ids)>=3:vert.append(ids)
            elif len(ids)>=3:
                ids=sorted(ids,key=lambda i:X[i])
                S=tuple(j for j in range(H) if W[ids[0]][j]!=W[ids[-1]][j])
                if not S or len(ids)!=K or any(not all(W[i][j]==l for j in S) for l,i in enumerate(ids)) or any(W[i][j]!=W[ids[0]][j] for j in range(H) if j not in S for i in ids):ok=False;break
                nu=tuple(sum(W[ids[0]][j]==l for j in range(H) if j not in S) for l in range(K))
                e=(len(S),sum(v[j] for j in S))
                p0=tuple(P[ids[0]][j]-theta[0]*e[j] for j in range(2))
                assert all(P[i]==tuple(p0[j]+theta[l]*e[j] for j in range(2)) for l,i in enumerate(ids))
                rich.append((S,nu,e,p0,ids,key))
        if ok:break
    else:raise AssertionError("macro genericity")
    assert len(rich)==(K+1)**H-K**H
    classes=defaultdict(list)
    for R in rich:classes[R[0],R[1]].append(R)
    # Rational count-level parameters. Independent modular generic det controls.
    f=(2,23,257,3203,45007,650011);uden=8*H*max(f)
    Uall=[sum(f[j] for j in w) for w in W]
    assert len(set(Uall))==len(set(X))
    dvals={};dcts=0
    for (S,nu),group in classes.items():
        U=[len(S)*f[j]+sum(nu[i]*f[i] for i in range(K)) for j in range(K)]
        assert len(set(U))==K and max(U)*4<uden
        assert all([Uall[i] for i in R[4]]==U for R in group)
        u=[x*pow(uden,-1,prime)%prime for x in U]
        for inds in combinations(range(K),5):
            assert detmod([[1,theta[i],theta[i]**2,u[i],theta[i]*u[i]] for i in inds]);dcts+=1
            for bits in product((0,1),repeat=5):
                if len(set(bits))<2:continue
                assert detmod([[1,theta[i],theta[i]**2,t+u[i],t*t+2*t*u[i]] for i,t in zip(inds,bits)]);dcts+=1
        for inds in combinations(range(K),4):
            for j in inds:
                other=[i for i in inds if i!=j]
                for bits in product((0,1),repeat=3):
                    it=list(zip(other,bits))+[(j,0),(j,1)]
                    assert detmod([[1,theta[i],theta[i]**2,t+u[i],t*t+2*t*u[i]] for i,t in it]);dcts+=1
        dvals[S,nu]=U
    delta=F(1,2**100);all_vectors=set();gen_count=0;phys=0;shared=0;cross=0;near=0;direction_counts=Counter()
    directions=sorted({R[2] for R in rich});assert len(directions)==2**H-1
    for (S,nu),group in classes.items():
        U=dvals[S,nu];R=group[0];e,p0,ids=R[2:5]
        # Local relative-pattern inventory and exact physical affine relations.
        for pno,(pat,la,(A,B,C)) in enumerate(pattern4(U,uden)):
            g=tensor(e,A,B,C,delta);gen_count+=1
            if g==(0,0,0):continue
            all_vectors.add(normalize(g));direction_counts[bool(A),bool(B),bool(C)]+=1
            # Actual full lift, before and after a vertical suffix translation.
            for shift in (0,7):
                pts=[site(P[ids[s]],r+shift,F(U[s],uden),delta) for s,r in pat]
                w=tuple(sum(z*p[d] for z,p in zip(la,pts)) for d in range(5))
                assert w==(0,0,*g);phys+=1
            # Same combinatorial patterns on physically translated parallel lines.
            if pno%97==0:
                for R2 in group[1:]:
                    pts=[site(P[R2[4][s]],r+3,F(U[s],uden),delta) for s,r in pat]
                    w=tuple(sum(z*p[d] for z,p in zip(la,pts)) for d in range(5))
                    assert w==(0,0,*g);shared+=1
            # True normalized shifted-line squared supports have rank-one Hessian.
            for ee in directions:
                if e[0]*ee[1]==e[1]*ee[0]:continue
                b=F(e[1]*ee[0]-e[0]*ee[1],ee[0])
                # n=(-ee_y,ee_x), normalized n(d)=ee_x.
                assert A*b*b+2*delta*B*b+delta**2*C != 0
                cross+=1
                # Near-rank-one pair-guard Hessian, in ee,d basis (synthetic algebraic control).
                a=F(e[0],ee[0])
                Hd= b+delta**2*a
                Hee=b*b+delta**2*(a*a+2*a*b)
                assert A*Hee+2*delta*B*Hd+delta**2*C !=0
                near+=1
    # Whole actual original stock: designate every line at suffixes 1 and 6.
    actual=0;ties=0;deltaden=delta.denominator
    for S,nu,e,p0,ids,key in rich:
        a,b,c=key;assert b!=0
        ids=set(ids)
        for t0 in (1,6):
            for i,(x,y) in enumerate(P):
                r0=(a*x+b*y+c)*deltaden
                for t in range(1,7):
                    r=r0+b*(t-t0)
                    # q=delta²*r²+2delta² u_i*b*r, scaled by uden.
                    sign=uden*r*r+2*Uall[i]*b*r
                    assert (sign==0 if i in ids and t==t0 else sign>0)
                    ties+=sign==0;actual+=1
    print(json.dumps(dict(H=H,k=K,macros=n,abscissas=len(set(X)),vertical_rich_lines=len(vert),combinatorial_lines=len(rich),direction_count=len(directions),relative_classes=len(classes),generic_det_checks=dcts,relative_four_patterns=gen_count,distinct_nonzero_pure_directions=len(all_vectors),exact_actual_affine_relations=phys,shared_parallel_line_relations=shared,actual_rank1_nonparallel_direction_checks=cross,near_rank1_nonparallel_direction_checks=near,designated_row_scores=actual,designated_zeroes=ties),sort_keys=True),flush=True)
for H in (2,3):check(H)
