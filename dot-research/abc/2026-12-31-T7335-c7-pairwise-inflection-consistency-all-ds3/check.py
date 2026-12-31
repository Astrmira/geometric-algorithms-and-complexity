#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations
import random,json

def admiss(w,a,pos,n):
    for b in range(n):
        if a==b:continue
        P=[v for k,v in enumerate(w[:pos]+[a]+w[pos:]) if v in (a,b)]
        if sum(k==0 or v!=P[k-1] for k,v in enumerate(P))>4:return False
    return True

def make(n,R):
    w=list(range(n));R.shuffle(w)
    for _ in range(n*20):
        a=R.randrange(n);j=R.randrange(len(w)+1)
        if (j and w[j-1]==a) or (j<len(w) and w[j]==a):continue
        if admiss(w,a,j,n):w.insert(j,a)
    d={}
    return [d.setdefault(x,len(d)) for x in w]

def check(w):
    n=len(set(w));ell=len(w);t=[F(8**i) for i in range(ell)]
    last=[max(j for j,x in enumerate(w) if x==i) for i in range(n)]
    z=[t[L]/2 for L in last];rho=F(1,100*8**ell)
    A=[F(0)];B=[F(0)]
    for i in range(n-1):
        A.append(A[-1]+rho**i);B.append(B[-1]-3*rho**i*z[i])
    counts=[0]*3;signs=0;diffs=0
    for i,j in combinations(range(n),2):
        W=[]
        for k,x in enumerate(w):
            if x not in (i,j):continue
            if W and W[-1][0]==x:W[-1][2]=k
            else:W.append([x,k,k])
        assert len(W) in (2,3,4) and W[0][0]==i
        counts[len(W)-2]+=1
        D=A[j]-A[i]; tau=-(B[j]-B[i])/(3*D);assert D>0 and abs(tau-z[i])<F(1,100)
        l=[t[W[k][2]] for k in range(len(W)-1)]
        u=[t[W[k+1][1]] for k in range(len(W)-1)]
        if len(W)==4:
            h=(3*tau-sum(l))/sum(b-a for a,b in zip(l,u))
            assert 0<h<1
            r=[a+h*(b-a) for a,b in zip(l,u)]
            assert r[0]<r[1]<r[2]
        elif len(W)==3:
            # Strictly near lower endpoints, using one explicit rational interpolation.
            target=t[last[i]]/3
            h=min(F(1,2),(target-sum(l))/(2*sum(b-a for a,b in zip(l,u))))
            assert 0<h<1
            r=[a+h*(b-a) for a,b in zip(l,u)]
            r.append(3*tau-sum(r));assert r[1]<r[2] and r[2]>t[last[i]]
        else:
            r=[(l[0]+u[0])/2];a=(3*tau-r[0])/2
        assert all(g<x<h for g,x,h in zip(l,r,u))
        if len(W)>2:
            assert -D*sum(r)==B[j]-B[i]
            def val(x):return D*(x-r[0])*(x-r[1])*(x-r[2])
        else:
            assert -D*(r[0]+2*a)==B[j]-B[i]
            def val(x):return D*(x-r[0])*((x-a)**2+1)
        for k,x in enumerate(w):
            if x in (i,j):
                assert (1 if x==j else -1)*val(t[k])>0;signs+=1
        diffs+=1
    return dict(labels=n,length=ell,pair_differences=diffs,strict_signs=signs,AB=counts[0],ABA=counts[1],ABAB=counts[2])

R=random.Random(351);out=[]
for n in (2,3,4,5,6,7,8,10,12,16,20):
    sums={}
    for _ in range(30):
        w=make(n,R);r=check(w)
        for k,v in r.items():sums[k]=sums.get(k,0)+v
    print(json.dumps(dict(n=n,banks=30,totals=sums),sort_keys=True))
