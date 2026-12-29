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

def gram(a,b,g,h):return (g*a[0]*a[0]+h*a[1]*a[1],g*b[0]*b[0]+h*b[1]*b[1],g*a[0]*b[0]+h*a[1]*b[1])
def neg(e):return tuple(-x for x in e)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def scale(a,t):return tuple(t*x for x in a)
def patch(L,g,h,v):
    b=(-v[1],v[0]);u=add(scale(v,2),b);a=add(v,neg(b))
    Gs=[gram(u,v,g,h),gram(a,b,h,g)]
    for U,V,c in Gs:
        assert 0<c<min(U,V)
        for i in range(-4,5):
            for j in range(-4,5):
                z=U*(i*i-i)+V*(j*j-j)+2*c*i*j
                w=(U-c)*i*(i-1)+(V-c)*j*(j-1)+c*(i+j)*(i+j-1)
                assert w==z and (w==0)==((i,j) in ((0,0),(0,1),(1,0)))
    D1={(2,1),(1,0),(1,1)};D2={(1,-1),(0,1),(1,-2)}
    D1|={neg(t) for t in D1};D2|={neg(t) for t in D2};assert not D1&D2
    ij=[(i,j) for i in range(L) for j in range(L)];n=len(ij)
    Q0=[add(scale(v,i),scale(b,j)) for i,j in ij]
    # Explicit tiny two-coordinate perturbation; preserve all nonzero
    # integer orientation/incircle determinant signs and resolve zeros.
    M=max(abs(x) for p in Q0 for x in p)+n*n+1
    H=8*1000*(g+h)*M**4+1
    P=[(x*H+t,y*H+t*t) for t,(x,y) in enumerate(Q0)]
    inside=lambda idx:2<=ij[idx][0]<L-2 and 2<=ij[idx][1]<L-2
    hullN=len(hull(P));cap=3*n-3-hullN
    E=[];checks=0
    for (A,B),D in zip(((g,h),(h,g)),(D1,D2)):
        R=set()
        # Physical exact checks; the full triangulation edge cardinality then
        # independently certifies that no false-assumed omitted pair is an edge.
        for i,j in combinations(range(n),2):
            if (inside(i) or inside(j)) and tuple(ij[j][k]-ij[i][k] for k in (0,1)) not in D:continue
            checks+=1
            if pair(P,i,j,A,B):R.add((i,j))
        assert len(R)==cap
        N=[set() for _ in ij]
        for i,j in R:N[i].add(j);N[j].add(i)
        for i in range(n):
            if inside(i):
                assert {tuple(ij[j][k]-ij[i][k] for k in (0,1)) for j in N[i]}==D
        E.append(R)
    C=E[0]&E[1]
    assert all(not inside(i) and not inside(j) for i,j in C)
    assert hullN<=n-max(0,L-4)**2
    isolated=n-len({i for e in C for i in e})
    print("L",L,"n",n,"G",f"{g}/{h}","Gram",Gs,"hull",hullN,"each",cap,"shared",len(C),"isolated",isolated,"union",len(E[0]|E[1]),"checks",checks,"bits",max(abs(x).bit_length() for p in P for x in p),flush=True)
    return checks,2*cap,len(C),isolated
tot=[0]*4
for g,h,v,Ls in [(6,1,(2,5),(7,12,20,28)),(583,100,(168,398),(7,12,20,28)),(7,1,(1,3),(12,20))]:
    for L in Ls:
        z=patch(L,g,h,v);tot=[a+b for a,b in zip(tot,z)]
print("totals physical pair checks, true edges, common, isolated",tot)
print("PASS: fixed near-threshold lattice direction independence")
