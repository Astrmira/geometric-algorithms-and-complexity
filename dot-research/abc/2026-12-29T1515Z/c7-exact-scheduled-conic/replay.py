#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product
from collections import Counter
import json
C=Counter()

def trim(p):
 p=list(map(F,p))
 while len(p)>1 and p[-1]==0:p.pop()
 return p or [F(0)]
def add(p,q):
 return trim([(p[i] if i<len(p) else 0)+(q[i] if i<len(q) else 0) for i in range(max(len(p),len(q)))])
def sc(p,a):return trim([a*x for x in p])
def mul(p,q):
 r=[F(0)]*(len(p)+len(q)-1)
 for i,x in enumerate(p):
    for j,y in enumerate(q):r[i+j]+=x*y
 return trim(r)
def power(p,n):
 r=[F(1)]
 for _ in range(n):r=mul(r,p)
 return r
def evalp(p,x):
 a=F(0)
 for z in reversed(p):a=a*x+z
 return a
def divrem(p,q):
 p=trim(p);q=trim(q);assert any(q)
 r=[F(0)]*max(1,len(p)-len(q)+1)
 while any(p) and len(p)>=len(q):
    k=len(p)-len(q);a=p[-1]/q[-1];r[k]+=a
    p=add(p,sc([0]*k+q,-a))
 return trim(r),trim(p)
def der(p):return trim([i*p[i] for i in range(1,len(p))])
def comp(p,q):
 r=[F(0)]
 for z in reversed(p):r=add(mul(r,q),[z])
 return r
def sturm(p):
 p=trim(p)
 if len(p)==1:return [p]
 s=[p,der(p)]
 while True:
    _,r=divrem(s[-2],s[-1])
    if not any(r):break
    s.append(sc(r,-1))
 return s
def var(s,x):
 v=[p[-1] if x is None else evalp(p,x) for p in s]
 sign=[(a>0)-(a<0) for a in v if a]
 return sum(a!=b for a,b in zip(sign,sign[1:]))
def strict(p,l,r):
 assert evalp(p,l)>0
 if r is not None:assert evalp(p,r)>0
 s=sturm(p)
 assert var(s,l)==var(s,r)
 if r is None:assert p[-1]>0
 C['exact_sturm_quotient_checks']+=1

def run_constraints(W,T,P,M=None):
 n=len(W);out=[]
 for k in range(n-1):
    assert evalp(add(P[W[k]],sc(P[W[k+1]],-1)),T[k])==0
    C['switch_checks']+=1
 for k,a in enumerate(W):
    for b in sorted(set(W)-{a}):
        q=add(P[a],sc(P[b],-1));factors=0
        if k and W[k-1]==b:
            q,rem=divrem(q,[-T[k-1],1]);assert not any(rem)
            factors+=1
        if k+1<n and W[k+1]==b:
            q,rem=divrem(q,[T[k],-1]);assert not any(rem)
            factors+=1
        if k==0:l,r=F(0),None if M is None else F(M)+T[0];q=comp(q,[T[0],-1])
        elif k==n-1:l,r=F(0),None if M is None else F(M)-T[-1];q=comp(q,[T[-1],1])
        else:l,r=T[k-1],T[k]
        strict(q,l,r);out.append((k,b,q,l,r,factors))
        C['designated_factors']+=factors
 return out

def gram_poly(s,t):
 # Each matrix given as (a,b,c) with symmetric off diagonal b.
 for a,b,c in (s,t):
    assert a>=0 and c>=0 and a*c>=b*b
    C['psd_blocks']+=1
 return add([s[0],2*s[1],s[2]],[0,t[0],2*t[1],t[2]])
def bounded_transform(p,l,r):
 q=[F(0)]
 for i,a in enumerate(p):q=add(q,sc(mul(power([l,r],i),power([1,1],3-i)),a))
 return q
def diag_cert(p):
 z=(trim(p)+[F(0)]*4)[:4];assert min(z)>=0
 assert gram_poly((z[0],0,z[2]),(z[1],0,z[3]))==trim(p)
 C['conic_exact_quotients']+=1

def gap(labels,a,b,x=None,leading=False):
 r=[F(0)]*(4*len(labels))
 for d,s in ((a,1),(b,-1)):
    k=4*labels.index(d)
    for j in range(4):
        r[k+j]+=s*(F(int(j==3)) if leading else F(x)**j)
 return r
def vadd(a,b):return [x+y for x,y in zip(a,b)]
def vsc(a,b):return [b*x for x in a]
def rank(A):
 A=[list(map(F,r)) for r in A];k=0
 for i in range(len(A[0])):
    j=next((j for j in range(k,len(A)) if A[j][i]),None)
    if j is None:continue
    A[k],A[j]=A[j],A[k];z=A[k][i];A[k]=[a/z for a in A[k]]
    for j in range(k+1,len(A)):
        z=A[j][i];A[j]=[a-z*b for a,b in zip(A[j],A[k])]
    k+=1
    if k==len(A):break
 return k

# Positive common-tail bank: cubic infinity evaluations cancel in each pair.
W='ABACA';T=list(map(F,range(1,5)));P={'A':[0],'B':[-2,3,-1],'C':[-12,7,-1]}
Q=run_constraints(W,T,P)
for b in 'BC':
 L=gap('ABC',b,'A',leading=True);R=gap('ABC','A',b,leading=True)
 assert not any(vadd(L,R));C['leading_only_cancellations']+=1
for k,b,p,l,r,factors in Q:
 if r is None:
    assert 3-factors==len(p) and p[-1]>0
    C['tail_degree_prunes']+=1
 # Common positive scale 100 is deliberately excessive.
 U=add(sc(p,100),[-1])
 if r is not None:U=bounded_transform(U,l,r)
 diag_cert(U)

# Explicit strictly feasible two-label bank with negative tail coefficient.
W='AB';T=[F(0)];P={'A':[0],'B':[0,11,-20,10]}
Q=run_constraints(W,T,P)
for k,b,p,l,r,_ in Q:
 assert r is None
 U=add(sc(p,2),[-1])
 assert len(U)==3
 # U=20(x±1)^2+1, exact PSD with determinant20.
 s=(U[0],U[1]/2,U[2]);t=(0,0,0)
 assert gram_poly(s,t)==U;C['conic_exact_quotients']+=1
 if k==1:assert p[1]<0;C['negative_coefficient_positive_tail']+=1

# Bounded polynomial positive though transformed coefficient is negative.
p=[F(1,4)+F(1,100),-1,1];l,r=F(0),F(1)
strict(p,l,r)
assert min(bounded_transform(p,l,r))<0
# (1-x)Q(x)+xQ(x), Q(x)=(x-1/2)^2+.01.
A=(p[0],F(-1,2),F(1));B=A
assert A[0]*A[2]-A[1]**2>0
assert add(mul([1,-1],gram_poly(A,(0,0,0))),mul([0,1],gram_poly(B,(0,0,0))))==trim(p)
C['negative_bernstein_positive_interval']+=1

# Common-tail CABABC: arbitrarily large finite truncations admit exact banks.
W='CABABC';T=list(map(F,range(1,6)))
for M in (6,8,20,100,10**3,10**10,10**30,10**80):
 lam=F(1,2*(M+2)**2)
 A=mul([-1,1],[5-F(3,2)*lam,-1]);B=add(A,sc(mul(mul([-2,1],[-3,1]),[-4,1]),lam))
 assert B==mul([5,-1],add([-1,1],sc(add(power([-2,1],2),[F(1,2)]),-lam)))
 run_constraints(W,T,{'C':[0],'A':A,'B':B},M)
 assert B[-1]>0 and len(B)==4;C['finite_truncations']+=1
 # Actual B eventually positive, proving these particular banks fail whole-axis.
 x=F(10)/lam
 assert evalp(B,x)>0;C['beyond_truncation_failures']+=1
R=[gap('ABC',a,b,t) for a,b,t in zip(W,W[1:],T)]
finite=vsc(gap('ABC','B','A',F(5,2)),4) # divide by (x-2)(3-x)=1/4.
inf1=gap('ABC','A','C',leading=True);inf2=gap('ABC','C','B',leading=True)
D=vadd(finite,vsc(vadd(inf1,inf2),F(3,2)))
assert rank(R+[D])==rank(R);C['finite_infinity_dual_certificates']+=1

# Literal monograph W13 unit-time finite-gap certificate.
W='ABACDADBEBCED';T=list(map(F,range(1,13)));labels='ABCDE'
R=[gap(labels,a,b,t) for a,b,t in zip(W,W[1:],T)]
G=[gap(labels,a,b,F(t)) for a,b,t in [('B','C',7),('B','E',10),('C','A',4),('C','D',11),('D','C',6)]]
wt=[210,648,950,174,287]
co=[88,135,-340,300,780,217,-42,-108,-432,445,432,108]
lhs=[sum(w*r[j] for w,r in zip(wt,G)) for j in range(20)]
rhs=[sum(w*r[j] for w,r in zip(co,R)) for j in range(20)]
assert lhs==rhs
assert rank(R)==12 and rank(R+G)==16
# Each gap is at an actual maximizing run endpoint, with nonzero quotient factor 1.
for a,b,t in [('B','C',7),('B','E',10),('C','A',4),('C','D',11),('D','C',6)]:
 k=t-1 if W[t-1]==a else t
 assert W[k]==a;f=F(1)
 if k and W[k-1]==b:f*=t-T[k-1]
 if k+1<len(W) and W[k+1]==b:f*=T[k]-t
 assert f==1;C['literal_finite_evals']+=1
C['finite_only_dual_certificates']+=1
print(json.dumps(C,indent=2))
