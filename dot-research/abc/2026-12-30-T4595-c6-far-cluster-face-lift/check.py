from fractions import Fraction as F
from itertools import combinations
from math import gcd,lcm
import random,json

def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sc(a,s):return tuple(x*s for x in a)
def norm2(a):return dot(a,a)
def sphere(u,v):
    u,v=F(u),F(v);d=1+u*u+v*v
    return (2*u/d,2*v/d,(u*u+v*v-1)/d)
def inverse(p):
    a=norm2(p);d=1+a
    return tuple(2*x/d for x in p)+((a-1)/d,)
def introw(x):
    z=(F(1),)+tuple(map(F,x));d=lcm(*(a.denominator for a in z))
    return tuple(int(a*d) for a in z)
def det(M):
    M=[list(x) for x in M];n=len(M);prev=1;sgn=1
    if not n:return 1
    for k in range(n-1):
        i=next((i for i in range(k,n) if M[i][k]),None)
        if i is None:return 0
        if i!=k:M[i],M[k]=M[k],M[i];sgn=-sgn
        p=M[k][k]
        for i in range(k+1,n):
            for j in range(k+1,n):
                a=M[i][j]*p-M[i][k]*M[k][j];assert a%prev==0
                M[i][j]=a//prev
            M[i][k]=0
        prev=p
    return sgn*M[-1][-1]
def cof(rows):
    d=len(rows)
    return tuple(((-1)**j)*det([[r[k] for k in range(d+1) if k!=j] for r in rows]) for j in range(d+1))
def faces(P):
    d=len(P[0]);R=[introw(x) for x in P];out={}
    for ids in combinations(range(len(P)),d):
        n=cof([R[i] for i in ids])
        if not any(n):continue
        V=[dot(n,r) for r in R]
        if min(V)<0<max(V) or min(V)==max(V)==0:continue
        if min(V)<0:n=tuple(-x for x in n);V=[-x for x in V]
        z=tuple(i for i,v in enumerate(V) if v==0)
        g=gcd(*n);n=tuple(x//g for x in n)
        out[z]=n
    return out
def edgegraph(fs):
    E=set()
    for z in fs:
        assert len(z)==3
        E.update(combinations(z,2))
    return E
def planar_edges_general(P):
    # For the controls all angular hulls are full-dimensional and simplicial.
    return edgegraph(faces(P))
def sample_dirs(n,rng):
    A=[]
    while len(A)<n:
        u=F(rng.randrange(-20,21),rng.randrange(2,17));v=F(rng.randrange(-20,21),rng.randrange(2,17))
        p=sphere(u,v)
        if p not in A:A.append(p)
    return A
def margin2(A,E,Fc):
    R=[]
    non=0
    for i,j in combinations(range(len(A)),2):
        if (i,j) in E:continue
        non+=1;m=sc(add(A[i],A[j]),F(1,2))
        for z,q in Fc.items():
            a=q[0]+dot(q[1:],m);assert a>0
            R.append(a*a/F(norm2(q[1:])))
    return min(R) if R else F(1),non
def typecenter(q):
    c=q[0];a=q[1:4];b=q[4];k=c+b
    if not k:return 'plane',None
    return ('empty_interior' if k>0 else 'empty_exterior'),tuple(F(-x,k) for x in a)
def four_color(n,E):
    N=[set() for _ in range(n)]
    for a,b in E:N[a].add(b);N[b].add(a)
    C=[-1]*n
    def rec():
        left=[i for i in range(n) if C[i]<0]
        if not left:return True
        i=max(left,key=lambda j:(len({C[x] for x in N[j] if C[x]>=0}),len(N[j])))
        for c in range(4):
            if any(C[x]==c for x in N[i]):continue
            C[i]=c
            if rec():return True
        C[i]=-1;return False
    assert rec()
    return C

def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def planar_hull(U):
    order=sorted(range(len(U)),key=lambda i:U[i])
    def ori(i,j,k):
        a,b,c=U[i],U[j],U[k]
        return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
    lo=[];hi=[]
    for i in order:
        while len(lo)>=2 and ori(lo[-2],lo[-1],i)<=0:lo.pop()
        lo.append(i)
    for i in order[::-1]:
        while len(hi)>=2 and ori(hi[-2],hi[-1],i)<=0:hi.pop()
        hi.append(i)
    h=lo[:-1]+hi[:-1]
    return {tuple(sorted((i,j))) for i,j in zip(h,h[1:]+h[:1]) if i!=j}
def face_lift(P,Fc):
    out=set()
    for T,q in Fc.items():
        if len(T)<=3:out.update(combinations(T,2));continue
        n=q[1:];axis=next(a for a in [(1,0,0),(0,1,0),(0,0,1)] if any(cross(n,a)))
        a=cross(n,axis);b=cross(n,a)
        U=[(dot(P[i],a),dot(P[i],b)) for i in T]
        B=[u+(norm2(P[i]),) for i,u in zip(T,U)]
        Fb=faces(B)
        if not Fb:E=planar_hull(U)
        else:
            cnt=collections.Counter()
            for z in Fb:
                for e in combinations(z,2):cnt[e]+=1
            E={e for e,c in cnt.items() if c>=2}
        out.update(tuple(sorted((T[i],T[j]))) for i,j in E)
    return out
def cofacial(Fc):
    return {e for T in Fc for e in combinations(T,2)}
def noncofacial_margin(P,Fc,co):
    m=[]
    for i,j in combinations(range(len(P)),2):
        if (i,j) in co:continue
        X=sc(add(P[i],P[j]),F(1,2))
        for t,q in Fc.items():
            a=q[0]+dot(q[1:],X);assert a>0
            m.append(a*a/F(norm2(q[1:])))
    return min(m) if m else F(1)
def support_candidate(R,ids):
    q=cof([R[i] for i in ids])
    if not any(q):return None
    s=[dot(q,r) for r in R]
    if min(s)<0<max(s) or min(s)==max(s)==0:return None
    if min(s)<0:q=tuple(-x for x in q);s=[-x for x in s]
    z=tuple(i for i,v in enumerate(s) if v==0)
    if z!=tuple(ids):return None
    g=gcd(*q);return tuple(x//g for x in q)
def explicit_face_stock():
    # Top planar stock: rectangle corners + interior rational points.
    top=[(F(x),F(y),F(1)) for x,y in [(-1,-1),(1,-1),(1,1),(-1,1)]]
    top += [(F(-1,3),F(1,5),F(1)),(F(2,5),F(-1,7),F(1))]
    bot=[(F(-1),F(-1),F(-1)),(F(1),F(-1),F(-4,5)),(F(1),F(1),F(-6,5)),(F(-1),F(1),F(-1))]
    S=top+bot
    Fc=faces(S);co=cofacial(Fc);G=face_lift(S,Fc)
    gamma2=noncofacial_margin(S,Fc,co);Omega=max(map(norm2,S))-min(map(norm2,S))
    H=F(2)
    while (Omega/H)**2>=gamma2:H*=2
    nt=len(top);B=[(x,y,x*x+y*y) for x,y,z in top];BF=faces(B)
    tris=[t for t,q in BF.items() if q[-1]>0]
    assert all(len(t)==3 for t in tris)
    for k in range(0,20):
        w=(F(0),F(0),H*2**k+3)
        P=S+[w];R=[introw(inverse(p)) for p in P]
        good={T:support_candidate(R,T+(len(S),)) for T in tris}
        if all(v and typecenter(v)[0]=='empty_interior' for v in good.values()):break
    else:raise ValueError('top')
    F4=faces([inverse(p) for p in P])
    extra=0
    for T,q in good.items():
        for e in combinations(T,2):
            assert e in G
            if e[0]>=4 or e[1]>=4:extra+=1
    # Complete supporting-facet check (some stock degeneracies allowed).
    allcross=spx=0
    for T,q in F4.items():
        U=[x for x in T if x<len(S)]
        if len(S) not in T or len(U)<2:continue
        allcross+=1;assert all(e in co for e in combinations(U,2))
        assert any(e in G for e in combinations(U,2))
        if len(T)==4:
            spx+=1;assert all(e in G for e in combinations(U,2))
    return dict(top_lower_triangles=len(tris),transferred=len(good),interior_face_label_edges=extra,all_facets=len(F4),crossing=allcross,crossing_simplex=spx,witness=list(map(str,w)),gamma2=str(gamma2),Omega=str(Omega),H=str(H),example_triangle=list(tris[0]),support=list(map(str,good[tris[0]])))
def full3d():
    rng=random.Random(298371);stocks=0;types=collections.Counter();total=pair=cofaces=0;maxH=0
    for tr in range(100):
        S=[tuple(F(rng.randrange(-15,16),rng.randrange(4,15)) for _ in range(3)) for _ in range(9)]
        if len(set(S))!=len(S):continue
        Fc=faces(S)
        if not Fc or any(len(z)>3 for z in Fc):continue
        co=cofacial(Fc);G=face_lift(S,Fc)
        g2=noncofacial_margin(S,Fc,co)
        Omega=max(map(norm2,S))-min(map(norm2,S))
        R=1
        while R*R<max(map(norm2,S)):R+=1
        H=F(1)
        while (Omega/H)**2>=g2:H*=2
        W=[sc(x,R+H*(i+1)) for i,x in enumerate(sample_dirs(3,rng))]
        P=S+W
        F4=faces([inverse(p) for p in P])
        if not F4 or any(len(T)!=4 for T in F4):continue
        for T,q in F4.items():
            U=[i for i in T if i<len(S)];V=[i for i in T if i>=len(S)]
            if len(U)<2 or not V:continue
            cofaces+=1;typ,c=typecenter(q);types[typ]+=1
            if c is not None:assert norm2(c)>=H*H/4
            for e in combinations(U,2):
                assert e in co and e in G;pair+=1
        total+=len(F4);stocks+=1;maxH=max(maxH,int(H))
        if stocks==16:break
    assert stocks==16
    return dict(stocks=stocks,all_facets=total,crossing=cofaces,pairs=pair,types=dict(types),maxH=maxH)
def negative():
    rng=random.Random(548731)
    for tr in range(100):
        S=[tuple(F(rng.randrange(-8,9),rng.randrange(3,9)) for _ in range(3)) for _ in range(8)]
        Fc=faces(S)
        if not Fc:continue
        G=cofacial(Fc)
        W=[tuple(F(rng.randrange(-8,9),rng.randrange(3,9)) for _ in range(3)) for _ in range(3)]
        P=S+W
        if len(set(P))!=len(P):continue
        F4=faces([inverse(p) for p in P])
        if any(len(T)!=4 for T in F4):continue
        for T,q in F4.items():
            U=[i for i in T if i<len(S)];V=[i for i in T if i>=len(S)]
            if len(U)<2 or not V:continue
            for e in combinations(U,2):
                if e not in G:return dict(try_id=tr,facet=list(T),noncofacial_edge=list(e),points=[list(map(str,p)) for p in P],support=list(map(str,q)))
    raise ValueError('neg')
import collections
if __name__=='__main__':
 print(json.dumps(dict(explicit=explicit_face_stock()),separators=(',',':')),flush=True)
 print(json.dumps(dict(full3d=full3d()),separators=(',',':')),flush=True)
 print(json.dumps(dict(negative=negative()),separators=(',',':')),flush=True)
