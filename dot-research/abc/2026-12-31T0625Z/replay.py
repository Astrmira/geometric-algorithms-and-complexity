from random import Random
from itertools import combinations

def ori(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def lt(f,g):return f[0]*g[1]<g[0]*f[1]
def pair(P,i,j,A,B):
    p,q=P[i],P[j];lo=hi=None
    for k,s in enumerate(P):
        if k==i or k==j:continue
        O=ori(p,q,s)
        v=A*(s[0]-p[0])*(s[0]-q[0])+B*(s[1]-p[1])*(s[1]-q[1])
        if O>0:
            z=(v,O)
            if hi is None or lt(z,hi):hi=z
        elif O<0:
            z=(-v,-O)
            if lo is None or lt(lo,z):lo=z
        elif v<=0:return False
        if lo is not None and hi is not None and not lt(lo,hi):return False
    return True
def graph(P,A,B):return {p for p in combinations(range(len(P)),2) if pair(P,*p,A,B)}
def allowed(P,i,j,axis):
    p,q=P[i],P[j];a,b=sorted((p[axis],q[axis]))
    sign=set()
    for k,s in enumerate(P):
        if k in (i,j):continue
        if a<s[axis]<b:
            v=ori(p,q,s)
            assert v
            sign.add(v>0)
            if len(sign)==2:return False
    return True
def hull(P):
    def chain(seq):
        S=[]
        for p in seq:
            while len(S)>=2 and ori(S[-2],S[-1],p)<=0:S.pop()
            S.append(p)
        return S
    S=sorted(P);return chain(S)[:-1]+chain(S[::-1])[:-1]

def add(x,y):return tuple(a+b for a,b in zip(x,y))
def sub(x,y):return tuple(a-b for a,b in zip(x,y))
def scale(x,t):return tuple(a*t for a in x)
def mv(M,p):return tuple(sum(a*b for a,b in zip(row,p)) for row in M)
def power(k):
    A=((0,1),(1,1)) if k>=0 else ((-1,1),(1,0));R=((1,0),(0,1))
    for _ in range(abs(k)):R=tuple(tuple(sum(A[i][j]*R[j][t] for j in range(2)) for t in range(2))for i in range(2))
    return R
def signed(V):return set(V)|{scale(p,-1) for p in V}
L0=((1000000,1618034),(1000000,-618034))
def basis(k):return mv(L0,mv(power(k),(1,0))),mv(L0,mv(power(k),(0,1)))
def stage(rho):
    for k in range(-20,30):
        p,q=basis(k);U=p[0]**2+rho*rho*p[1]**2;V=q[0]**2+rho*rho*q[1]**2;c=p[0]*q[0]+rho*rho*p[1]*q[1]
        if 0<c<min(U,V):
            # Exact strict empty triangle lattice power identity at this stage.
            for i in range(-3,4):
                for j in range(-3,4):
                    z=(U-c)*i*(i-1)+(V-c)*j*(j-1)+c*(i+j)*(i+j-1)
                    assert (z==0)==((i,j) in ((0,0),(1,0),(0,1)))
            return k
    raise AssertionError("no stage")
def setup(S):
    ks=[stage(r) for r in S]
    assert all(k-j>=3 for j,k in zip(ks,ks[1:]))
    shift=(min(ks)+max(ks))//2
    D=[];R=0
    for k in ks:
        P,Q=mv(power(k-shift),(1,0)),mv(power(k-shift),(0,1))
        T=signed([P,Q,sub(P,Q)])
        assert all(not T&U for U in D)
        D.append(T);R=max(R,max(abs(x) for p in T for x in p))
    def ppt(p):return mv(L0,mv(power(shift),p))
    return ks,shift,D,R,ppt
def perturb(Q,S):
    n=len(Q);M=max(abs(x) for p in Q for x in p)+n*n+1
    H=8*1000*(1+max(S)**2)*M**4+1
    return [(x*H+i,y*H+i*i) for i,(x,y) in enumerate(Q)]
def patch(S,Hside):
    ks,k0,D,R,fp=setup(S)
    ij=[(i,j) for i in range(Hside) for j in range(Hside)];n=len(ij)
    assert Hside>2*R
    P=perturb([fp(p) for p in ij],S)
    inside=lambda t:R<=ij[t][0]<Hside-R and R<=ij[t][1]<Hside-R
    cap=3*n-3-len(hull(P));checks=0;E=[]
    for rho,T in zip(S,D):
        A=set()
        for i,j in combinations(range(n),2):
            if (inside(i) or inside(j)) and sub(ij[j],ij[i]) not in T:continue
            checks+=1
            if pair(P,i,j,1,rho*rho):A.add((i,j))
        assert len(A)==cap
        N=[set() for i in ij]
        for i,j in A:N[i].add(j);N[j].add(i)
        for i in range(n):
            if inside(i):assert {sub(ij[j],ij[i]) for j in N[i]}==T
        E.append(A)
    union=set().union(*E)
    repeated={e for e in union if sum(e in A for A in E)>1}
    assert all(not inside(i) and not inside(j) for i,j in repeated)
    print("full patch",S,"stages",ks,"basis_shift",k0,"margin",R,"n",n,"each",cap,"union",len(union),"repeated",len(repeated),"all-interior",sum(inside(i) for i in range(n)),"physical_checks",checks,flush=True)
    return checks,len(union),len(repeated)
def local(S):
    ks,k0,D,R,fp=setup(S)
    centers=[(0,0),(3,8),(-4,11),(2*R+4,R+1)]
    ij=sorted(set(centers)|{add(p,q) for p in centers for T in D for q in T})
    P=perturb([fp(p) for p in ij],S)
    index={p:i for i,p in enumerate(ij)};checks=0
    for c in centers:
        i=index[c]
        for rho,T in zip(S,D):
            N=set()
            for j,p in enumerate(ij):
                if i==j:continue
                checks+=1
                if pair(P,i,j,1,rho*rho):N.add(sub(p,c))
            assert N==T
    print("local stars",S,"stages",ks,"basis_shift",k0,"margin",R,"stock",len(ij),"centers",len(centers),"physical_checks",checks,flush=True)
    return checks
T=[]
for S,Hside in [([1,19,405],14),([2,40,800],18),([1,19,400,8000],20)]:
    T.append(patch(S,Hside))
local_checks=sum(local(S) for S in ([1,19,400,8000],[2,45,2000,100000],[2,40,900,20000,500000]))
print("totals full pair checks, union, repeated",tuple(sum(z[i] for z in T) for i in range(3)),"local checks",local_checks)
print("PASS: arbitrary separated prescribed aspects, pairwise disjoint lattice interior stars")
