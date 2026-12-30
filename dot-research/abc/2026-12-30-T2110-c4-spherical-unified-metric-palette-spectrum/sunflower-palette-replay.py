from fractions import Fraction as F
from itertools import combinations
from pathlib import Path
from math import gcd,lcm,ceil
from functools import reduce
from random import Random
from sympy.polys.matrices import DomainMatrix
from sympy import ZZ
ns={};exec(Path(__file__).with_name('replay.py').read_text().split('\nfor d,N,b,ks in ')[0],ns)
basis=ns['basis'];val=ns['val'];mul=ns['mul'];null=ns['null']
ns2={'__file__':str(Path(__file__).with_name('maximal-palette-replay.py'))}
exec(Path(ns2['__file__']).read_text().split('\nA=ctrl(3,6,100)')[0],ns2)
inverse_bound=ns2['inverse_bound']

# Small-field rank is an EXACT nonzero-minor certificate over the rationals.
prime=1000000007
rng=Random(20261230)
def rref(A,n):
    a=[[v%prime for v in r] for r in A];i=0;piv=[]
    for j in range(n):
        h=next((h for h in range(i,len(a)) if a[h][j]),None)
        if h is None:continue
        a[i],a[h]=a[h],a[i];q=pow(a[i][j],prime-2,prime);a[i]=[(v*q)%prime for v in a[i]]
        for h in range(len(a)):
            if h==i or not a[h][j]:continue
            q=a[h][j];a[h]=[(x-q*y)%prime for x,y in zip(a[h],a[i])]
        piv.append(j);i+=1
        if i==len(a):break
    return a,piv
def kernel(A,n):
    a,piv=rref(A,n);out=[]
    for j in range(n):
        if j in piv:continue
        v=[0]*n;v[j]=1
        for i,h in enumerate(piv):v[h]=(-a[i][j])%prime
        out.append(v)
    return out
def original(d):
    H,X,B,R=basis(d);P=[mul(H,H)]+[mul(x,H) for x in X]+[mul(X[i],X[j]) for tag,i,j in B[1+d:]]
    return H,X,B,R,P
def sunflower(d,k,a):
    D=d*(d+3)//2;S=D-d-1;R=S+1;N=a+R*(k-a)
    return [tuple(list(range(a))+list(range(a+(k-a)*j,a+(k-a)*(j+1)))) for j in range(R)],N
def rankcontrol(d,k,b,params,sets,P):
    D=len(P);S=D-d-1;den=pow(b,prime-2,prime)
    V=[];Y=[]
    for i in params:
        t=i*den%prime
        V.append([sum(c*pow(t,e,prime) for e,c in p.items())%prime for p in P])
        Y.append([sum(e*c*pow(t,e-1,prime) for e,c in p.items() if e)%prime for p in P])
    C=[];profile=[]
    for T in sets:
        A=[v for i in T for v in (V[i],Y[i])]
        W=kernel(A,D);assert len(W)==D-2*k
        U=[r[d+1:] for r in W];Q=kernel(U,S);assert len(Q)==S-len(W)
        C.extend(Q);rank=len(rref(C,S)[1]);profile.append(S-rank)
    assert profile[-1]==0
    # Over GF(prime), every Hermite kernel injects into the shape quotient and
    # their common projection is zero. Therefore original joint matrix has a
    # nonzero integer-cleared maximal minor modulo prime, certifying exact full rank.
    return profile
def ev(p,t):return sum(F(a)*t**i for i,a in p.items())
def exact_guard(d,k,b,sets,N,eps,data):
    H,X,B,R,P=data;D=len(P);L=max(max(p) for p,c in R);J=2*k+1
    V=[[val(p,i,b,L) for p,c in R] for i in range(1,N+1)];Y=[[val(p,i,b,L,True) for p,c in R] for i in range(1,N+1)]
    params=[F(i,b)+sg*eps for i in range(1,N+1) for sg in (-1,0,1)]
    assert len(set(params))==3*N and all(0<t<1 for t in params)
    pts=[]
    for t in params:
        h=ev(H,t);xx=[ev(p,t) for p in X];assert sum(x*x for x in xx)==h*h
        den=lcm(h.denominator,*(x.denominator for x in xx));hh=int(h*den);x=[int(y*den) for y in xx];g=reduce(gcd,[hh]+[abs(y) for y in x]);pts.append((hh//g,[y//g for y in x]))
    tests=0;bit=0
    for T in sets:
        W=[row[:J] for i in T for row in (V[i],Y[i])]
        q=null(W);c=[sum(q[j]*R[j][1][i] for j in range(J)) for i in range(D)]
        S={3*i+1 for i in T};out=[i for i in range(3*N) if i not in S];p=[]
        for h,x in pts:p.append(sum(a*(h*h if tag=='c' else x[i]*h if tag=='l' else x[i]*x[j]) for a,(tag,i,j) in zip(c,B)))
        assert all(p[i]==0 for i in S)
        if p[out[0]]<0:c=[-x for x in c];p=[-x for x in p]
        assert all(p[i]>0 for i in out),(d,k,T)
        delta=min(F(p[i],pts[i][0]**2) for i in out)/2
        C=[x*delta.denominator for x in c];C[0]-=delta.numerator;g=reduce(gcd,map(abs,C));C=[x//g for x in C]
        e=F(1,1000*(1+sum(map(abs,C))));assert e*sum(map(abs,C))<F(1,1000)
        for i,(h,x) in enumerate(pts):
            q0=sum(a*(h*h if tag=='c' else x[j]*h if tag=='l' else x[j]*x[z]) for a,(tag,j,z) in zip(C,B))
            assert q0<0 if i in S else q0>0
            bit=max(bit,abs(q0).bit_length());tests+=1
    print(f'physical guarded d={d} k={k} core={N} stock={3*N} sunflower_targets={len(sets)} strict_powers={tests} max_power_bits={bit} PASS',flush=True)

def quantitative_d3():
    d=3;k=3;a=1;b=200;data=original(d);H,X,B,R,P=data;D=len(P);S=D-d-1
    sets,N=sunflower(d,k,a);Rcount=len(sets);L=max(max(p) for p in P);den=b**L
    V=[[val(p,i,b,L) for p in P] for i in range(1,N+1)];Y=[[val(p,i,b,L,True) for p in P] for i in range(1,N+1)]
    pi=[[den*int(i==j) for j in range(D)] for i in range(d+1,D)];A=[];K1=F(1)
    for T in sets:
        M=[row for i in T for row in (V[i],Y[i])];A.append(M);K1=max(K1,inverse_bound(M+pi,den,D))
    J=[]
    for f,M in enumerate(A):
        J.extend([0]*(f*D)+r+[0]*((Rcount-f-1)*D) for r in M)
    for f in range(1,Rcount):
        J.extend([-v for v in r]+[0]*((f-1)*D)+r+[0]*((Rcount-f-1)*D) for r in pi)
    K2=inverse_bound(J,den,Rcount*D)
    C=max(1,sum(abs(a)*j for p in P for j,a in p.items()),sum(abs(a)*j*(j-1) for p in P for j,a in p.items()))
    eps=min(F(1,4*b),F(1,4*C*ceil(K1)*ceil(K2)));assert eps*C*K1*K2<=F(1,4)
    print(f'quantitative intermediate d3 k3 a1 petals={Rcount} epsilon={eps} K1_bits={ceil(K1).bit_length()} KR_bits={ceil(K2).bit_length()} C={C} FULL_JOINT_RANK_AND_GUARD_CERT PASS',flush=True)
    exact_guard(d,k,b,sets,N,eps,data)

# Exercise empty/small/large common roots, including strict intermediate k>d.
for d,k,aa,b in [(3,3,[0,1,2],1000),(4,4,[0,1,2,3],10000),(5,6,[0,2,4,5],10000)]:
    data=original(d);P=data[-1]
    for a in aa:
        sets,N=sunflower(d,k,a);profiles=[]
        for z in range(3):
            pp=list(range(1,N+1))
            if z:rng.shuffle(pp)
            profiles.append(rankcontrol(d,k,b,pp,sets,P))
        print(f'd={d} k={k} a={a} petals={len(sets)} core={N} shape_nullity_profiles={profiles} modular_maximal_minor_CERT PASS',flush=True)
    if d==3:
        # Every possible six-petal a=2 sunflower on this eight-core bank.
        N=8;num=0
        for A in combinations(range(N),2):
            sets=[tuple(sorted([*A,i])) for i in range(N) if i not in A];assert len(sets)==6
            rankcontrol(d,k,b,list(range(1,N+1)),sets,P);num+=1
        print('all six-petal two-core sunflower patterns in d3 n8',num,'PASS',flush=True)
    else:
        # Actual guard geometry and strict subset powers, independently of the
        # generic theorem. Here simple small epsilon is a physical feasibility
        # control, not the quantitative one-shape sunflower-cap epsilon.
        a=2 if d==4 else 4;sets,N=sunflower(d,k,a)
        exact_guard(d,k,b,sets,N,F(1,1000*b),data)
quantitative_d3()
