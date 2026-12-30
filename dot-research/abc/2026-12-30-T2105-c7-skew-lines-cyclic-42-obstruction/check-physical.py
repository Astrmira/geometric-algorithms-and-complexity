#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations
from random import Random
import json,math
from collections import Counter

def add(a,b):return tuple(x+y for x,y in zip(a,b))
def mul(q,a):return tuple(q*x for x in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(A):
    n=len(A)
    if n==1:return A[0][0]
    return sum((-1)**j*A[0][j]*det([row[:j]+row[j+1:]for row in A[1:]])for j in range(n))
def solve(A,b):
    d=det(A);assert d;out=[]
    for j in range(len(A)):
        B=[row[:]for row in A]
        for i in range(len(A)):B[i][j]=b[i]
        out.append(det(B)/d)
    return out

def check(seed):
    rng=Random(seed)
    # Arbitrary skew physical lines obtained by an invertible rational affine map.
    while True:
        M=[[F(rng.randrange(-8,9),7)for _ in range(3)]for _ in range(3)]
        if det(M):break
    shift=tuple(F(rng.randrange(-8,9),5)for _ in range(3))
    def T(v):return add(tuple(dot(r,v)for r in M),shift)
    aa=sorted(rng.sample(range(-25,26),7));bb=sorted(rng.sample(range(-25,26),7))
    A=[T((F(t),F(0),F(0)))for t in aa];B=[T((F(0),F(t),F(1)))for t in bb]
    assert det([[1,*A[0]],[1,*A[-1]],[1,*B[0]],[1,*B[-1]]])!=0
    st=Counter()
    for k in range(7):
        # All generic weight signs and gap positions are covered by varying q
        # and the two projected parameter values independently.
        q=F(rng.choice([-5,-3,-1,1,2,3,5]),4)
        if q==1:q=F(7,4)
        ap=F(2*rng.randrange(-30,31)+1,2);bp=F(2*rng.randrange(-30,31)+1,2)
        C=add(mul(q,T((ap,F(0),F(0)))),mul(1-q,T((F(0),bp,F(1)))))
        # Independently invert the four augmented endpoint columns.
        E=list(zip((F(1),*A[0]),(F(1),*A[-1]),(F(1),*B[0]),(F(1),*B[-1])))
        coeff=solve([list(r)for r in E],[F(1),*C])
        assert coeff[0]+coeff[1]==q and coeff[2]+coeff[3]==1-q
        assert (coeff[0]*aa[0]+coeff[1]*aa[-1])/q==ap
        assert (coeff[2]*bb[0]+coeff[3]*bb[-1])/(1-q)==bp
        st["homogeneous_decompositions"]+=1
        pa=sum(t<ap for t in aa);pb=sum(t<bp for t in bb)
        def eligible(vals,star,w,i,j):
            # Direct two-point coefficient signs.
            a,c=vals[i],vals[j]
            x=w*F(c-star,c-a);y=w*F(star-a,c-a)
            mode=((i<sum(v<star for v in vals))==(j<sum(v<star for v in vals))) and \
                 ((j>i)==((i<sum(v<star for v in vals)) if w>0 else (i>=sum(v<star for v in vals))))
            assert mode==(x<0<y)
            st["chain_sign_equivalences"]+=1
            return x,y if mode else F(0)
        for i in range(7):
            j=(2*k-i)%7
            for ip in range(7):
                if ip==i:continue
                a,b=eligible(aa,ap,q,i,ip)
                for jp in range(7):
                    if jp==j:continue
                    c,d=eligible(bb,bp,1-q,j,jp)
                    if not(a<0<b and c<0<d):continue
                    assert a+b+c+d==1
                    L=add(C,add(mul(-a,A[i]),mul(-c,B[j])))
                    R=add(mul(b,A[ip]),mul(d,B[jp]));assert L==R
                    assert b+d==1-a-c>0
                    point=mul(1/(b+d),L)
                    assert point==add(mul(b/(b+d),A[ip]),mul(d/(b+d),B[jp]))
                    st["strict_convex_intersections"]+=1
                    if (ip+jp)%7!=(2*k)%7:
                        st["disjoint_latin_conflicts"]+=1
    return dict(st)
if __name__=="__main__":
    st=Counter()
    for seed in range(80):st.update(check(9821+37*seed))
    print(json.dumps(dict(st),indent=2,sort_keys=True))
