"""Actual signed degree-five main-star module rank and exact parity-resolved DP."""
from fractions import Fraction as F
from itertools import combinations
from collections import defaultdict,Counter
import json
def run(r,L):
    t=r*L;w=F(1,9)
    stars=[];other=[];roots=[]
    for j in range(t):
        g=j//L; q=j%L
        S=6*t+g*L+(L-1-q)
        occ=[(6*j+1,1),(6*j+2,-1),(6*j+3,-1),(6*j+4,1),(S,-1)]
        roots.append(occ)
        for (a,sa),(b,sb) in combinations(occ,2):stars.append((min(a,b),max(a,b),j,sa*sb))
        for a,b in [(6*j,6*j+1),(6*j+4,6*j+5)]:
            k=t+len(other);other.append((a,b,k,1));roots.append([(a,1),(b,1)])
        if j+1<t:
            a,b=6*j+5,6*(j+1);k=t+len(other);other.append((a,b,k,1));roots.append([(a,1),(b,1)])
    row_n=7*t
    cnt=Counter(a for occ in roots for a,s in occ)
    for a in range(row_n):
        for _ in range(3-cnt[a]):roots.append([(a,1)])
    assert all(sum(a==i for rs in roots for a,s in rs)==3 for i in range(row_n))
    assert len(roots)==14*t+1
    E=stars+other
    def cross(x,y):
        a,b,_,_=x;c,d,_,_=y
        return a<c<b<d or c<a<d<b
    def bit(i,j):
        a,b,v,_=E[i];c,d,w,_=E[j]
        return int(v!=w and len({a,b,c,d})==4 and cross(E[i],E[j]))
    M=[sum(bit(i,j)<<j for j in range(len(E))) for i in range(len(E))]
    basis={}
    for row in M:
        while row:
            k=row.bit_length()-1
            if k in basis:row^=basis[k]
            else:basis[k]=row;break
    assert len(basis)==r
    def local(left,right):
        nu=[F(1) if x else 1+w for x in [left,right]]
        p=[1/(3*x) for x in nu]
        up=(1+p[0])*(1+p[1])*F(2,3)**2
        um=(1-p[0])*(1-p[1])*F(4,3)**2
        A=nu[0]*nu[1]*(up+um)/2
        B=nu[0]*nu[1]*(um-up)/6
        assert A>0 and B>=0
        return A,B
    assert (local(0,0)[0]-local(0,0)[1])/(sum(local(0,0)))==F(178,187)
    dp={(0,0):F(1)}
    for j in range(t):
        out=defaultdict(F)
        for (left,mask),v in dp.items():
            for right in ([0,1] if j+1<t else [0]):
                A,B=local(left,right)
                conn=w if right else 1
                out[(right,mask)]+=v*conn*A
                out[(right,mask^(1<<(j//L)))]+=v*conn*B
        dp=out
    h=[dp[(0,i)] for i in range(1<<r)]
    H=sum(h);V=(1<<r)*sum(x*x for x in h)/H**2
    alpha=F(178,187)**2;beta=alpha*(1+F(1,10)*(alpha**-2-1))**2
    assert V<=(1+beta**L)**r and beta<F(96,100)
    assert all(x>0 for x in h)
    return dict(r=r,L=L,actual_rows=row_n,actual_variables=len(roots),actual_pair_edges=len(E),rank=len(basis),allpositive_class_sums=True,relative_second_moment=float(V),upper=float((1+beta**L)**r),beta=float(beta))
for r,L in [(2,2),(4,3),(6,5)]:print(json.dumps(run(r,L)))
