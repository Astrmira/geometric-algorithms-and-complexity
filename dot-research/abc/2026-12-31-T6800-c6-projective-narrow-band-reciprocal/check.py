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
def bank(k):
    A,Q,pairs,T=oldstock(k); H=len(pairs)
    eps=min(T)/512
    pj=[t/(eps+t) for t in T]
    xi=min(T)/1024
    ntry=0
    while True:
        ntry+=1
        u=[F(1,8)-xi/(2*t) for t in T]
        v=[p/2-F(1,8) for p in pj]
        if min(u)<=0 or max(u)>=min(v):ok=False
        else:
            ok=True
            for i in range(H):
                for j in range(H):
                    p=2*(u[i]+v[j])
                    ta=eps*p/(1-p)
                    tb=xi*p/(pj[j]*(pj[j]-p))
                    if not (ta>0 and tb>0 and residual_ok(Q,A,pairs[j],ta) and residual_ok(Q,A,pairs[i],tb)):
                        ok=False;break
                if not ok:break
        if ok:break
        xi/=2
    assert len(set(u+v))==2*H
    s=u+v
    tr=[(eps,F(1))]*H+[(xi/(p*p),1/p) for p in pj]
    Bs=[]
    for z,(a,d) in zip(s,tr):
        local=[]
        for b in range(k):
            x=b+1; e=1/Q[b]
            L=-2*d*x*x-A*a*e
            C=d*d*x*x+A*a*d*e+a*a*e*e
            Y2=-2*C/z;Y1=z*z*Y2-L
            local.append((Y1,Y2))
        Bs.append(local)
    target=[]
    for i in range(H):
        for j in range(H):
            target.append(tuple(sorted([i*k+a for a in pairs[j]]+[(H+j)*k+a for a in pairs[i]])))
    assert len(set(target))==H*H
    for exponent in range(32,8193,32):
        lam=F(1,2**exponent); P=[]
        for z,B in zip(s,Bs):
            for b,(y,w) in enumerate(B,1):
                X=z*z+lam*b
                Y=z**3+lam*b*F(3,2)*z+lam*lam*y
                Z=z+lam*b/(2*z)+lam*lam*w
                P.append((X,lam*lam*Y,lam*lam*Z))
        if len(set(P))!=len(P):continue
        rows=[homogenize(p) for p in P]
        checks=0;ok=True
        for I in target:
            c=cf([rows[i] for i in I])
            if not c[4]:ok=False;break
            for i in range(len(P)):
                val=dot(c,rows[i])
                if i in I:
                    if val!=0:ok=False;break
                elif val*c[4]<=0:ok=False;break
                else:checks+=1
            if not ok:break
        if ok:break
    else:raise RuntimeError('scale failure')
    # Measure actual macro distances in ordinary R^3 before point stereography.
    centers=[(z*z,lam*lam*z**3,lam*lam*z) for z in s]
    ds=[sum((x-y)**2 for x,y in zip(centers[i],centers[H+j])) for i in range(H) for j in range(H)]
    assert max(ds)*10000<min(ds)*10201 # distance ratio < 1.01
    # Exact spherical stock (stereographic); same support by positive row transform.
    # Its dot-product distance test avoids constructing large sphere coefficients.
    S=[]
    for p in centers:
        norm=sum(x*x for x in p);S.append(tuple(2*x/(1+norm) for x in p)+((norm-1)/(1+norm),))
    ds2=[sum((x-y)**2 for x,y in zip(S[i],S[H+j])) for i in range(H) for j in range(H)]
    assert max(ds2)*10000<min(ds2)*10201
    for i in range(2*H):
        inv=set()
        for t in target:
            p=[z%k for z in t if z//k==i]
            if p:assert len(p)==2;inv.add(tuple(p))
        assert inv==set(pairs)
    return dict(k=k,macros=2*H,vertices=len(P),facets=len(target),outer_checks=checks,
                xi_halvings=ntry-1,lambda_exponent=exponent,macro_distance_ratio_lt="101/100",
                stereo_macro_distance_ratio_lt="101/100",pairs_per_macro=H)
for k in (3,4,5,6):
    print(json.dumps(bank(k),sort_keys=True),flush=True)
