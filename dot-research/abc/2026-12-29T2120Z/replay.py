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

from math import isqrt
def make(k):
 b=list(range(k+1,2*k+1));R=10**8*k**8;r=list(range(1,k+1));rng.shuffle(r);T=[R**i for i in r]
 return b,R,r,T
def hh(b,T,z):return [a*a*(z-t)**2 for a,t in zip(b,T)]
def residual(b,H,i,j,l):return (b[j]-b[i])*H[l]-(b[j]-b[l])*H[i]-(b[l]-b[i])*H[j]
def ee(b,T,z): 
 H=hh(b,T,z);return {(i,j) for i,j in combinations(range(len(b)),2) if all(residual(b,H,i,j,l)>0 for l in range(len(b)) if l not in (i,j))}
def witness(b,T,i,j):
 if T[i]>T[j]:i,j=j,i
 A,H=b[i],b[j];M=T[j];Q=10**4*len(b)**4
 rr=F(isqrt(Q*Q*(2*A*H-A*A))//H,Q)
 assert 0<rr<1
 return F(M)/(1-rr)
def outercolor(J,S):
 S=set(S);A={i:set() for i in S}
 for i,j in J:
    if i in S and j in S:A[i].add(j);A[j].add(i)
 todo=set(S);order=[]
 while todo:
    i=min(todo,key=lambda x:len(A[x]&todo));assert len(A[i]&todo)<=2;todo.remove(i);order.append(i)
 col={}
 for i in reversed(order):col[i]=next(c for c in range(3) if c not in {col[j] for j in A[i] if j in col})
 if not S:return set()
 return max(({i for i in S if col[i]==d} for d in range(3)),key=len)
def checknoncross(J):
 for (a,c),(b,d) in combinations(J,2):
    assert not(a<b<c<d or b<a<d<c);C['outerplanar_pair_checks']+=1
def increment(r):
 J=set();S=[]
 for i in sorted(range(len(r)),key=lambda i:r[i]):
    S.append(i);S.sort()
    if len(S)>=2:J|={tuple(sorted((a,b))) for a,b in zip(S,S[1:]+S[:1])}
 checknoncross(J);return J
def vis(r,S):
 S=sorted(S);J=set()
 for a,c in combinations(S,2):
    if all(r[b]>max(r[a],r[c]) for b in S if a<b<c):J.add((a,c))
 checknoncross(J);return J
def choose(b,R,r,T,S,z0):
 k=len(b);L=1000*k**3
 if z0<=0:E=[];D=sorted(S)
 else:
    E=sorted(i for i in S if T[i]*L<=z0)
    D=sorted(i for i in S if T[i]>=L*z0)
 assert len(E)+len(D)>=len(S)-1
 A=set(E[::2]);B=outercolor(vis(r,D),D)
 assert len(A)+0>=((len(E)+1)//2) and len(B)>=(len(D)+2)//3
 if len(A)>=len(B):return -1,A
 return 1,B
for k in (5,6,7,8,10,12,15,20,40,80):
 b,R,r,T=make(k);J=increment(r)
 times=[]
 for i,j in combinations(range(k),2):
    z=witness(b,T,i,j);times.append(z);H=hh(b,T,z)
    for l in range(k):
        if l not in (i,j):assert residual(b,H,i,j,l)>0;C['literal_complete_scale_secant_signs']+=1
    C['permuted_scale_pair_witnesses']+=1
 # Independent exact leading-term sign check for a bounded sample/all small 5-sets.
 W=[(1,a,a*a,a*a*t,a*a*t*t) for a,t in zip(b,T)]
 Is=list(combinations(range(k),5)) if k<=12 else [tuple(sorted(rng.sample(range(k),5))) for _ in range(200)]
 for I in Is:
    p,q=sorted(range(5),key=lambda j:r[I[j]])[-2:]
    perm=[j for j in range(5) if j not in [p,q]]+[p,q]
    sg=(-1)**sum(a>c for z,a in enumerate(perm) for c in perm[z+1:])
    d=bareiss([W[i] for i in I]);assert d*sg>0;C['exact_scale_determinants']+=1
 if k<=12:
    Fs=facets([tuple(map(F,w[1:])) for w in W]);S=outercolor(J,range(k))
    for Q in Fs:
        assert len(Q)==4
        a,c=sorted(Q,key=lambda i:r[i])[:2]
        assert tuple(sorted((a,c))) in J and not set(Q)<=S;C['literal_incremental_local_facets']+=1
 for _ in range(5):
    S=set(rng.sample(range(k),rng.randint(max(1,k//3),k)))
    z0=F(rng.choice([-1,1])*rng.choice(T),rng.randrange(1,8))
    d,A=choose(b,R,r,T,S,z0);assert len(A)>=(len(S)-1+4)//5
    qtimes=times if k<=12 else rng.sample(times,min(len(times),50))
    qtimes=qtimes+[F(z) for t in T for z in [t,-t,0]]
    for z in qtimes:
        if (z-z0)*d>=0:continue
        H=hh(b,T,z)
        for i,j in combinations(sorted(A),2):
            assert any(residual(b,H,i,j,l)<=0 for l in range(k) if l not in (i,j))
            C['exact_wrong_side_pair_exclusions']+=1
 C['permutation_banks']+=1;print('local',k,flush=True)

def actual(trial):
 k=5+trial%2;m=3;U=list(map(F,sorted(rng.sample(range(1,20),m))))
 bs=[];Rs=[];ranks=[];Ts=[];pars=[]
 for i,u in enumerate(U):
    b,R,r,T=make(k);bs.append(b);Rs.append(R);ranks.append(r);Ts.append(T)
    a,c=sorted(rng.sample(range(k),2));v0=witness(b,T,a,c);alpha=F(rng.choice([-1,1])*max(T[a],T[c]),rng.randrange(1,8));beta=v0-alpha*U[rng.randrange(m)]+F(1,37)
    while any(residual(b,hh(b,T,alpha*v+beta),a,c,d)==0 for v in U if v!=u for a,d,c in combinations(range(k),3)):beta+=F(1,41)
    pars.append((alpha,beta))
 R=max(Rs);delta=F(1,R**(2*k));lam=delta**4
 P=[];tags=[];ES={};A=[];dirs=[]
 for i,u in enumerate(U):
    b=bs[i];r=ranks[i];T=Ts[i];alpha,beta=pars[i]
    S=outercolor(increment(r),range(k));assert len(S)>=(k+2)//3
    d,K=choose(b,R,r,T,S,alpha*u+beta);A.append(K);dirs.append(d*(1 if alpha>0 else -1))
    for j,v in enumerate(U):
        if i!=j:ES[i,j]=ee(b,T,alpha*v+beta)
    for j,B in enumerate(b):
        t=T[j];B1=(4*u*B*B-2*B*B*(beta-t)/alpha)/3
        B2=(B*B*(beta-t)**2/alpha**2-u*u*B*B+3*u*B1)/6
        X=u+lam*B;z1=2*u**3/3+lam*B*2*u*u+lam*lam*B1;z2=u**4/6+lam*B*2*u**3/3+lam*lam*B2
        P.append((X,z1,z2,X*X+lam**4*(z1*z1+z2*z2)));tags.append((i,j))
    for t in [u-delta,u+delta]:
        z1=2*t**3/3;z2=t**4/6;P.append((t,z1,z2,t*t+lam**4*(z1*z1+z2*z2)));tags.append((i,-1))
 d=1 if dirs.count(1)>=dirs.count(-1) else -1
 chosen={(i,j) for i in range(m) if dirs[i]==d for j in A[i]};assert len(chosen)>=((m+1)//2)*(( (k+2)//3-1+4)//5)
 Fs=facets(P);Fset=set()
 for F0 in Fs:
    Q={tags[a] for a in F0};Fset.add(frozenset(Q));assert not Q<=chosen;C['full_permuted_facet_independence']+=1
    if any(j<0 for _,j in Q):C['full_permuted_guard_facets']+=1;continue
    us=sorted({i for i,j in Q})
    if len(us)==1:
        i=us[0];a,c=sorted([j for _,j in Q],key=lambda j:ranks[i][j])[:2]
        assert tuple(sorted((a,c))) in increment(ranks[i]);C['full_permuted_local_facets']+=1
    else:
        assert len(us)==2 and len(Q)==4
        i,j=us;a=tuple(sorted(w for q,w in Q if q==i));c=tuple(sorted(w for q,w in Q if q==j));assert a in ES[i,j] and c in ES[j,i];C['full_permuted_reciprocal_facets']+=1
 for i,j in combinations(range(m),2):
    for a,b in ES[i,j]:
       for c,d in ES[j,i]:
           assert frozenset([(i,a),(i,b),(j,c),(j,d)]) in Fset;C['full_permuted_designated_survived']+=1
 C['actual_permuted_banks']+=1;print('actual',trial,'N',len(P),'facets',len(Fs),'chosen',len(chosen),flush=True)
for trial in range(4):actual(trial)
print(json.dumps(C,indent=2))
