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


import random
r=random.Random(303082)
def moments(nodes,weights):
 return [sum(w*x**i for w,x in zip(weights,nodes)) for i in range(4)]
def matrices(m):
 a,b,c,d=m
 return [(b,c,d),(a-b,b-c,c-d)]
def psd(A):
 a,b,c=A
 return a>=0 and c>=0 and a*c>=b*b
def negative_vector(A):
 a,b,c=A
 if a<0:return (1,0)
 if c<0:return (0,1)
 if a>0:
    assert a*c<b*b;return (-b,a)
 assert b!=0
 return (-(c+1)/(2*b),1)
def ctrl(m):
 A=matrices(m)
 if not all(psd(x) for x in A):
    i=next(i for i,x in enumerate(A) if not psd(x))
    v=negative_vector(A[i]);a,b,c=A[i]
    val=a*v[0]**2+2*b*v[0]*v[1]+c*v[1]**2
    assert val<0
    # Explicit violating polynomial, nonnegative on [0,1].
    p=mul([0,1] if i==0 else [1,-1],power(v,2))
    assert sum(x*y for x,y in zip(m,p))==val
    C['explicit_invalid_block_witnesses']+=1
    return
 C['admissible_blocks']+=1
 m0,m1,m2,m3=m
 assert 0<=m3<=m2<=m1<=m0
 if not m0:
    assert not any(m);C['zero_mass']+=1;return
 D=m0*m2-m1*m1
 assert D>=0
 if D==0:
    mu=m1/m0;assert 0<=mu<=1 and moments([mu],[m0])==m
    C['single_atom_blocks']+=1;return
 # g(u)=u^2-S*u+P, solve orthogonality equations.
 S=(m0*m3-m1*m2)/D;P=(m1*m3-m2*m2)/D
 assert m2-S*m1+P*m0==0 and m3-S*m2+P*m1==0
 assert S*S-4*P>0 and 0<=S<=2 and P>=0 and 1-S+P>=0
 mu=m1/m0
 assert mu*mu-S*mu+P<0 # mean strictly between the two distinct roots
 C['two_atom_quadratures']+=1

for k in range(1,5):
 for trial in range(100):
    N=[F(r.randrange(0,18),17) for _ in range(k)]
    W=[F(r.randrange(1,20),19) for _ in N]
    m=moments(N,W);assert all(psd(x) for x in matrices(m));ctrl(m)
    C['literal_distributions']+=1
for k in range(16):
 for l in range(16):
    for j in range(16):
        ctrl([F(1),F(k,15),F(l,15),F(j,15)])
ctrl([F(0)]*4)

# CABABC moment form: three atoms with masses normalized by sum = 4.
W='CABABC';T=list(map(F,range(1,6)))
m=[moments([F(1,2)],[F(1,4)]),moments([F(1)],[F(3,8)]),moments([F(1)],[F(3,8)])]
assert sum(x[0] for x in m)==1
assert m[0][0]-m[0][1]>0 and all(x[0]==x[1] for x in m[1:])
for x in m:ctrl(x)
# On switch E, compare finite quotient at u=1/2 plus infinity evaluations.
finite=vsc(gap('ABC','B','A',F(5,2)),4)
inf1=gap('ABC','A','C',leading=True);inf2=gap('ABC','C','B',leading=True)
D=vadd(vsc(finite,m[0][0]),vadd(vsc(inf1,m[1][0]),vsc(inf2,m[2][0])))
R=[gap('ABC',a,b,t) for a,b,t in zip(W,W[1:],T)]
assert rank(R+[D])==rank(R)
C['moment_converted_duals']+=1

# Monograph finite schedule dual converts at u=0/1, both are finite bounded endpoints.
W='ABACDADBEBCED';T=list(map(F,range(1,13)))
data=[('B','C',7),('B','E',10),('C','A',4),('C','D',11),('D','C',6)]
wt=[210,648,950,174,287];m=[]
for (a,b,t),h in zip(data,wt):
 k=t-1 if W[t-1]==a else t
 assert 0<k<len(W)-1
 u=(F(t)-T[k-1])/(T[k]-T[k-1]);assert u in (0,1)
 x=moments([u],[F(h,sum(wt))]);ctrl(x);m.append(x)
assert sum(x[0] for x in m)==1
G=[gap('ABCDE',a,b,F(t)) for a,b,t in data]
D=[sum(x[0]*g[j] for x,g in zip(m,G)) for j in range(20)]
R=[gap('ABCDE',a,b,t) for a,b,t in zip(W,W[1:],T)]
assert rank(R+[D])==rank(R)
C['moment_converted_duals']+=1

# Rational common-tail bank before and after forced cubic degree drops.
W='ABACA';T=list(map(F,range(1,5)));P={'A':[0],'B':[-2,3,-1],'C':[-12,7,-1]}
for b in 'BC':
 L=gap('ABC',b,'A',leading=True);R=gap('ABC','A',b,leading=True)
 assert not any(vadd(L,R));C['rational_tail_lp_relations']+=1
Q=run_constraints(W,T,P)
for k,b,p,l,r,factors in Q:
 if r is None:
    assert len(p)==3-factors and p[-1]>0
    C['strict_after_tail_reduction']+=1
print(json.dumps(C,indent=2))
