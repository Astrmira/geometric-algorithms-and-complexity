from fractions import Fraction as F
from itertools import combinations
from random import Random
from collections import Counter
from math import lcm
import json
C=Counter();rng=Random(932919)
def h(b,z):return b*b*(z-b)**2
def rem(a,c,b,z):return (c-a)*h(b,z)-(c-b)*h(a,z)-(b-a)*h(c,z)
def edges(B,z):
 return {(i,j) for i,j in combinations(range(len(B)),2) if all(rem(B[i],B[j],b,z)>0 for k,b in enumerate(B) if k not in (i,j))}
def bareiss(A):
 A=[list(r) for r in A];n=len(A);sg=1;last=1
 for i in range(n-1):
    if not A[i][i]:
        j=next((j for j in range(i+1,n) if A[j][i]),None)
        if j is None:return 0
        A[i],A[j]=A[j],A[i];sg=-sg
    p=A[i][i]
    for j in range(i+1,n):
        for k in range(i+1,n):
            q=A[j][k]*p-A[j][i]*A[i][k]
            z,r=divmod(q,last);assert r==0;A[j][k]=z
        A[j][i]=0
    last=p
 return sg*A[-1][-1]
def facets(P):
 # Per-column scaling to integer affine coordinates preserves all supporting signs.
 ds=[lcm(*(q[j].denominator for q in P)) for j in range(4)]
 Z=[(1,)+tuple(int(a*d) for a,d in zip(p,ds)) for p in P]
 Fs=set();n=len(P)
 for I in combinations(range(n),4):
    A=[Z[i] for i in I]
    w=[(-1)**j*bareiss([r[:j]+r[j+1:] for r in A]) for j in range(5)]
    if not any(w):continue
    s=0;contact=[]
    for i,r in enumerate(Z):
        v=sum(a*b for a,b in zip(w,r))
        if v:
            t=1 if v>0 else -1
            if s and s!=t:break
            s=t
        else:contact.append(i)
    else:
        assert s
        Fs.add(tuple(contact))
    C['affine_quadruple_support_tests']+=1
 return Fs
def local_pars(B,U):
 P=[]
 for i,u in enumerate(U):
    a,c=rng.sample(B,2);z=F(4**B.index(a)+4**B.index(c))**2
    alpha=F(rng.choice([-1,1])*rng.randrange(1,15),rng.randrange(1,7))
    beta=z-alpha*U[rng.randrange(len(U))]+F(rng.randrange(-11,12),13)
    while any(rem(B[a],B[c],B[b],alpha*v+beta)==0 for v in U if v!=u for a,b,c in combinations(range(len(B)),3)):
        beta+=F(1,37)
    P.append((alpha,beta))
 return P
def construct(B,U,P,delta):
 lam=delta**4;out=[];tags=[]
 for i,(u,(alpha,beta)) in enumerate(zip(U,P)):
    for j,b in enumerate(B):
        B1=(4*u*b*b-2*b*b*(beta-b)/alpha)/3
        B2=(b*b*(beta-b)**2/alpha**2-u*u*b*b+3*u*B1)/6
        X=u+lam*b;z1=2*u**3/3+lam*b*2*u*u+lam*lam*B1;z2=u**4/6+lam*b*2*u**3/3+lam*lam*B2
        out.append((X,z1,z2,X*X+lam**4*(z1*z1+z2*z2)));tags.append((i,j))
    for t in [u-delta,u+delta]:
        z1=2*t**3/3;z2=t**4/6
        out.append((t,z1,z2,t*t+lam**4*(z1*z1+z2*z2)));tags.append((i,-1))
 assert len(set(out))==len(out)
 return out,tags
def cyclic(A,k):
 q=sorted(A)
 return len(q)==4 and ((q[1]==q[0]+1 and q[3]==q[2]+1) or (q[0]==0 and q[3]==k-1 and q[2]==q[1]+1))
def independent(B,U,P):
 k=len(B);m=len(U);dirs=[];A=[]
 parity=list(range(0,k,2))
 if len(parity)>(k//2):parity=parity[:-1]
 assert len(parity)==k//2 and all(not ((a-b)%k==1 or (b-a)%k==1) for a,b in combinations(parity,2))
 for u,(alpha,beta) in zip(U,P):
    z0=alpha*u+beta
    L=[j for j in parity if 2*B[j]<z0];R=[j for j in parity if F(B[j],2)>z0]
    A.append(set(R if len(R)>len(L) else L))
    dirs.append((1 if len(R)>len(L) else -1)*(1 if alpha>0 else -1))
 d=1 if dirs.count(1)>=dirs.count(-1) else -1
 return {(i,j) for i in range(m) if dirs[i]==d for j in A[i]}
for trial in range(8):
 k=5+trial%3;m=3+int(trial in (3,7));B=[16**i for i in range(k)];U=list(map(F,sorted(rng.sample(range(1,20),m))))
 P=local_pars(B,U);ES={(i,j):edges(B,P[i][0]*U[j]+P[i][1]) for i in range(m) for j in range(m) if i!=j}
 C['no_collinearity_checks']+=m*(m-1)*len(list(combinations(B,3)))
 # Exact full facet set, not discovery by numerical hull.
 Z,tags=construct(B,U,P,F(1,2**36));Fs=facets(Z);I=independent(B,U,P)
 assert len(I)>=((m+1)//2)*(k//4)
 Fset=set()
 for f in Fs:
    A={tags[i] for i in f};Fset.add(frozenset(A));assert not A<=I;C['full_facet_independence_checks']+=1
    if any(j<0 for _,j in A):C['guard_facets']+=1;continue
    macros=sorted({i for i,j in A})
    if len(macros)==1:
        assert cyclic([j for i,j in A],k);C['single_macro_cyclic_facets']+=1
    else:
        assert len(macros)==2 and len(A)==4
        i,j=macros;p=tuple(sorted(a for u,a in A if u==i));q=tuple(sorted(a for u,a in A if u==j))
        assert p in ES[i,j] and q in ES[j,i];C['strict_reciprocal_full_facets']+=1
 for i,j in combinations(range(m),2):
    for a,b in ES[i,j]:
        for c,d in ES[j,i]:
            assert frozenset([(i,a),(i,b),(j,c),(j,d)]) in Fset;C['designated_facets_survived']+=1
 C['banks']+=1;C['selected_labels']+=len(I);print('bank',trial,'vertices',len(Z),'facets',len(Fs),'selected',len(I),flush=True)
print(json.dumps(C,indent=2))
