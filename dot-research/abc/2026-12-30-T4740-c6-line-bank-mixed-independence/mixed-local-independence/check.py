from fractions import Fraction as F
from itertools import combinations
from math import gcd,lcm
import random,json,hashlib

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
import collections
def circle(t):
    t=F(t);d=1+t*t
    return (F(4,5)*(1-t*t)/d,F(4,5)*2*t/d)
def angular_stock():
    top=[F(-3),F(-7,5),F(-2,3),F(0),F(3,5),F(8,5),F(4)]
    bottom=[F(-5,2),F(-1),F(1,4),F(1),F(5,2)]
    return [circle(t)+(F(3,5),) for t in top]+[circle(t)+(F(-3,5),) for t in bottom]
def angular_graph(A):
    F3=faces(A);count=collections.Counter()
    for z in F3:
        for e in combinations(z,2):count[e]+=1
    E={e for e,m in count.items() if m>=2};co=set(count)
    return E,co,F3
def lift(A,z,theta=F(0),second=False):
    return [(p[0],p[1],v*v-2*theta*v if second else v) for p,v in zip(A,z)]
def supporting_candidate(R,ids):
    n=cof([R[i] for i in ids])
    if not any(n):return None
    s=[dot(n,r) for r in R]
    if min(s)<0<max(s) or min(s)==max(s)==0:return None
    if min(s)<0:n=tuple(-q for q in n);s=[-q for q in s]
    z=tuple(i for i,v in enumerate(s) if v==0)
    if z!=tuple(ids):return None
    g=gcd(*n);return tuple(q//g for q in n)
def make_stock(A,z,theta,eps):
    P=[sc(a,1+eps*v) for a,v in zip(A,z)]
    P.append((F(0),F(0),F(3)+3*theta*eps))
    return P

def ref_stock():
    top=[(F(t,2),F(t*t,6),F(1)) for t in (-3,-2,-1,0,1,2,4)]
    bottom=[circle(t)+(F(-1),) for t in (F(-5,2),F(-1),F(1,4),F(1),F(5,2))]
    return top+bottom
def lift_branch(A,z,branch,side=1):
    # sigma r: top nearest for +, farthest for -.
    # bottom opposite finite branch because outward normal -z.
    H=[]
    for a,b in zip(A,z):
        if branch=='infinite':h=side*b
        elif branch=='nearest':h=side*b-side*norm2(a)/4
        else:h=side*b+side*norm2(a)/4
        H.append((a[0],a[1],h))
    return H
def slope(A,H,T):
    i,j,k=T;a=sub(A[j],A[i]);b=sub(A[k],A[i])
    d=a[0]*b[1]-a[1]*b[0];assert d
    x=H[j][2]-H[i][2];y=H[k][2]-H[i][2]
    return ((x*b[1]-y*a[1])/d,(a[0]*y-b[0]*x)/d)
def upper(Fc):return [z for z,q in Fc.items() if q[-1]<0]
def branch_stock(A,z,branch,eps,w):
    P=[add(sc(a,eps),(F(0),F(0),eps*eps*h)) for a,h in zip(A,z)]
    P.append(w);return P

def orient2(a,b,c):
    return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def cross2(e,f,A):
    a,b=(A[i] for i in e);c,d=(A[i] for i in f)
    return orient2(a,b,c)*orient2(a,b,d)<0 and orient2(c,d,a)*orient2(c,d,b)<0
def strict_no3(Fc,A):
    for z in Fc:
        for tri in combinations(z,3):
            a,b,c=(A[i] for i in tri)
            u=sub(b,a);v=sub(c,a)
            assert any(u[j]*v[k]-u[k]*v[j] for j,k in combinations(range(3),2))
def facexy(z,A):
    # For top/bottom polygons use xy. All side facets already triangles.
    q=z[0]
    if len(z)>3:assert all(A[i][2]==A[q][2] for i in z)
    return A
def local_ref(with_interior):
    A=ref_stock(); nt=7
    if with_interior:
        rng=random.Random(10937)
        top=A[:nt]
        for _ in range(4):
            while True:
                c=[F(rng.randrange(1,11)) for a in A[:nt]];s=sum(c)
                a=tuple(sum(cj*p[k] for cj,p in zip(c,A[:nt]))/s for k in range(3))
                if any(orient2(*[top[i] for i in pair],a)==0 for pair in combinations(range(len(top)),2)):continue
                top=top+[a];break
        A=top+A[nt:];nt=len(top)
    return A,nt
def spherical_top(a,eps):
    r=F(2);u=eps*a[0]/(2*r);v=eps*a[1]/(2*r)
    return add(sc(sphere(u,v),r),(F(0),F(0),r+eps))
def exterior(eps):
    r=F(2)
    W=[(F(0),F(0),2*r+eps)]
    W += [add(sc(sphere(u,v),r),(F(0),F(0),r+eps)) for u,v in [(1,0),(0,1),(-1,0),(0,-1),(F(1,2),F(2,3))]]
    return W
def full_graph(A,nt,P,allow_ns=False,added=()):
    AE,AC,AF=angular_graph(A);strict_no3(AF,A)
    FC=faces([inverse(p) for p in P]);na=len(A)
    G={z:set() for z in AF if len(z)>3};E=set(AE);stats=collections.Counter()
    for f,n in FC.items():
        L=[i for i in f if i<na]
        W=[i for i in f if i>=na]
        if not W or not L:continue
        stats['crossing']+=1
        if len(f)!=4:
            if not allow_ns:return None
            stats['nonsimplex']+=1
            continue
        stats['local'+str(len(L))+'_ext'+str(len(W))]+=1
        for e in combinations(L,2):
            stats['pairs']+=1
            if e in AE:continue
            assert e in AC,('noncofacial',e,f)
            z,=[z for z in AF if set(e)<=set(z)]
            assert len(z)>3
            G[z].add(e);E.add(e);stats['diagonal_or_interior']+=1
    for e in added:
        z,=[z for z in AF if set(e)<=set(z)];G[z].add(e);E.add(e)
    for z,EE in G.items():
        for e,f in combinations(sorted(EE),2):
            if set(e)&set(f):continue
            assert not cross2(e,f,A),('cross',e,f,z)
            stats['disjoint_face_pair_tests']+=1
    C=four_color(len(A),E)
    assert all(C[i]!=C[j] for i,j in E)
    stats['facets']=len(FC)
    stats['distinct_supported_pairs']=len(E)
    stats['true_nonedge_pairs']=sum(map(len,G.values()))
    return stats,FC,G,C,AE
def perturb_stock(A,nt,eps,k,rng):
    P=[]
    for a in A[:nt]:
        z=spherical_top(a,eps);P.append(add(z,(F(0),F(0),eps**k*F(rng.randrange(-30,31),31))))
    for a in A[nt:]:
        # Bottom high-order jets not constrained to top sphere.
        P.append(add(sc(a,eps),(F(0),F(0),eps*eps*F(rng.randrange(-20,21),23))))
    for w in exterior(eps):
        P.append(add(w,(F(0),F(0),eps**k*F(rng.randrange(-30,31),37))))
    return P
def solve2(a,b,c,d,x,y):
    D=a*d-b*c
    if not D:return None
    return ((x*d-y*b)/D,(a*y-c*x)/D)
def edge_witness(P,local,e,ext,tie,sgn=1):
    # Top face z coefficient normalized to +1; choose outward direction of
    # the selected tie polygon edge; exact pair+outside equations solve h,k.
    i,j=e;u=sub(P[i],P[j]);d=(-u[1],u[0]);evec=u[:2]
    if any(dot(d,sub(P[i][:2],P[l][:2]))<0 for l in tie if l not in e):d=sc(d,-1)
    assert all(dot(d,sub(P[i][:2],P[l][:2]))>0 for l in tie if l not in e)
    def row(x,y,delta):
        a=sub(P[x],P[y]);b=norm2(P[x])-norm2(P[y])
        return dot(a[:2],evec),b,-a[2]-delta*dot(a[:2],d)
    for v in range(2,130):
        delta=F(1,2**v)
        for w in ext:
            a,b,x=row(i,j,delta);c,d0,y=row(i,w,delta)
            hk=solve2(a,b,c,d0,x,y)
            if hk is None:continue
            h,k=hk;t=add(sc(d,delta),sc(evec,h))
            vals=[p[2]+dot(t,p[:2])+k*norm2(p) for p in P]
            z=vals[i];contacts=tuple(l for l,x in enumerate(vals) if x==z)
            if max(vals)!=z:continue
            if set(contacts)&set(local)!=set(e):continue
            if not set(contacts)&set(ext):continue
            return {'pair':e,'witness':w,'t':list(map(str,t)),'k':str(k),'contacts':contacts,'delta_power':v}
    raise ValueError(('no pair witness',e))
def ns_stock():
    A,nt=local_ref(True);n=len(A);eps=F(1,1024);power=5
    tie=tuple(range(7,11))
    assert nt==11
    P=[]
    for i,a in enumerate(A[:nt]):
        p=spherical_top(a,eps)
        if i not in tie:p=add(p,(F(0),F(0),-eps**power))
        P.append(p)
    P += [sc(a,eps) for a in A[nt:]]+exterior(eps)
    ext=tuple(range(n,len(P)))
    c=(F(0),F(0),F(2)+eps);k=-F(1)/(2*c[2]);scores=[p[2]+k*norm2(p) for p in P]
    assert tuple(i for i,v in enumerate(scores) if v==max(scores))==tie+ext
    old=faces([inverse(p) for p in P]);assert tie+ext in old
    # Actual convex hull edges in projected selected tie stock (may include
    # one interior label; at least three edges, all interior to reference F).
    edges=[]
    for i,j in combinations(tie,2):
        signs=[orient2(P[i],P[j],P[l]) for l in tie if l not in (i,j)]
        if min(signs)>0 or max(signs)<0:edges.append((i,j))
    cert=[edge_witness(P,range(n),e,ext,tie) for e in edges]
    G=full_graph(A,nt,P,True,edges);assert G
    stats,FC,D,C,AE=G
    assert all(e not in AE for e in edges)
    assert all(len(x['contacts'])>=3 for x in cert)
    return dict(reference=[list(map(str,a)) for a in A],eps=str(eps),tie=tie,exterior=ext,full_facet=tie+ext,normal=list(map(str,old[tie+ext])),pair_certificates=cert,stats=dict(stats),colors=C)

def params(a,b):
    u=b+a*a/(b-2*a)
    m=2*a+b+u;h=2*b*m-3*b*b
    xi=a*a*(b+u)+2*a*b*u
    assert h==a*a+2*a*(b+u)+b*u
    return u,m,h,xi
def qext(b):return (F(0),2*b,3*b*b)
def cstock(n,eps):
    S=[F(16**i) for i in range(n)]
    P=[(eps*s,eps*eps*s**3,eps*eps*s**4) for s in S]
    P += [(F(0),-eps,F(0)),(F(0),F(0),eps)]
    for b in S[1:]:
        q=qext(b);P.append(sc(q,1/norm2(q)))
    return S,P
def supports(S,P,eps):
    n=len(S);W={};V=[norm2(p) for p in P]
    for i,j in combinations(range(n),2):
        a,b=S[i],S[j];u,m,h,xi0=params(a,b);w=n+2+j-1
        assert all((2*c*m-3*c*c<h) if c!=b else (2*c*m-3*c*c==h) for c in S[1:])
        assert all((s-a)**2*(s-b)*(s-u)>0 for s in S if s not in (a,b))
        def row(i,j):
            d=sub(P[i],P[j])
            return eps*d[0],V[i]-V[j],-m*d[1]+d[2]
        aa,bb,xx=row(i,j);cc,dd,yy=row(i,w)
        sol=solve2(aa,bb,cc,dd,xx,yy)
        if sol is None:return None
        xi,k=sol
        scores=[eps*xi*p[0]+m*p[1]-p[2]+k*v for p,v in zip(P,V)]
        z=scores[i]
        if max(scores)!=z or tuple(l for l,x in enumerate(scores) if x==z)!=(i,j,w):return None
        W[(i,j,w)]=(xi,m,k,z)
    return W
def perturb(P,eps,rng):
    return [add(p,tuple(eps**3*F(rng.randrange(-15,16),17) for k in range(3))) for p in P]

def det3(M):
    a,b,c=M[0];d,e,f=M[1];g,h,i=M[2]
    return a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g)
def solve3(rows):
    A=[list(r[:3]) for r in rows];B=[r[3] for r in rows];D=det3(A)
    if not D:return None
    return tuple(det3([[B[i] if j==k else A[i][j] for j in range(3)] for i in range(3)])/D for k in range(3))
def targets(k):
    A=[F(16**i) for i in range(k)]
    Z=sorted((2*(a+b),a*a+4*a*b+b*b,i,j) for i,a in enumerate(A) for j,b in enumerate(A) if i<j)
    M=[(w[1]-z[1])/(w[0]-z[0]) for z,w in zip(Z,Z[1:])]
    assert all(a<b for a,b in zip(M,M[1:]))
    L=[(M[0]/2,Z[0][1]-M[0]/2*Z[0][0])]
    L += [(m,z[1]-m*z[0]) for m,z in zip(M,Z)]
    L += [(2*M[-1],Z[-1][1]-2*M[-1]*Z[-1][0])]
    for r,(m,h,i,j) in enumerate(Z):
        assert tuple(t for t,(a,b) in enumerate(L) if a*m+b==h)==(r,r+1)
        assert max(a*m+b for a,b in L)==h
    Q=[(F(0),a,-b) for a,b in L]
    return A,Z,Q
def outer_edges(Q):
    O=[q[1:] for q in Q];E={}
    for i,j in combinations(range(len(Q)),2):
        d=sub(O[j],O[i]);n=(d[1],-d[0])
        V=[dot(n,q)-dot(n,O[i]) for q in O]
        if min(V)<0<max(V):continue
        if max(V)>0:n=sc(n,-1);V=[-x for x in V]
        assert max(V)==0 and tuple(t for t,x in enumerate(V) if x==0)==(i,j)
        E[(i,j)]=n
    assert len(E)==len(Q)
    return E
def hull_pair_chain(S,H):
    E=set();trip=0
    for i,j in combinations(range(len(S)),2):
        d=S[j]-S[i];assert d>0
        v=[(H[l]-H[i])*d-(H[j]-H[i])*(S[l]-S[i]) for l in range(len(S))]
        if max(v)==0:
            z=[l for l,x in enumerate(v) if x==0]
            if len(z)!=2:trip+=1
            E.add((i,j))
    return E,trip
def lead(k,t,rng):
    A,Z,Q=targets(k);D=16*A[-1]**2
    S=[D*b+a for b in range(t) for a in A]
    base=[(a**3,a**4) for b in range(t) for a in A]
    E=outer_edges(Q);n=len(S)
    for trial in range(200):
        shift=[(rng.randrange(-40,41),rng.randrange(-40,41)) for _ in S];den=F(100003)
        B=[add(p,(F(r,den),F(s,den))) for p,(r,s) in zip(base,shift)]
        ok=True;chains={}
        for (i,j),v in E.items():
            h=max(dot(v,q[1:]) for q in Q)
            H=[dot(v,b)-h*s*s for b,s in zip(B,S)]
            C,nt=hull_pair_chain(S,H)
            if nt:ok=False;break
            assert sum(j-i for i,j in C)<=n-1
            chains[(i,j)]=C
        if not ok:continue
        if any((b*k+i,b*k+j) not in chains[(r,r+1)] for r,(m,h,i,j) in enumerate(Z) for b in range(t)):continue
        return A,Z,Q,D,S,B,shift,chains
    raise ValueError('no leading generic')
def localstock(A,Q,S,B,eps):
    P=[(eps*s,eps*eps*b[0],eps*eps*b[1]) for s,b in zip(S,B)]
    P += [(F(0),-eps,F(0)),(F(0),F(0),eps)]
    P += [sc(q,1/norm2(q)) for q in Q]
    return P
def actual2(A,Z,Q,S,B,P,eps,k,t):
    n=len(S);V=[norm2(p) for p in P];W={}
    for r,(m,h,i,j) in enumerate(Z):
        w1=n+2+r;w2=w1+1
        for block in range(t):
            x=k*block+i;y=k*block+j
            def row(a,b):
                d=sub(P[a],P[b]);return eps*d[0],d[1],V[a]-V[b],d[2]
            coeff=solve3([row(x,z) for z in (y,w1,w2)])
            if not coeff:return None
            X,M,K=coeff;scores=[eps*X*p[0]+M*p[1]-p[2]+K*v for p,v in zip(P,V)];z=scores[x]
            if max(scores)!=z or tuple(l for l,x0 in enumerate(scores) if x0==z)!=(x,y,w1,w2):return None
            W[(x,y,w1,w2)]=(X,M,K,z)
    return W

STOCKS=json.loads("{\"summary\":{\"stocks\":4,\"designated_facets\":173,\"strict_outsiders\":6803,\"max_eps_power\":144,\"leading_normals\":38,\"full_hull_facets\":265},\"witnesses\":[{\"k\":3,\"blocks\":3,\"spacing\":\"1048576\",\"eps_power\":72,\"local_s\":[\"1\",\"16\",\"256\",\"1048577\",\"1048592\",\"1048832\",\"2097153\",\"2097168\",\"2097408\"],\"leading_perturb_numerators\":[[-1,19],[23,-36],[13,-9],[-8,-4],[-37,-30],[24,3],[-1,32],[-20,-14],[38,-25]],\"leading_perturb_denominator\":100003,\"exterior_inverted\":[[\"0\",\"69\",\"2025\"],[\"0\",\"138\",\"4371\"],[\"0\",\"1041/2\",\"200976\"],[\"0\",\"1041\",\"484128\"]],\"actual_perturb_numerators\":[[-6,-1,-1],[-1,-11,-5],[8,2,11],[1,-8,14],[-7,-8,8],[13,14,13],[2,-3,-3],[-7,-13,2],[4,-2,-6],[5,5,6],[7,-9,-13],[6,-13,7],[7,4,-3],[-9,5,1],[10,-4,-5]],\"coordinate_sha256\":\"9b7bf4c8e8b313227a1bca70c096e12becd7fa680effbbbb00f169a4d1b97fc8\",\"support_sha256\":\"edcfc3b8b3eeba3a41aa54e272437aff19b11f7a60f9e3b72cffade207860005\",\"cofactor_sha256\":\"8ba7552e10a39eafde565c7645aef4cb1e1be0ddb35e6efa562f334fbc655ea9\",\"designated_facets\":[[0,1,11,12],[0,2,12,13],[1,2,13,14],[3,4,11,12],[3,5,12,13],[4,5,13,14],[6,7,11,12],[6,8,12,13],[7,8,13,14]],\"full_facets\":76,\"leading_chain_edges\":22,\"leading_chain_span\":32,\"actual_two_two_pairs\":11,\"actual_pair_index_span\":14},{\"k\":4,\"blocks\":4,\"spacing\":\"268435456\",\"eps_power\":96,\"local_s\":[\"1\",\"16\",\"256\",\"4096\",\"268435457\",\"268435472\",\"268435712\",\"268439552\",\"536870913\",\"536870928\",\"536871168\",\"536875008\",\"805306369\",\"805306384\",\"805306624\",\"805310464\"],\"leading_perturb_numerators\":[[27,-36],[13,23],[6,-35],[-9,-36],[17,-19],[17,12],[-35,26],[32,32],[-29,18],[9,13],[-22,13],[29,33],[-10,-23],[30,-28],[6,-37],[33,5]],\"leading_perturb_denominator\":100003,\"exterior_inverted\":[[\"0\",\"69\",\"2025\"],[\"0\",\"138\",\"4371\"],[\"0\",\"1041/2\",\"200976\"],[\"0\",\"4369/2\",\"1106192\"],[\"0\",\"16401/2\",\"50401296\"],[\"0\",\"8328\",\"51449856\"],[\"0\",\"16656\",\"123936768\"]],\"actual_perturb_numerators\":[[3,-5,3],[8,10,-4],[0,13,-7],[-14,-3,7],[8,1,12],[3,9,-5],[9,-1,11],[7,0,15],[13,-2,-11],[-8,-10,8],[12,12,11],[-6,-12,-4],[-2,12,8],[-11,-12,-2],[-14,11,-1],[11,-6,2],[10,-1,-1],[-4,-13,1],[-8,3,-8],[9,11,-13],[-13,-8,3],[10,12,0],[-11,13,0],[3,13,-3],[13,5,1]],\"coordinate_sha256\":\"8be01d21d699c53be5e67e9b604fae698e68feace3f0f63b0a57621335fa638f\",\"support_sha256\":\"6254473660de3bc3835eeacd4cf9fa848071d7a127d0e7108c14afb31e62d323\",\"cofactor_sha256\":\"fc6c2a9295b9cafb6d81f59a68ab61db01f469e4ac719e0c46935505e9d0c037\",\"designated_facets\":[[0,1,18,19],[0,2,19,20],[0,3,21,22],[1,2,20,21],[1,3,22,23],[2,3,23,24],[4,5,18,19],[4,6,19,20],[4,7,21,22],[5,6,20,21],[5,7,22,23],[6,7,23,24],[8,9,18,19],[8,10,19,20],[8,11,21,22],[9,10,20,21],[9,11,22,23],[10,11,23,24],[12,13,18,19],[12,14,19,20],[12,15,21,22],[13,14,20,21],[13,15,22,23],[14,15,23,24]],\"full_facets\":189,\"leading_chain_edges\":75,\"leading_chain_span\":105,\"actual_two_two_pairs\":27,\"actual_pair_index_span\":43},{\"k\":5,\"blocks\":5,\"spacing\":\"68719476736\",\"eps_power\":120,\"local_s\":[\"1\",\"16\",\"256\",\"4096\",\"65536\",\"68719476737\",\"68719476752\",\"68719476992\",\"68719480832\",\"68719542272\",\"137438953473\",\"137438953488\",\"137438953728\",\"137438957568\",\"137439019008\",\"206158430209\",\"206158430224\",\"206158430464\",\"206158434304\",\"206158495744\",\"274877906945\",\"274877906960\",\"274877907200\",\"274877911040\",\"274877972480\"],\"leading_perturb_numerators\":[[1,16],[-16,-27],[18,26],[33,-23],[11,-10],[-30,-17],[9,26],[-35,-5],[3,11],[16,20],[32,-5],[-25,-29],[32,19],[33,-22],[34,0],[-25,30],[-39,4],[24,17],[-34,-1],[2,-23],[35,30],[11,5],[29,-5],[-10,12],[26,-28]],\"leading_perturb_denominator\":100003,\"exterior_inverted\":[[\"0\",\"69\",\"2025\"],[\"0\",\"138\",\"4371\"],[\"0\",\"1041/2\",\"200976\"],[\"0\",\"4369/2\",\"1106192\"],[\"0\",\"16401/2\",\"50401296\"],[\"0\",\"8328\",\"51449856\"],[\"0\",\"284946159/8158\",\"1154275532544/4079\"],[\"0\",\"262161/2\",\"12886016016\"],[\"0\",\"131208\",\"12902731776\"],[\"0\",\"133248\",\"13171163136\"],[\"0\",\"266496\",\"31727812608\"]],\"actual_perturb_numerators\":[[-3,14,-10],[-11,-10,9],[11,-6,-13],[10,-8,-14],[4,1,11],[-7,-15,15],[-5,6,3],[-2,-15,-12],[12,1,9],[-12,-13,-6],[-1,7,-7],[-13,-4,14],[6,7,2],[5,-3,-14],[4,2,-3],[10,-6,-6],[-8,-5,14],[-5,3,-3],[-3,-12,10],[12,-2,-5],[-10,14,13],[7,-15,-6],[4,6,-12],[14,12,-11],[2,13,12],[9,-13,-8],[-11,7,15],[-12,-10,-8],[-9,-8,13],[-4,-2,9],[-2,-14,-7],[-11,-10,-12],[4,-6,-4],[3,0,-2],[-6,-3,3],[5,8,-11],[-5,5,-14],[-6,4,1]],\"coordinate_sha256\":\"4492e552bf7b498154430538d2fe06ab912b68d8d79e7c198776112ac6fd69ee\",\"support_sha256\":\"b825e238e4ea480c56aa9a3afe5934f7fbef81d80ae62712ad78eff11167fc39\",\"cofactor_sha256\":\"190e3c8f7e72da42ebfa200ba92260773fd5fd31ba553863c187264ebe1625bd\",\"designated_facets\":[[0,1,27,28],[0,2,28,29],[0,3,30,31],[0,4,33,34],[1,2,29,30],[1,3,31,32],[1,4,34,35],[2,3,32,33],[2,4,35,36],[3,4,36,37],[5,6,27,28],[5,7,28,29],[5,8,30,31],[5,9,33,34],[6,7,29,30],[6,8,31,32],[6,9,34,35],[7,8,32,33],[7,9,35,36],[8,9,36,37],[10,11,27,28],[10,12,28,29],[10,13,30,31],[10,14,33,34],[11,12,29,30],[11,13,31,32],[11,14,34,35],[12,13,32,33],[12,14,35,36],[13,14,36,37],[15,16,27,28],[15,17,28,29],[15,18,30,31],[15,19,33,34],[16,17,29,30],[16,18,31,32],[16,19,34,35],[17,18,32,33],[17,19,35,36],[18,19,36,37],[20,21,27,28],[20,22,28,29],[20,23,30,31],[20,24,33,34],[21,22,29,30],[21,23,31,32],[21,24,34,35],[22,23,32,33],[22,24,35,36],[23,24,36,37]],\"full_facets\":null,\"leading_chain_edges\":187,\"leading_chain_span\":264},{\"k\":6,\"blocks\":6,\"spacing\":\"17592186044416\",\"eps_power\":144,\"local_s\":[\"1\",\"16\",\"256\",\"4096\",\"65536\",\"1048576\",\"17592186044417\",\"17592186044432\",\"17592186044672\",\"17592186048512\",\"17592186109952\",\"17592187092992\",\"35184372088833\",\"35184372088848\",\"35184372089088\",\"35184372092928\",\"35184372154368\",\"35184373137408\",\"52776558133249\",\"52776558133264\",\"52776558133504\",\"52776558137344\",\"52776558198784\",\"52776559181824\",\"70368744177665\",\"70368744177680\",\"70368744177920\",\"70368744181760\",\"70368744243200\",\"70368745226240\",\"87960930222081\",\"87960930222096\",\"87960930222336\",\"87960930226176\",\"87960930287616\",\"87960931270656\"],\"leading_perturb_numerators\":[[36,25],[-23,31],[13,-15],[-38,-15],[-33,1],[-26,-15],[-30,8],[-6,-3],[20,-1],[-34,4],[-21,15],[36,23],[23,-18],[4,17],[-31,26],[29,22],[9,-22],[-32,25],[13,-4],[-38,-13],[-7,12],[-3,12],[-36,-27],[16,-31],[24,21],[15,14],[29,-1],[2,14],[-21,1],[-37,24],[-20,12],[-22,-2],[18,-22],[40,-12],[-22,6],[22,-16]],\"leading_perturb_denominator\":100003,\"exterior_inverted\":[[\"0\",\"69\",\"2025\"],[\"0\",\"138\",\"4371\"],[\"0\",\"1041/2\",\"200976\"],[\"0\",\"4369/2\",\"1106192\"],[\"0\",\"16401/2\",\"50401296\"],[\"0\",\"8328\",\"51449856\"],[\"0\",\"284946159/8158\",\"1154275532544/4079\"],[\"0\",\"262161/2\",\"12886016016\"],[\"0\",\"131208\",\"12902731776\"],[\"0\",\"133248\",\"13171163136\"],[\"0\",\"4290707199/7678\",\"278095641636864/3839\"],[\"0\",\"4194321/2\",\"3298552709136\"],[\"0\",\"2097288\",\"3298820100096\"],[\"0\",\"2099328\",\"3303099334656\"],[\"0\",\"2131968\",\"3371817762816\"],[\"0\",\"4263936\",\"8122320027648\"]],\"actual_perturb_numerators\":[[-1,-10,-2],[5,9,6],[-9,1,-10],[-13,3,4],[5,-15,-11],[15,-7,-2],[-10,-8,-5],[-9,12,-10],[-6,5,4],[-9,8,-4],[-4,-7,-10],[2,-11,0],[15,9,-2],[3,-11,12],[-14,-14,-13],[3,0,-14],[8,-13,8],[-4,-13,11],[14,4,-9],[-10,10,6],[9,-1,8],[4,-2,-14],[-3,3,8],[3,15,-11],[12,1,5],[-14,5,-11],[14,-14,10],[-15,8,-14],[-8,7,-12],[-8,1,-6],[-13,4,-2],[3,4,8],[14,7,3],[-10,1,-4],[0,2,1],[-7,6,10],[-11,14,9],[-9,8,13],[8,-8,1],[9,-7,-1],[11,6,0],[6,14,15],[-13,10,-4],[-5,12,-13],[2,10,-2],[12,2,-9],[-5,-9,-1],[-4,2,3],[2,-4,-12],[-15,2,13],[3,-5,11],[0,12,10],[-6,5,-15],[1,-13,3]],\"coordinate_sha256\":\"d5dee8d7cd71c305f75263e4d5a1c28b2dabd3a5425f4830ac75d67d4d2011dc\",\"support_sha256\":\"7a81348a79efa626daf01da59deb6da861fd5b6ec6efff319d94898882070c2c\",\"cofactor_sha256\":\"80e7b003c48fbbb8b2dce9e7c5a92a66a6d823ab2077ec8d335f07d9a0650b42\",\"designated_facets\":[[0,1,38,39],[0,2,39,40],[0,3,41,42],[0,4,44,45],[0,5,48,49],[1,2,40,41],[1,3,42,43],[1,4,45,46],[1,5,49,50],[2,3,43,44],[2,4,46,47],[2,5,50,51],[3,4,47,48],[3,5,51,52],[4,5,52,53],[6,7,38,39],[6,8,39,40],[6,9,41,42],[6,10,44,45],[6,11,48,49],[7,8,40,41],[7,9,42,43],[7,10,45,46],[7,11,49,50],[8,9,43,44],[8,10,46,47],[8,11,50,51],[9,10,47,48],[9,11,51,52],[10,11,52,53],[12,13,38,39],[12,14,39,40],[12,15,41,42],[12,16,44,45],[12,17,48,49],[13,14,40,41],[13,15,42,43],[13,16,45,46],[13,17,49,50],[14,15,43,44],[14,16,46,47],[14,17,50,51],[15,16,47,48],[15,17,51,52],[16,17,52,53],[18,19,38,39],[18,20,39,40],[18,21,41,42],[18,22,44,45],[18,23,48,49],[19,20,40,41],[19,21,42,43],[19,22,45,46],[19,23,49,50],[20,21,43,44],[20,22,46,47],[20,23,50,51],[21,22,47,48],[21,23,51,52],[22,23,52,53],[24,25,38,39],[24,26,39,40],[24,27,41,42],[24,28,44,45],[24,29,48,49],[25,26,40,41],[25,27,42,43],[25,28,45,46],[25,29,49,50],[26,27,43,44],[26,28,46,47],[26,29,50,51],[27,28,47,48],[27,29,51,52],[28,29,52,53],[30,31,38,39],[30,32,39,40],[30,33,41,42],[30,34,44,45],[30,35,48,49],[31,32,40,41],[31,33,42,43],[31,34,45,46],[31,35,49,50],[32,33,43,44],[32,34,46,47],[32,35,50,51],[33,34,47,48],[33,35,51,52],[34,35,52,53]],\"full_facets\":null,\"leading_chain_edges\":396,\"leading_chain_span\":560}]}")

def check_mixed(W):
    k=W['k'];t=W['blocks'];A,Z,Q=targets(k);S=list(map(F,W['local_s']));n=len(S);m=len(Q)
    B=[(a**3+F(u,W['leading_perturb_denominator']),a**4+F(v,W['leading_perturb_denominator'])) for a,(u,v) in zip(A*t,W['leading_perturb_numerators'])]
    eps=F(1,2**W['eps_power']);P0=localstock(A,Q,S,B,eps)
    P=[add(x,tuple(eps**3*F(a,17) for a in v)) for x,v in zip(P0,W['actual_perturb_numerators'])]
    assert hashlib.sha256(json.dumps([list(map(str,p)) for p in P],separators=(',',':')).encode()).hexdigest()==W['coordinate_sha256']
    FC=faces([inverse(p) for p in P]);assert len(FC)==W['full_facets'] and all(len(T)==4 for T in FC)
    pair=set();triple=set();by=collections.defaultdict(set)
    for T in FC:
        L=tuple(i for i in T if i<n);E=tuple(i for i in T if i>=n+2)
        if len(L)==len(E)==2:pair.add(L)
        if len(L)==3 and len(E)==1:
            triple.add(L);by[E[0]].add(L)
    nh=0;cursor=0
    for w,T in by.items():
        d=[sub(p,P[w]) for p in P[:n]]
        R=[sc(p,1/norm2(p)) for p in d];F3=faces(R)
        assert T<=set(F3) and len(T)<=2*n-4
        nh+=len(F3);cursor+=len(T)
    bm=lambda e:sum(1<<i for i in e)
    E2=list(map(bm,pair));E3=list(map(bm,triple));E3by=[list(map(bm,T)) for T in by.values()]
    best=0;maxs=[];induced=0;ineq3=0;cnt2=0;cnt3=0
    rng=random.Random(719+k);weights=[[rng.randrange(0,40) for _ in range(n)] for _ in range(10)];bw=[0]*len(weights)
    for S in range(1<<n):
        q=S.bit_count();x=sum((f&S)==f for f in E2);y=sum((f&S)==f for f in E3)
        assert not x or x*x<2*m*q*q
        assert y<=2*m*q
        for T in E3by:
            z=sum((f&S)==f for f in T)
            assert z<=2*q
            ineq3+=1
        induced+=1;cnt2+=x;cnt3+=y
        if x or y:continue
        if q>best:best=q;maxs=[]
        if q==best:maxs.append([i for i in range(n) if S>>i&1])
        for w,z in enumerate(weights):
            v=sum(z[i] for i in range(n) if S>>i&1);bw[w]=max(bw[w],v)
    assert best<=k
    for w,z in zip(weights,bw):
        # z >= (5sqrt2/54) sum(w)/sqrt(m), exact squared check.
        assert (54*z)**2*m>=50*sum(w)**2
    return dict(k=k,n=n,m=m,pairs=len(pair),triples=len(triple),triple_occurrences=cursor,inv_hull_facets=nh,exteriors_with_triples=len(by),induced_subsets=induced,per_exterior_induced_checks=ineq3,induced_pair_counts=cnt2,induced_triple_counts=cnt3,alpha=best,max_sets=maxs,weighted_tests=[dict(weights=w,best=z) for w,z in zip(weights,bw)])
def mainmix():
    for W in STOCKS['witnesses']:
        if W['full_facets'] is not None:print(json.dumps(check_mixed(W),separators=(',',':')),flush=True)
if __name__=='__main__':mainmix()
