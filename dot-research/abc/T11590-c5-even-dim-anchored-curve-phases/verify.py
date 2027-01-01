
from fractions import Fraction as Q
from itertools import combinations
from collections import Counter
from math import comb,lcm
import json,sys,random
def det(A):
    a=[list(row) for row in A];n=len(a);sg=1;q=1
    for i in range(n-1):
        j=next((j for j in range(i,n) if a[j][i]),None)
        if j is None:return 0
        if j!=i:a[i],a[j]=a[j],a[i];sg=-sg
        p=a[i][i]
        for j in range(i+1,n):
            for k in range(i+1,n):
                z=a[j][k]*p-a[j][i]*a[i][k];assert z%q==0
                a[j][k]=z//q
            a[j][i]=0
        q=p
    return sg*a[-1][-1]
def frac_det(A):
    if not A:return Q(1)
    M=[];scale=1
    for row in A:
        den=lcm(*(Q(x).denominator for x in row));scale*=den;M.append([int(x*den) for x in row])
    return Q(det(M),scale)
def sign(x):return (x>0)-(x<0)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def solve_columns(A,y):
    z=frac_det(A);assert z
    x=[frac_det(A[:j]+[y]+A[j+1:])/z for j in range(len(A))]
    assert all(sum(c*a[i] for c,a in zip(x,A))==y[i] for i in range(len(y)))
    return x
def h(j,d):return Q(int(j%2==0 and 2<=j<=2*d))
def base_anchors(d,r):
    m=(d+1)//2
    if r==m:return []
    a=Q(1,2);delta=Q(1,4);out=[]
    # level r+1 constrains b indices <=2r+1, free coordinate indices 2r+2..d (one-indexed)
    base=[Q(0)]*d;base[2*r-1]=a
    if d==2*r+1:return [base]
    for j in range(2*r+1,d):
        z=base.copy();z[j]+=delta;out.append(z)
    for j in range(2*r+1,d):
        z=base.copy();z[j]-=delta;out.append(z)
    return out
def perturb(d,r,A):
    rng=random.Random(9001+d*100+r)
    return [[x+Q(rng.randint(-99,99),10**6) for x in a] for a in A]
def cone_rows(d,r,A):
    q=2*r-1;free=d-q
    B0=[h(j,d) if j<=q else Q(0) for j in range(1,d+1)]
    rows=[[Q(1)]+[Q(0)]*free]
    lead=[h(2*r,d)-dot(B0,[Q(int(j==2*r)) for j in range(1,d+1)])]+[Q(-int(j==2*r)) for j in range(q+1,d+1)]
    # v_(d+1)=0 for moment curve.
    rows.append(lead)
    for a in A:
        rows.append([dot(a,a)-dot(B0,a)]+[-x for x in a[q:]])
    return rows,B0
def exact_cone_cert(d,r,A):
    m=(d+1)//2;R,b=cone_rows(d,r,A)
    x=[Q(1)]+[Q(0)]*(d-(2*r-1))
    strict=[dot(row,x) for row in R];assert all(z>0 for z in strict)
    out=dict(strict_b=list(map(str,b)),strict_margins=list(map(str,strict)))
    if r<m:
        S,b0=cone_rows(d,r+1,A);free=d-(2*(r+1)-1);Arow=S[2:]
        if free==0:
            assert len(Arow)==1 and Arow[0][0]<0
            weights=[Q(1)]
        else:
            assert len(Arow)==2*free
            # positive weights on all anchor normals with zero spatial sum.
            plus=[x[1:] for x in Arow[:free]]
            minus=[x[1:] for x in Arow[free:]]
            rhs=[-sum(a[j] for a in minus) for j in range(free)]
            weights=solve_columns(plus,rhs)+[Q(1)]*free
            assert all(x>0 for x in weights)
            assert all(sum(l*a[j] for l,a in zip(weights,Arow))==0 for j in range(1,free+1))
            assert frac_det(plus)!=0
        y=sum(l*a[0] for l,a in zip(weights,Arow));assert y<0
        # Include rho row with weight -y, anchor combination vanishes; span from plus coords and rho.
        assert all(-y*S[0][j]+sum(l*a[j] for l,a in zip(weights,Arow))==0 for j in range(free+1))
        out['trivial_next']=dict(anchor_positive_weights=list(map(str,weights)),rho_positive_weight=str(-y),free=free,spatial_span=True)
    # generic normals checks (may be many, use full-dimension subsets).
    # Cases where row count < dimension: check rank by some minor.
    gps=[]
    for t in range(1,m+1):
        rows,_=cone_rows(d,t,A);K=len(rows[0]);q=min(K,len(rows));count=0
        for J in combinations(range(len(rows)),q):
            ok=any(frac_det([[rows[i][j] for j in C] for i in J])!=0 for C in combinations(range(K),q))
            assert ok,(d,r,t,J)
            count+=1
        gps.append([t,K,q,count])
    out['generic_normals']=gps
    return out
def runs(x):return (x&~(x<<1)).bit_count()
def direct_traces(P,s):
    n=len(P);d=len(P[0]);Y=[]
    for p in P:
        a=[Q(1)]+p+[dot(p,p)];den=lcm(*(x.denominator for x in a));Y.append([int(x*den) for x in a])
    D={J:sign(det([Y[i][:d+1] for i in J])) for J in combinations(range(n),d+1)}
    L={J:sign(det([Y[i] for i in J])) for J in combinations(range(n),d+2)}
    assert all(D.values()) and all(L.values())
    R=set();vertices=0
    for J,sg in D.items():
        inside=0;fail=False
        for x in range(n):
            if x in J:continue
            sx=sg*L[tuple(sorted(J+(x,)))]*(-1)**sum(j>x for j in J)
            if sx<0:
                if x>=s:fail=True;break
                inside|=1<<x
        if fail:continue
        vertices+=1
        K=[i for i in J if i<s]
        mask=sum(1<<i for i in K);f=mask
        while True:
            R.add(inside|f)
            if f==0:break
            f=(f-1)&mask
    return R,len(D),len(L),vertices
R=[]
for d in [2,4,6,8]:
    m=(d+1)//2
    for r in range(1,m+1):
      for orient in (-1,1,0):
        A0=base_anchors(d,r);A=perturb(d,r,A0)
        cert=exact_cone_cert(d,r,A)
        s=2*r+3
        # rational tiny moment-curve parameters.
        P=[]
        for i in range(1,s+1):
            t=Q(i,100000*(s+1))
            p=[t**j for j in range(1,d+1)]
            p[0]+=orient*t**d
            P.append(p)
        P+=A
        trace,det4,det5,vertices=direct_traces(P,s)
        assert all(x in trace for x in range(1<<s) if runs(x)<=r)
        assert all(runs(x)<=r for x in trace if not (x&1 or x>>(s-1)&1))
        assert all(sum(1<<i for i in range(a,b+1)) in trace for a in range(s) for b in range(a,s))
        if r<m:
            alt=sum(1<<i for i in range(1,s-1,2));assert runs(alt)==r+1 and alt not in trace
        if r==m:
            # positive even top: avoids (01)^(m+1)
            def has_pattern(x):
                z=0
                first=int(orient<0)
                for i in range(s):
                    if ((x>>i)&1)==(z+first)%2:z+=1
                    if z==2*m+2:return True
                return False
            assert trace=={x for x in range(1<<s) if not has_pattern(x)}
            assert len(trace)==sum(comb(s,i) for i in range(d+2))
            full=(1<<s)-1
            B=[0]*(1<<s)
            for x in trace:B[x]=x.bit_count()
            for i in range(s):
                for x in range(1<<s):
                    if x>>i&1:B[x]=max(B[x],B[x^(1<<i)])
            exact=[min(x.bit_count() for x in range(1<<s) if B[full^x]<k) for k in range(1,s+1)]
            def topcap(p,j,K):
                if p==0:return 0
                q,l=divmod(K,min(p,j));return p*q+l
            formula=[next(b for b in range(1,s+1) if s-b<=topcap(b,m,k-1)) for k in range(1,s+1)]
            assert exact==formula
            cert['pure_even_exact_nets']=exact
        R.append(dict(d=d,r=r,orientation=orient,s=s,n=len(P),anchors=[[str(x) for x in a] for a in A],cert=cert,P=[[str(x) for x in p] for p in P],ordinary_anchor_free=len(trace),anchor_free_masks=sorted(trace),original_det=det4,lift_det=det5,anchor_free_vertices=vertices))
        print('PASS',d,r,orient,s,len(P),len(trace),flush=True,file=sys.stderr)
print(json.dumps(R,sort_keys=True,separators=(',',':')))
