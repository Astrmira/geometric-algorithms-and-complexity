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

def cross3(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def qgeneric(Q):
    return all(det([introw(Q[i]) for i in ids])!=0 for ids in combinations(range(len(Q)),4))
def reflect(x,w):return sub(x,sc(w,2*dot(x,w)/norm2(w)))
def proj_pair_check(P,n,ext_start,Q,FC):
    E=collections.defaultdict(set);st=collections.Counter()
    for f in FC:
        if len(f)!=4:continue
        L=tuple(i for i in f if i<n);W=tuple(i-ext_start for i in f if i>=ext_start)
        if len(L)==len(W)==2:E[W].add(L)
    d=(F(1),F(0),F(0))
    for (j,k),T in E.items():
        w1=P[ext_start+j];w2=P[ext_start+k];qdiff=sub(Q[j],Q[k])
        u0=sc(w1,-1/norm2(w1));b=sub(w2,w1);z2=sc(b,1/norm2(b));L=sub(u0,z2)
        cod=[dot(L,L)]
        assert reflect(L,w1)==sc(qdiff,norm2(w2)/norm2(sub(w2,w1)))
        Y=[]
        for p in P[:n]:
            u=sub(p,w1);z=sub(sc(u,1/norm2(u)),z2);a=dot(L,z);assert a>0
            Y.append(sc(z,1/a))
        # The actual projected face graph is checked independently by
        # existence of a strict supporting line in the chart; for the
        # parallel case choose the segment's candidate in-plane normal.
        for i,j0 in T:
            r=sub(Y[j0],Y[i]);assert any(r)
            v=cross3(r,L);assert any(v)
            Z=[dot(v,sub(p,Y[i])) for p in Y]
            assert tuple(i0 for i0,x in enumerate(Z) if x==0)==(i,j0)
            assert min(Z)==0 or max(Z)==0
            st['pair_chart_supports']+=1;st['chart_outsiders']+=n-2
        nd=cross3(d,qdiff)
        if not any(nd):
            deg=collections.Counter(i for e in T for i in e);assert max(deg.values())<=2
            st['parallel_pairs']+=1;st['parallel_edges']+=len(T)
            continue
        lim=[dot(nd,sub(q,Q[j])) for q in Q]
        if max(lim)>0:nd=sc(nd,-1);lim=[-v for v in lim]
        assert max(lim)==0
        N=reflect(nd,w1)
        assert dot(N,L)==0
        D=reflect(d,w1);e=sub(D,sc(L,dot(D,L)/norm2(L)));assert any(e)
        assert dot(N,e)==0
        X=[dot(e,y) for y in Y];H=[dot(N,y) for y in Y]
        assert all(a<b for a,b in zip(X,X[1:]))
        for i,j0 in T:
            v=[(H[l]-H[i])*(X[j0]-X[i])-(H[j0]-H[i])*(X[l]-X[i]) for l in range(n)]
            assert max(v)==0 and tuple(l for l,x in enumerate(v) if x==0)==(i,j0)
        span=sum(j0-i for i,j0 in T);assert span<=n-1
        st['nonparallel_ext_pairs']+=1;st['nonparallel_edges']+=len(T);st['chain_span']+=span
    st['distinct_pairs']=len(set(e for T in E.values() for e in T))
    return st
def fixedQ():
    Q=[(F(0),F(0),F(1)),(F(1),F(0),F(2)),(F(0),F(-1),F(0)),(F(1),F(-1),F(0))]
    rng=random.Random(91237)
    while len(Q)<6:
        q=(F(rng.randrange(-20,21),7),F(rng.randrange(-6,0),7),F(rng.randrange(-20,21),5))
        if qgeneric(Q+[q]):Q.append(q)
    assert qgeneric(Q)
    return Q
def flatstock(S,Q,eps,power):
    P=[(eps*s,-eps**power*s*s,eps**power*F(i*i+1,17)) for i,s in enumerate(S)]
    P +=[(F(0),-eps,F(0)),(F(0),-eps,eps)]
    P +=[sc(q,1/norm2(q)) for q in Q]
    return P
def flatsupport(P,n,eps,power,a,b):
    w1=n+2;w2=w1+1;V=[norm2(p) for p in P]
    def row(i,j):
        z=sub(P[i],P[j]);return eps**(power-1)*z[0],eps**(power-1)*z[2],eps**(power-1)*(V[i]-V[j]),-z[1]
    C=solve3([row(a,j) for j in (b,w1,w2)])
    if C is None:return None
    X,U,K=C
    Z=[eps**(power-1)*(X*p[0]+U*p[2]+K*v)+p[1] for p,v in zip(P,V)]
    return C if tuple(i for i,x in enumerate(Z) if x==max(Z))==(a,b,w1,w2) else None
def parallelstock(S,Q,eps,power):
    n=len(S);P=[];sel=(2,3)
    for i,s in enumerate(S):
        u=eps*s;v=eps**power*F(i+1,11);z=u*u+v*v;d=1+z
        a=(u/d,-z/d,v/d)
        if i not in sel:a=add(a,(F(0),eps**power,F(0)))
        P.append(a)
    P +=[(F(0),eps,F(0)),(F(0),eps,eps)]
    P +=[sc(q,1/norm2(q)) for q in Q]
    Z=[-p[1]-norm2(p) for p in P]
    assert tuple(i for i,x in enumerate(Z) if x==max(Z))==sel+(n+4,n+5)
    R=[introw(inverse(p)) for p in P]
    assert supporting_candidate(R,sel+(n+4,n+5))
    return P
def maingeneric():
    Q=fixedQ();S=list(map(F,(-5,-3,-1,1,3,5)));n=len(S);out=[];total=collections.Counter()
    for pow0 in (3,6,9):
        for k in range(8,24):
            eps=F(1,2**k);P=flatstock(S,Q,eps,pow0)
            C={T:flatsupport(P,n,eps,pow0,*T) for T in zip(range(n-1),range(1,n))}
            if not all(C.values()):continue
            R=[introw(inverse(p)) for p in P]
            if not all(supporting_candidate(R,T+(n+2,n+3)) for T in C):continue
            F4=faces([inverse(p) for p in P]);st=proj_pair_check(P,n,n+2,Q,F4)
            st['complete_facets']=len(F4);st['verified_adjacent']=len(C);total.update(st)
            out.append(dict(type='flat_second_jet',power=pow0,eps=str(eps),stats=dict(st)))
            break
        else:raise ValueError('no flat')
    eps=F(1,2**12);P=parallelstock(S,Q,eps,6);F4=faces([inverse(p) for p in P]);st=proj_pair_check(P,n,n+2,Q,F4)
    assert st['parallel_edges']>0
    st['complete_facets']=len(F4);total.update(st);out.append(dict(type='parallel',power=6,eps=str(eps),stats=dict(st)))
    rng=random.Random(89171)
    for k in (3,4):
        t=k;A,Z,Q0,D,S,B,shift,chains=lead(k,t,rng);n=len(S)
        for _ in range(100):
            Q=[add(q,(F(rng.randrange(-20,21),1009),F(0),F(0))) for q in Q0]
            if qgeneric(Q):break
        else:raise ValueError('generic exterior')
        eps=F(1,2**(24*k));P=localstock(A,Q,S,B,eps);C=actual2(A,Z,Q,S,B,P,eps,k,t);assert C
        R=[introw(inverse(p)) for p in P];assert all(supporting_candidate(R,T) for T in C)
        F4=faces([inverse(p) for p in P]);assert set(C)<=set(F4)
        st=proj_pair_check(P,n,n+2,Q,F4);st['complete_facets']=len(F4);st['designated']=len(C);total.update(st)
        out.append(dict(type='generic_exterior_clique_blocks',k=k,eps=str(eps),stats=dict(st),Q=[list(map(str,q)) for q in Q],leading_perturb_numerators=shift))
    print(json.dumps(dict(fixed_exterior_q=[list(map(str,q)) for q in fixedQ()],summary=dict(total),stocks=out),separators=(',',':')),flush=True)
if __name__=='__main__':maingeneric()
