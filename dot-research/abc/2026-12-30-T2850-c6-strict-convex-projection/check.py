from fractions import Fraction as F
from itertools import combinations,product
from math import lcm,ceil
import json
def det(A):
    M=[list(r) for r in A];N=len(M);p=1;sgn=1
    for k in range(N-1):
        j=next((j for j in range(k,N) if M[j][k]),None)
        if j is None:return 0
        if j!=k:M[k],M[j]=M[j],M[k];sgn=-sgn
        x=M[k][k]
        for i in range(k+1,N):
            for j in range(k+1,N):
                v=M[i][j]*x-M[i][k]*M[k][j];assert v%p==0
                M[i][j]=v//p
        p=x
        for i in range(k+1,N):M[i][k]=0
    return sgn*M[-1][-1]
def intlift(P):
    D=lcm(*(v.denominator for p in P for v in p));X=[tuple(int(v*D) for v in p) for p in P]
    L=[(1,*p,sum(v*v for v in p)) for p in X];return D,L
def det3(A):
    a,b,c=A
    return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def cofactor(rows):
    from math import gcd
    p=rows[0];A=[tuple(row[i]-p[i] for i in range(1,4)) for row in rows[1:]]
    y=[p[4]-row[4] for row in rows[1:]];d=det3(A);assert d
    c=[det3([tuple(y[i] if k==j else A[i][k] for k in range(3)) for i in range(3)]) for j in range(3)]
    n=(-d*p[4]-sum(x*y for x,y in zip(c,p[1:4])),*c,d)
    if n[4]<0:n=tuple(-x for x in n)
    g=gcd(*n);n=tuple(x//g for x in n)
    assert all(sum(x*y for x,y in zip(n,row))==0 for row in rows)
    return n
def verify(P,facets,slopes):
    D,L=intlift(P);N=len(P);assert len(set(P))==N;maxR=F(0);tests=0
    maxD=max(sum(abs(x) for x in p) for p in P)
    for f in facets:
        n=cofactor([L[i] for i in f])
        for k,row in enumerate(L):
            if k in f:continue
            assert sum(x*y for x,y in zip(n,row))>0;tests+=1
        # n=(constant, linear xyz, squared) in integer coordinate units
        # Any sphere radius <= sum(abs(center))+sum(abs(contact)).
        csum=sum(F(abs(x),2*n[4]*D) for x in n[1:4]);maxR=max(maxR,csum+maxD)
    lower=0
    for i,(p,m) in enumerate(zip(L,slopes)):
        den=lcm(*(x.denominator for x in m));a,b=[int(x*den) for x in m]
        for j,q in enumerate(L):
            if i==j:continue
            assert a*(p[1]-q[1])+b*(p[2]-q[2])>0;lower+=1
    return dict(vertices=N,designated=len(facets),outsider_power_tests=tests,projection_support_tests=lower,integer_denominator_bits=D.bit_length(),radius_bound_bits=ceil(maxR).bit_length()),maxR,maxD
def vadd(a,b):return tuple(x+y for x,y in zip(a,b))
def vmul(a,s):return tuple(x*s for x in a)
def build(k,m,M=32):
    levels=[(h-d,h) for h in range(k,1,-1) for d in range(1,h)]
    Q=[F(M**(12*(k-b))) for b in range(1,k+1)]
    B=[(F(16*k*k,q),1/q**2) for q in Q]
    T=[Q[h-1]*(h-a)**2/F(16*k*k) for a,h in levels]
    leaves=[]
    for path in product(range(m),repeat=len(levels)):
        x=F(0);Y=(F(0),F(0));V=(F(0),F(0))
        for j,(t,dig) in enumerate(zip(T,path)):
            s=F(1,M**(200*j));u=1+F(dig,m*M**10)
            f=(2*u**3/(3*t),u**4/(6*t*t));der=(2*u*u/t,2*u**3/(3*t*t))
            x+=s*u;Y=vadd(vadd(Y,vmul(V,s*u)),vmul(f,s*s));V=vadd(V,vmul(der,s))
        leaves.append((x,Y,V,path))
    tangent_checks=0
    for i,(x,Y,V,pa) in enumerate(leaves):
        for j,(xx,YY,VV,pb) in enumerate(leaves):
            if i==j:continue
            assert YY[0]-Y[0]-(xx-x)*V[0]>0;tangent_checks+=1
    sec=[B[b+1][0]-B[b][0] for b in range(k-1)];assert all(a<b for a,b in zip(sec,sec[1:]))
    slopes=[sec[0]-1]+[(a+b)/2 for a,b in zip(sec,sec[1:])]+[sec[-1]+1]
    # λ smaller than all first-level through last-level separation scales.
    lam=F(1,2**(2048*len(levels)))
    P=[];N=[]
    for x,Y,V,pa in leaves:
        for b in range(1,k+1):
            Z=vadd(vadd(Y,vmul(V,lam*b)),vmul(B[b-1],lam**2))
            P.append((x+lam*b,lam**2*Z[0],lam**2*Z[1]))
            N.append(((lam**2)*(V[0]+lam*slopes[b-1]),-F(1)))
    facets=[]
    for i,j in combinations(range(len(leaves)),2):
        p1,p2=leaves[i][-1],leaves[j][-1];s=next(h for h in range(len(levels)) if p1[h]!=p2[h])
        a,b=levels[s];facets.append((i*k+a-1,i*k+b-1,j*k+a-1,j*k+b-1))
    return P,facets,N,tangent_checks
def copies(P,facets,slopes,q,baseR,baseD):
    M=F(ceil((baseR+baseD+1)*10000*q*q))
    X=[];N=[];F2=[];U=[]
    for j in range(q):
        s=F(j+1,10*q);c=(1-s*s)/(1+s*s);d=2*s/(1+s*s);u=(d,-c);U.append(u)
        def rot(x,y):return (c*x-d*y,d*x+c*y)
        X += [(*vadd(rot(x,y),vmul(u,M)),z) for x,y,z in P]
        N += [rot(*v) for v in slopes]
        F2 += [tuple(j*len(P)+i for i in f) for f in facets]
    return X,F2,N,M
if __name__=='__main__':
    for k,m,q in [(3,2,3),(3,3,1)]:
        P,faces,N,t=build(k,m)
        z,R,D=verify(P,faces,N)
        print(json.dumps(dict(kind='base',k=k,branch=m,macro_tangent_checks=t,**z)),flush=True)
        if q>1:
            X,F2,N2,S=copies(P,faces,N,q,R,D)
            zz,_,_=verify(X,F2,N2)
            print(json.dumps(dict(kind='copies',k=k,branch=m,copies=q,macro_radius_bits=S.numerator.bit_length(),**zz)),flush=True)
            n=len(X)-7
            F3=[f for f in F2 if all(i<n for i in f)]
            zz,_,_=verify(X[:n],F3,N2[:n])
            print(json.dumps(dict(kind='deletion',k=k,branch=m,copies=q,**zz)),flush=True)
