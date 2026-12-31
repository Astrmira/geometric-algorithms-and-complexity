from fractions import Fraction as F
from itertools import combinations
from math import lcm,gcd
import json

def det(A):
    A=[list(map(int,r)) for r in A]; n=len(A); sign=1; old=1
    for k in range(n-1):
        if not A[k][k]:
            q=next((q for q in range(k+1,n) if A[q][k]),None)
            if q is None:return 0
            A[k],A[q]=A[q],A[k];sign=-sign
        v=A[k][k]
        for i in range(k+1,n):
            for j in range(k+1,n):
                z=A[i][j]*v-A[i][k]*A[k][j]
                assert z%old==0
                A[i][j]=z//old
            A[i][k]=0
        old=v
    return sign*A[-1][-1]
def cf(rows):
    out=[(-1)**j*det([r[:j]+r[j+1:] for r in rows]) for j in range(5)]
    g=0
    for x in out:g=gcd(g,x)
    return [x//max(1,g) for x in out]
def homogenize(P):
    D=lcm(*(x.denominator for x in P))
    nums=[int(x*D) for x in P]
    r=[D*D]+[D*x for x in nums]+[sum(x*x for x in nums)]
    g=0
    for x in r:g=gcd(g,x)
    return [x//g for x in r]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def oldstock(k):
    M=k+2; A=16*k*k
    Q=[F(M**(12*(k-b))) for b in range(1,k+1)]
    pairs=list(combinations(range(k),2))
    T=[Q[h]*(h-a)**2/A for a,h in pairs]
    return A,Q,pairs,T
def residual_ok(Q,A,pair,T):
    a,h=pair
    vals=[F((b+1)**2)-A*T/Q[b]+(T/Q[b])**2 for b in range(len(Q))]
    return all((h-a)*(vals[b]-vals[a])-(b-a)*(vals[h]-vals[a])>0
               for b in range(len(Q)) if b not in pair)
from random import Random
def intervals(M,p,a,d,Q,A):
    sets=[[] for _ in Q]; pole=0
    for j,P in enumerate(p):
        if 1-d*P==0:
            pole+=1
            vals=[a*a*P*P/q**2 for q in Q]
            assert all(vals[b-1]+vals[b+1]>2*vals[b] for b in range(1,len(Q)-1))
            continue
        T=abs(a*P/(1-d*P))
        hs=[]
        for h in range(2,len(Q)):
            if abs(Q[h])/(16*A)<T<16*A*len(Q)*abs(Q[h-1]):
                hs.append(h);sets[h].append(j)
        assert len(hs)<=2
    for J in sets:
        if J:
            n=1+sum(J[t]!=J[t-1]+1 for t in range(1,len(J)))
            assert n<=2
    return sets,pole
def probability(m,i,l,u):
    B=(m-1).bit_length()+1
    tot=F(0)
    for e in range(B):
        L=2**e
        for sh in range(L):
            z=(i-sh)//L; a=(l-sh)//L;b=(u-sh)//L
            if not(a<=z<=b):tot+=F(1,L*2**(b-a+2))
    return tot/B
def integer_controls():
    check=0;prod=0
    for m in [18,24,33,48,64]:
        B=(m-1).bit_length()+1
        for i in range(m):
            gs=[]
            for l in range(m):
                for u in range(l,m):
                    w=u-l+1;dist=0 if l<=i<=u else min(abs(l-i),abs(u-i))
                    if dist<16*w:continue
                    p=probability(m,i,l,u);p0=F(3,16*B)
                    assert p>=p0;check+=1;gs.append(p)
            if gs:
                assert min(gs)*min(gs)>=F(3,16*B)**2
                prod+=1
    R=Random(1729); badcheck=0;preimages=0;poles=0
    for m in (16,32,64,128,257):
        B=(m-1).bit_length()+1
        for trial in range(30):
            js=[]
            for layer in range(3):
                l=0
                while l<m:
                    u=min(m-1,l+R.randrange(0,2**R.randrange(0,B)))
                    js.append((l,u));l=u+1
            for i in range(m):
                bad=sum((0 if l<=i<=u else min(abs(l-i),abs(u-i)))<16*(u-l+1) for l,u in js)
                assert bad<=129*3*B;badcheck+=1
    for k in (3,4,6,8,10):
        A,Q,pairs,U=oldstock(k)
        for z in range(15):
            aa=F(1 if z%2 else -1,2**z)
            dd=F(z-5,7)
            p=sorted(set([F(i+1,25) for i in range(80)]+([1/dd] if dd>0 else [])))
            sets,pp=intervals(k+2,p,aa,dd,Q,A);poles+=pp;preimages+=len(p)
        # Actual inverse-projected old times yield long endpoint inventory.
        eps=min(U)/512
        p=[t/(t+eps) for t in sorted(U)]
        sets,pp=intervals(k+2,p,eps,F(1),Q,A)
        for j,ij in enumerate(sorted(range(len(U)),key=lambda i:U[i])):
            a,h=pairs[ij]
            if h>a+1:assert j in sets[h]
        preimages+=len(p);poles+=pp
    print(json.dumps(dict(kind='intervals',good_probability_checks=check,multiple_layer_rows=prod,
                         bad_interval_count_rows=badcheck,projective_preimage_points=preimages,literal_poles=poles),
                     sort_keys=True),flush=True)

def make_features(k,s,a,d,sgn):
    A,Q,pairs,T=oldstock(k);Q=[q*sgn[b] for b,q in enumerate(Q)]
    LC=[];Bs=[]
    for b in range(1,k+1):
        e=1/Q[b-1]; L=-2*d*b*b-A*a*e; C=d*d*b*b+A*a*d*e+a*a*e*e
        Y2=-2*C/s;Y1=s*s*Y2-L
        LC.append((L,C));Bs.append((Y1,Y2))
    return Q,A,LC,Bs
def cyclic_order_adj(T,k):
    I=sorted(T)
    return any((b-a)%k in (1,k-1) for a,b in combinations(I,2))
def detfrac(rows):
    # clear every row separately; positive factors
    z=[]
    for r in rows:
        D=lcm(*(F(x).denominator for x in r))
        z.append([int(F(x)*D) for x in r])
    return det(z)
def primitive(v):
    g=0
    for x in v:g=gcd(g,x)
    return [x//max(1,g) for x in v]
def full_inventory(rows):
    N=len(rows); start=None; start_tests=0
    for I in combinations(range(N),4):
        start_tests+=1
        c=cf([rows[z] for z in I])
        if not any(c):continue
        sg=0;ok=True
        for z in range(N):
            if z in I:continue
            v=dot(c,rows[z])
            if not v:ok=False;break
            ss=1 if v>0 else -1
            if sg and ss!=sg:ok=False;break
            sg=ss
        if ok and sg:
            start=I;L=[sg*x for x in c];break
    assert start is not None
    Fs={start:L}; queue=[start]; R={};pivots=0;ratios=0;outside=0
    def reg(I):
        for J in combinations(I,3):R.setdefault(J,set()).add(I)
    reg(start)
    for I in queue:
        L=Fs[I]
        for J in combinations(I,3):
            if len(R[J])==2:continue
            assert len(R[J])==1
            old=next(z for z in I if z not in J)
            for j in range(5):
                e=[0]*5;e[j]=1
                G=cf([rows[z] for z in J]+[e])
                v=dot(G,rows[old])
                if v:
                    if v<0:G=[-x for x in G]
                    break
            else:raise AssertionError('ridge rank')
            o=next(z for z in range(N) if z not in I)
            lo=dot(L,rows[o]);go=dot(G,rows[o])
            assert lo>0
            G=primitive([lo*x-(go+abs(go)+1)*y for x,y in zip(G,L)])
            assert dot(G,rows[old])>0 and dot(G,rows[o])<0
            assert all(dot(G,rows[z])==0 for z in J)
            zbest=None;num=0;den=1;ties=0
            for z in range(N):
                if z in I:continue
                gg=dot(G,rows[z])
                if gg>=0:continue
                ll=dot(L,rows[z]);assert ll>0;ratios+=1
                if zbest is None or ll*den<num*(-gg):
                    zbest=z;num=ll;den=-gg;ties=1
                elif ll*den==num*(-gg):ties+=1
            assert zbest is not None and ties==1, ('nonsimplicial adjacent facet',ties)
            I2=tuple(sorted(J+(zbest,)))
            L2=primitive([den*x+num*y for x,y in zip(L,G)])
            assert I2 not in Fs # it would have registered this ridge already
            assert all(dot(L2,rows[z])==0 if z in I2 else dot(L2,rows[z])>0 for z in range(N))
            Fs[I2]=L2;queue.append(I2);reg(I2);pivots+=1
    assert all(len(v)==2 for v in R.values())
    for I,L in Fs.items():
        assert all(dot(L,rows[z])==0 if z in I else dot(L,rows[z])>0 for z in range(N))
        outside+=N-4
    return Fs,dict(start_search_tests=start_tests,facet_pivots=pivots,strict_outsider_checks=outside,
                   pivot_ratio_comparisons=ratios,closed_ridges=len(R))
def geom_control(case):
    if case=='reciprocal':
        k=3;A,Q,pairs,T=oldstock(k);H=len(pairs)
        eps=min(T)/512;pj=[t/(eps+t) for t in T];xi=min(T)/(2**24)
        s=[F(1,8)-xi/(2*t) for t in T]+[p/2-F(1,8) for p in pj]
        pars=[(eps,F(1))]*H+[(xi/p**2,1/p) for p in pj]
        ks=[k]*(2*H);signs=[[1]*k for _ in s]
    elif case=='poles':
        s=[F(2+i*i,7) for i in range(6)];ks=[7,3,4,3,5,3]
        pars=[(F(2),1/(2*(s[0]+s[3]))),(F(-3,7),F(2)),(F(5,2),F(-1,4)),
              (F(2**19),1/(2*(s[3]+s[0]))),(F(-2**20),F(1,3)),(F(5),F(0))]
        signs=[[1]*(k-1)+[-1] if i%2 else [-1]*k for i,k in enumerate(ks)]
    elif case=='mixed':
        s=[F(1),F(3,2),F(2),F(7,3),F(3),F(4)]
        ks=[6,4,3,6,4,3]
        pars=[(F(2**30),F(-1)),(F(-2**14),F(2,3)),(F(7),F(0)),
              (F(2**17),F(1,12)),(F(2**14),F(1,4)),(F(-2**20),F(1))]
        signs=[[1]*k if i%2==0 else [(-1)**b for b in range(k)] for i,k in enumerate(ks)]
    else:
        s=[F(1)];ks=[11];pars=[(F(5,7),F(-2,3))];signs=[[1]*11]
    m=len(s);assert len(set(s))==m
    banks=[make_features(k,z,a,d,sgn) for k,z,(a,d),sgn in zip(ks,s,pars,signs)]
    ids=[(i,b) for i,k in enumerate(ks) for b in range(k)]
    index={v:i for i,v in enumerate(ids)}
    N=len(ids);org=list(sorted(range(m),key=lambda i:s[i]));rank={i:j for j,i in enumerate(org)}
    lam=F(1,2**384);P=[];physical_local=[[] for i in range(m)];limit_local=[[] for i in range(m)]
    for i,b in ids:
        z=s[i];B=banks[i][3];y,w=B[b];x=b+1
        X=z*z+lam*x;Y=z**3+lam*x*F(3,2)*z+lam*lam*y;Z=z+lam*x/(2*z)+lam*lam*w
        P.append((X,lam*lam*Y,lam*lam*Z))
        physical_local[i].append([F(1),F(x),y,w,F(x*x)+lam*lam*(Y*Y+Z*Z)])
        limit_local[i].append([F(1),F(x),y,w,F(x*x)])
    assert len(set(P))==N
    rows=[homogenize(p) for p in P]
    inv,stats=full_inventory(rows);Fs=[];pat={}
    for I,c in inv.items():
        D={}
        for z in I:
            i,b=ids[z];D.setdefault(i,[]).append(b)
        pat0=tuple(sorted(map(len,D.values())))
        pat[pat0]=pat.get(pat0,0)+1
        Fs.append((I,D,c[4]))
    # Exact physical cyclic-four signs on every common-sign subsequence.
    cy4=0
    for i in range(m):
        for sign in [-1,1]:
            labels=[b for b in range(ks[i]) if signs[i][b]==sign]
            S=set()
            for I in combinations(labels,5):
                v=detfrac([limit_local[i][b] for b in I]);w=detfrac([physical_local[i][b] for b in I])
                assert v*w>0
                S.add(1 if v>0 else -1);cy4+=1
            assert len(S)<=1
    # Exact limit classification controls.
    sets=[];polecount=0
    for i in range(m):
        Q,A,LC,B=banks[i]
        P0=[2*(s[i]+s[j]) for j in org]
        S,pc=intervals(ks[i]+2,P0,*pars[i],Q,A);sets.append([set(org[z] for z in J) for J in S]);polecount+=pc
    triple_checks=0;weak_pairs=0;nonadj=0;pure_adj=0
    for I,D,height in Fs:
        typ=tuple(sorted(map(len,D.values())))
        if typ==(1,1,1,1):
            assert any(abs(rank[a]-rank[b])==1 for a,b in combinations(D,2))
        elif typ==(1,1,2):
            a,b=[i for i,L in D.items() if len(L)==1];delta=abs(rank[a]-rank[b])
            assert min(delta,m-delta)<=2
        elif typ==(2,2):
            if m<3:continue
            a,b=D.keys()
            p=2*(s[a]+s[b]);q=2*s[a]*s[b]*(s[a]+s[b])
            for i,j in [(a,b),(b,a)]:
                lo,hi=sorted(D[i]);B=banks[i][3]
                f=[F((z+1)**2)-p*B[z][0]-q*B[z][1] for z in range(ks[i])]
                for z in range(ks[i]):
                    if z in D[i]:continue
                    assert (hi-lo)*(f[z]-f[lo])-(z-lo)*(f[hi]-f[lo])>=0
                    weak_pairs+=1
                if hi>lo+1:
                    assert j in sets[i][hi]
                    nonadj+=1
        elif typ in [(1,3),(4,)]:
            i=next(i for i,L in D.items() if len(L)>=3)
            Ts=D[i];sgn=signs[i]
            if len({sgn[b] for b in Ts})==1:
                sub=[b for b in range(ks[i]) if sgn[b]==sgn[Ts[0]]]
                if len(sub)>=5:
                    assert cyclic_order_adj([sub.index(b) for b in Ts],len(sub))
                    if typ==(1,3):triple_checks+=1
                    else:pure_adj+=1
    # Heaviest sign class, no Wronskian split; use all possible retained macro subsets of each color.
    sub=[max(([b for b in range(k) if signs[i][b]==z] for z in [-1,1]),key=len) for i,k in enumerate(ks)]
    colors={}
    for i in org:
        c=0
        while any(colors[j]==c and min(abs(rank[i]-rank[j]),m-abs(rank[i]-rank[j]))<=2 for j in colors):c+=1
        colors[i]=c
    assert max(colors.values())<=4
    choices=0;cross_survive=0;best=0;pure_before=0
    for c in sorted(set(colors.values())):
        vertices=[i for i in org if colors[i]==c]
        for r in range(1,len(vertices)+1):
            for Ii in combinations(vertices,r):
                S={}
                for i in Ii:
                    safe=[b for b in sub[i] if not(sets[i][b] & (set(Ii)-{i}))]
                    if len(sub[i])<=4:
                        keep=sub[i][:1]
                    elif safe:
                        col={b:(j%2 if j<len(sub[i])-1 or len(sub[i])%2==0 else 2)
                             for j,b in enumerate(sub[i])}
                        keep=max(([b for b in safe if col[b]==q] for q in range(3)),key=len)
                    else:keep=sub[i][:1]
                    S[i]=set(keep)
                keepall={index[i,b] for i,L in S.items() for b in L}
                assert all(not set(I)<=keepall for I,D,h in Fs)
                best=max(best,len(keepall));choices+=1
                cross_survive+=sum(len(D)>1 and set(D)<=set(Ii) for I,D,h in Fs)
                pure_before+=sum(len(D)==1 and next(iter(D)) in Ii for I,D,h in Fs)
    print(json.dumps(dict(kind='physical',case=case,vertices=N,macros=m,facets=len(Fs),**stats,
        types={'+'.join(map(str,t)):v for t,v in sorted(pat.items())},
        weak_pair_outsiders=weak_pairs,nonadjacent_endpoint_rules=nonadj,repeated_triple_adjacencies=triple_checks,
        pure_cyclic_adj_checks=pure_adj,physical_limit_cyclic4_minors=cy4,literal_poles=polecount,
        sign_sizes=list(map(len,sub)),all_macro_subset_choices=choices,
        pure_constraints_before_local_color=pure_before,retained_macro_cross_constraints=cross_survive,
        best_constructed_independent=best),sort_keys=True),flush=True)
integer_controls()
for case in ['reciprocal','poles','mixed','single']:geom_control(case)
