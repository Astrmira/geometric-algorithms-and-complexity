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

from math import isqrt
def line_targets(k):
    A=[F(16**i) for i in range(k)]
    for power in range(8,64):
        Z=[]
        for i,j in combinations(range(k),2):
            a,b=A[i],A[j];C=4*a*(a+2*b);assert C.denominator==1
            R=F(isqrt(int(C)*2**(2*power))+1,2**power)
            gam=(R-C/R)/2;delta=2*a+(R+C/R)/2;u=b+delta
            assert gam>0
            m=2*a+b+u;h=a*a+2*a*(b+u)+b*u;xi=a*a*(b+u)+2*a*b*u
            lo=(m-gam)/2;hi=(m+gam)/2
            assert lo*hi==h and lo+hi==m and 0<lo<hi
            if u>=2*b or any((s-a)**2*(s-b)*(s-u)<=0 for s in A if s not in (a,b)):break
            Z.append((lo,hi,m,h,xi,i,j,u))
        else:
            Z.sort()
            if all(x[1]<y[0] for x,y in zip(Z,Z[1:])):return A,Z,power
    raise ValueError('no rational disjoint intervals')
def line_lead(k,t,rng):
    A,Z,rpow=line_targets(k);D=16*A[-1]**2
    S=[D*b+a for b in range(t) for a in A]
    U=[a for b in range(t) for a in A];n=len(S)
    ts=[q for z in Z for q in z[:2]]
    for epow in range(8*k,20*k):
        eta=F(1,2**epow);Q=[(F(0),eta*z/(1+eta*eta*z*z),1/(1+eta*eta*z*z)) for z in ts]
        E=outer_edges(Q)
        for r,z in enumerate(Z):
            lo,hi,m,h,*_=z
            assert eta*eta*h<1
            M=eta*m/(1-eta*eta*h);H=1/(1-eta*eta*h)
            assert tuple(j for j,q in enumerate(Q) if M*q[1]+q[2]==H)==(2*r,2*r+1)
            assert max(M*q[1]+q[2] for q in Q)==H
        for trial in range(20):
            shift=[(rng.randrange(-30,31),rng.randrange(-30,31)) for _ in S];den=F(100003)
            B=[(eta*a**3+eta*eta*F(x,den),s*s-eta*eta*a**4+eta*eta*F(y,den)) for a,s,(x,y) in zip(U,S,shift)]
            chains={};ok=True
            for (i,j),v in E.items():
                h=max(dot(v,q[1:]) for q in Q)
                heights=[dot(v,b)-h*s*s for b,s in zip(B,S)]
                C,tr=hull_pair_chain(S,heights)
                if tr:ok=False;break
                chains[(i,j)]=C
            if not ok:continue
            if any((block*k+z[5],block*k+z[6]) not in chains[(2*r,2*r+1)] for r,z in enumerate(Z) for block in range(t)):continue
            return A,Z,D,S,B,ts,Q,chains,eta,shift,rpow
    raise ValueError('no lead')
def physical_stock(S,B,ts,eta,eps):
    P=[(eps*s,eps*eps*b[0],eps*eps*b[1]) for s,b in zip(S,B)]
    P += [(F(0),-eps,F(0)),(F(0),F(0),-eps)]
    P += [(F(0),eta*z,F(1)) for z in ts]
    return P
def actual_line2(Z,S,P,eps,k,t):
    n=len(S);V=[norm2(p) for p in P];W={}
    for r,z in enumerate(Z):
        i,j=z[5:7];w1=n+2+2*r;w2=w1+1
        for block in range(t):
            a=k*block+i;b=k*block+j
            def row(i,j):
                d=sub(P[i],P[j]);return eps*d[0],d[1],V[i]-V[j],-d[2]
            coeff=solve3([row(a,l) for l in (b,w1,w2)])
            if coeff is None:return None
            X,M,K=coeff;val=[eps*X*p[0]+M*p[1]+p[2]+K*v for p,v in zip(P,V)];z0=val[a]
            if max(val)!=z0 or tuple(l for l,x in enumerate(val) if x==z0)!=(a,b,w1,w2):return None
            W[(a,b,w1,w2)]=(X,M,K,z0)
    return W
def main_line2():
    rng=random.Random(823715);stats=collections.Counter();out=[]
    sha=lambda x:hashlib.sha256(json.dumps(x,separators=(',',':')).encode()).hexdigest()
    for k in (3,4,5,6):
        t=k;A,Z,D,S,B,ts,Q,chains,eta,shift,rpow=line_lead(k,t,rng);n=len(S)
        for ex in range(40*k,70*k):
            eps=F(1,2**ex);P=physical_stock(S,B,ts,eta,eps);W=actual_line2(Z,S,P,eps,k,t)
            if W is None:continue
            R=[introw(inverse(p)) for p in P];C={T:supporting_candidate(R,T) for T in W}
            assert all(C.values())
            assert all(p[0]==0 and p[2]==1 for p in P[n+2:])
            stats['stocks']+=1;stats['designated_facets']+=len(W);stats['strict_outsiders']+=len(W)*(len(P)-4)
            stats['max_eps_power']=max(stats['max_eps_power'],ex);stats['exterior_normals']+=len(chains)
            full=None
            if k<=4:
                F4=faces([inverse(p) for p in P]);assert set(W)<=set(F4)
                bad=sum(len(T)!=4 for T in F4);full=dict(facets=len(F4),nonsimplex=bad);stats['complete_facets']+=len(F4)
                all2=set()
                for T in F4:
                    if len(T)!=4:continue
                    loc=tuple(i for i in T if i<n);ext=tuple(i-n-2 for i in T if i>=n+2)
                    if len(loc)==len(ext)==2:
                        assert ext in chains and loc in chains[ext]
                        all2.add(loc)
                full['all_line_two_two_pairs']=len(all2)
            out.append(dict(k=k,blocks=t,spacing=str(D),root_approx_power=rpow,eta=str(eta),eps_power=ex,exterior_line_parameters=list(map(str,ts)),leading_perturb_numerators=shift,leading_perturb_denominator=100003,coordinate_sha256=sha([list(map(str,p)) for p in P]),support_sha256=sha([(T,list(map(str,v))) for T,v in W.items()]),cofactor_sha256=sha([(T,list(map(str,v))) for T,v in C.items()]),designated=sorted(W),full=full))
            break
        else:raise ValueError(('no actual',k))
    print(json.dumps(dict(summary=dict(stats),witnesses=out),separators=(',',':')),flush=True)
if __name__=='__main__':main_line2()
