from fractions import Fraction as F
from itertools import combinations
import random,math
rng=random.Random(66210)

def sg(x):return (x>0)-(x<0)
def circ(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def det(A):
    M=[list(r) for r in A];v=F(1)
    for j in range(len(M)):
        i=next((i for i in range(j,len(M)) if M[i][j]),None)
        if i is None:return F(0)
        if i!=j:M[j],M[i]=M[i],M[j];v=-v
        p=M[j][j];v*=p
        for i in range(j+1,len(M)):
            a=M[i][j]/p
            if a:M[i][j:]=[x-a*y for x,y in zip(M[i][j:],M[j][j:])]
    return v

def low(n,e):
    ts=sorted(F(rng.randint(-1000,1000),rng.randint(40,450)) for i in range(n))
    assert len(set(ts))==n
    X=[]
    for t in ts:
        u,v=circ(t)
        g=4*u**3-3*u
        r=1+e*g;x,y=r*u,r*v
        X.append((F(1),x,y,x*x-y*y,2*x*y))
    return X

def forms(X):
    # Δ_A(H) exact linear form through low five minors.
    n=len(X);D={}
    for I in combinations(range(n),5):
        d=det([X[i] for i in I]);assert d;D[I]=d
    L={}
    for A in combinations(range(n),6):
        L[A]=tuple((-1)**(i+5)*D[A[:i]+A[i+1:]] for i in range(6))
    return L

def vals(L,H):
    return {A:sum(c*H[i] for c,i in zip(co,A)) for A,co in L.items()}

def signs_to_topes(D,n):
    # Any infeasible strict sign vector has conformal positive dependence;
    # generic rank6 -> minimal circuits size7, balanced3/4.
    bad=set();circuits=0
    for I in combinations(range(n),7):
        w=[sg((-1)**i*D[I[:i]+I[i+1:]]) for i in range(7)]
        assert all(w)
        P=sum(1<<a for a,s in zip(I,w) if s==1)
        Q=sum(1<<a for a,s in zip(I,w) if s==-1)
        assert sorted([P.bit_count(),Q.bit_count()])==[3,4]
        R=((1<<n)-1)^(P|Q);T=R
        while True:
            bad.add(P|T);bad.add(Q|T)
            if T==0:break
            T=(T-1)&R
        circuits+=1
    return set(range(1<<n))-bad,circuits

def formula(n,k):
    if k in (0,n):return 1
    def C(a,b):return math.comb(a,b) if a>=b>=0 else 0
    return n+n*(k-1)*(n-k-1)//2+2*C(k-1,2)*C(n-k-1,2)
def countcheck(T,n):
    c=[0]*(n+1)
    for v in T:c[v.bit_count()]+=1
    assert c==[formula(n,k) for k in range(n+1)]

banks,topes,circuits,walls,swaps,balanced,sign_checks=0,0,0,0,0,0,0
for n in [7,8,9,10,11,12]:
  for e in [F(0),F(1,10**7)]:
    X=low(n,e);L=forms(X)
    # Check arbitrary independent heights; not restricted harmonic profiles.
    for _ in range(2):
        H=[F(rng.randint(-200,200),rng.randint(5,100)) for i in range(n)]
        D=vals(L,H);assert all(D.values())
        T,C=signs_to_topes(D,n);countcheck(T,n)
        banks+=1;topes+=len(T);circuits+=C
    # Construct exact simple wall in height space, all other determinants nonzero.
    for _ in range(3):
        A=rng.choice(list(L))
        H=[F(rng.randint(-200,200),rng.randint(5,100)) for i in range(n)]
        co=L[A];j=A[-1]
        H[j]=-sum(c*H[i] for c,i in zip(co[:-1],A[:-1]))/co[-1]
        D=vals(L,H)
        if any(d==0 for I,d in D.items() if I!=A):continue
        assert D[A]==0 and all(co)
        pos=sum(1<<i for i,c in zip(A,co) if c>0);neg=sum(1<<i for i,c in zip(A,co) if c<0)
        assert pos.bit_count()==neg.bit_count()==3
        balanced+=1
        bnd=[abs(D[I]/cs[I.index(j)])/4 for I,cs in L.items() if I!=A and j in I]
        eta=min([F(1,100)]+bnd)
        Hp=list(H);Hm=list(H);Hp[j]+=eta;Hm[j]-=eta
        Dp=vals(L,Hp);Dm=vals(L,Hm)
        assert sg(Dp[A])==-sg(Dm[A]) and Dp[A]!=0
        for I in L:
            if I!=A:
                assert sg(Dp[I])==sg(D[I])==sg(Dm[I])
                sign_checks+=1
        Tp,Cp=signs_to_topes(Dp,n);Tm,Cm=signs_to_topes(Dm,n)
        countcheck(Tp,n);countcheck(Tm,n)
        gain=Tp-Tm;loss=Tm-Tp
        assert len(gain)==len(loss)==2
        mask=pos|neg;out=((1<<n)-1)^mask
        for x in gain:
            assert (x&mask) in (pos,neg)
            assert x^mask in loss
            assert (x^mask).bit_count()==x.bit_count()
        # Their outside labels at antipodal common zeros are complements.
        g=list(gain)
        assert (g[0]&out)^(g[1]&out)==out
        walls+=1;swaps+=len(gain)+len(loss)
        circuits+=Cp+Cm
print("MATCH",banks,topes,circuits,walls,swaps,balanced,sign_checks)
