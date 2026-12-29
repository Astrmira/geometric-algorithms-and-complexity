from fractions import Fraction as F
from itertools import combinations
from math import isqrt

def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(a,t):return tuple(x*t for x in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm(q,x):return sum(a*b*b for a,b in zip(q,x))
def root(a,K):return F(isqrt((a.numerator<<(2*K))//a.denominator),1<<K)
def solve(A,b):
    M=[list(map(F,row))+[F(z)] for row,z in zip(A,b)]
    n=len(M);assert all(len(row)==n+1 for row in M)
    for j in range(n):
        k=next(k for k in range(j,n) if M[k][j]); M[j],M[k]=M[k],M[j]
        v=M[j][j]; M[j]=[t/v for t in M[j]]
        for k in range(n):
            if k==j:continue
            v=M[k][j]; M[k]=[x-v*y for x,y in zip(M[k],M[j])]
    return tuple(row[-1] for row in M)
def affine_weights(P,c):
    d=len(c); assert len(P)==d+1
    return solve([[p[j] for p in P] for j in range(d)]+[[1]*(d+1)],list(c)+[1])
def variance(P,w):
    d=len(P[0]);c=tuple(dot(w,[p[j] for p in P]) for j in range(d))
    return tuple(dot(w,[(p[j]-c[j])**2 for p in P]) for j in range(d))
def local_simplex(q,v,h,K):
    d=len(q); z=tuple(root(a,K) for a in v); zQ=norm(q,z)
    assert all(a>0 for a in z)
    U=[]
    for j in range(1,d):
        U.append(tuple(F(int(k==j))-F(int(k==0))*q[j]*z[j]/(q[0]*z[0]) for k in range(d)))
    U.append(tuple(-sum(u[j] for u in U) for j in range(d)))
    assert all(dot(q,[u[j]*z[j] for j in range(d)])==0 for u in U)
    a0=root(1/zQ,K)
    A=[root((1-h*h*norm(q,u))/zQ,K) for u in U]
    if min([a0]+A)<=0: return None
    P=[mul(z,-a0)]+[add(mul(z,a),mul(u,h)) for a,u in zip(A,U)]
    zero=tuple(F(0) for _ in q)
    w=affine_weights(P,zero); assert min(w)>0 and sum(w)==1
    C=[]; TS=[]
    for j in range(d+1):
        # Inverse of facet vertex matrix: affine hyperplane n.p=1.
        n=solve(P[:j]+P[j+1:],[1]*d)
        D=tuple(a/b for a,b in zip(n,q)); M=norm(q,D)
        t=h/(1+M)
        c=mul(D,t)
        assert all(dot(n,p)==1 for i,p in enumerate(P) if i!=j)
        assert norm(q,c)<=h*h/4
        assert all(norm(q,sub(p,c))<1 for i,p in enumerate(P) if i!=j)
        C.append(c);TS.append(t)
    sigma=1+min(TS)/16
    P=[mul(p,sigma) for p in P]; C=[mul(c,sigma) for c in C]
    assert dot(q,variance(P,w))>1
    assert all(norm(q,sub(p,c))<1 for j,c in enumerate(C) for i,p in enumerate(P) if i!=j)
    return P,C,w
def stock(Q,V):
    for k in range(5,45):
        h=F(1,2**k); K=128+8*k
        if any(h*h*norm(q,tuple(F(1) for _ in q))>=1 for q in Q):continue
        # Verify all tangential scaling radicands are positive via conservative h check.
        good=True
        banks=[]
        for q,v in zip(Q,V):
            try:t=local_simplex(q,v,h,K)
            except (ValueError,AssertionError):good=False;break
            if t is None:good=False;break
            banks.append(t)
        if not good:continue
        P=sum((B[0] for B in banks),[]); C=sum((B[1] for B in banks),[])
        n=len(P); d=len(Q[0])
        if len(set(P))!=n:continue
        if all(norm(Q[i//(d+1)],sub(p,C[i]))<1 for i in range(n) for j,p in enumerate(P) if j!=i):
            return P,C,banks,k
    raise AssertionError("stock failed")
def actual_meb(P,T,q):
    # Independent circumsphere reconstruction and optimality using active support weights.
    d=len(q); p=T[0]
    c=solve([[2*q[j]*(z[j]-p[j]) for j in range(d)] for z in T[1:]],[norm(q,z)-norm(q,p) for z in T[1:]])
    w=affine_weights(T,c); assert min(w)>0
    R=norm(q,sub(p,c))
    assert all(norm(q,sub(x,c))==R for x in T)
    assert all(norm(q,sub(x,c))<=R for x in P)
    L=variance(T,w);assert dot(q,L)==R>1
    return L
tot={"d_bank":0,"sites":0,"positive_exposure":0,"strict_deletion_signs":0,"meb_obstructions":0,"cover_signs":0,"positive_bary_weights":0}
for d,k in [(1,1),(2,1),(2,5),(3,4),(4,5),(5,3),(6,6),(8,4)]:
    if d==1:
        Q=[(F(5,3),)];V=[(F(3,5),)]
    else:
        Q=[];V=[]
        for i in range(k):
            t=F(1,4)+F(i,2*max(k-1,1))
            q=(t,4-t-t*t)+tuple(F(j+3,4) for j in range(d-2))
            v=(1+2*t,F(1))+tuple(F(j+1,8) for j in range(d-2))
            Q.append(q);V.append(mul(v,1/dot(q,v)))
    assert all(min(v)>0 and min(q)>0 for v,q in zip(V,Q))
    signs=0
    for i,v in enumerate(V):
        for j,q in enumerate(Q):
            assert dot(q,v)==1 if i==j else dot(q,v)<1
            signs+=1
    P,C,B,h_exp=stock(Q,V)
    n=len(P);assert n==(d+1)*k
    lines=[actual_meb(P,b[0],q) for b,q in zip(B,Q)]
    for i,L in enumerate(lines):
        # Independent full-stock MEB support inequalities and private graph node.
        assert dot(Q[i],L)>1
        for j,q in enumerate(Q):
            if i!=j:assert dot(q,L)<1
    tot["d_bank"]+=1;tot["sites"]+=n;tot["positive_exposure"]+=signs
    tot["strict_deletion_signs"]+=n*(n-1);tot["meb_obstructions"]+=k;tot["cover_signs"]+=k*k;tot["positive_bary_weights"]+=n
    print("dimension",d,"cup",k,"sites",n,"h^-",h_exp,"all exact",flush=True)
print(tot)
print("PASS: arbitrary diagonal metrics uniform Helly exact controls")
