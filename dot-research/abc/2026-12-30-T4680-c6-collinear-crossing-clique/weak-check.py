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

def cross3(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def collinear(a,b,c):return not any(cross3(sub(b,a),sub(c,a)))
def onseg(a,b,c):
    return collinear(a,b,c) and dot(sub(c,a),sub(c,b))<=0
def col_ref():
    A=ref_stock();top=A[:7]
    # Five interior labels on a common horizontal line; two additional
    # labels inside one boundary edge.
    top += [(F(i,6),F(1),F(1)) for i in (-2,-1,0,1,2)]
    top += [add(sc(A[0],F(j,3)),sc(A[1],F(3-j,3))) for j in (1,2)]
    assert len(top)==14
    return top+A[7:],len(top)
def max_col(A,AF):
    return max(sum(collinear(A[i],A[j],A[k]) for k in z) for z in AF for i,j in combinations(z,2))
def weak_drawing(A,nt,P,aug=()):
    AE,AC,AF=angular_graph(A);ell=max_col(A,AF);na=len(A)
    FC=faces([inverse(p) for p in P]);G={z:set() for z in AF if len(z)>3};E=set(AE);st=collections.Counter()
    for f,n in FC.items():
        L=[i for i in f if i<na];W=[i for i in f if i>=na]
        if not W or not L:continue
        st['crossing']+=1
        if len(f)!=4:
            st['nonsimplex']+=1
            continue
        st['local'+str(len(L))+'_ext'+str(len(W))]+=1
        for e in combinations(L,2):
            st['pairs']+=1
            if e in AE:continue
            assert e in AC,('not cofacial',e,f)
            z,=[z for z in AF if set(e)<=set(z)]
            assert len(z)>3
            G[z].add(e);E.add(e);st['nonedge_occurrences']+=1
    for e in aug:
        if e not in AE:
            z,=[z for z in AF if set(e)<=set(z)]
            G[z].add(e);E.add(e)
    # Include angular edge cliques in the local face drawing, so all
    # collinear overlaps and endpoint contacts are really inspected.
    for z,EE in G.items():
        EE=set(EE)|{e for e in AE if set(e)<=set(z)}
        for e,f in combinations(sorted(EE),2):
            if set(e)&set(f):
                who=tuple(set(e)&set(f))[0];x=tuple(set(e)-{who})[0];y=tuple(set(f)-{who})[0]
                if collinear(A[who],A[x],A[y]) and dot(sub(A[x],A[who]),sub(A[y],A[who]))>0:st['collinear_overlap']+=1
                continue
            assert not cross2(e,f,A),('proper cross',e,f,z)
            st['disjoint_pair_checks']+=1
            if any(onseg(A[e[0]],A[e[1]],A[l]) for l in f) or any(onseg(A[f[0]],A[f[1]],A[l]) for l in e):st['improper_meet_or_overlap']+=1
    st['facets']=len(FC);st['graph_edges']=len(E);st['max_line']=ell
    return st,FC,E,AF,AE
def skeleton(A,E,S,ell):
    T={e for e in E if set(e)<=S};B=set()
    for i,j in T:
        v=sub(A[j],A[i]);L=[k for k in S if onseg(A[i],A[j],A[k])]
        L.sort(key=lambda k:dot(sub(A[k],A[i]),v));assert L[0]==i and L[-1]==j
        B.update(tuple(sorted(e)) for e in zip(L,L[1:]))
    assert 2*len(T)<=ell*len(B)
    if len(S)>=3:assert len(B)<=3*len(S)-6
    elif len(S)==2:assert len(B)<=1
    else:assert not B
    return len(T),len(B)
def kcolor(n,E,k):
    N=[set() for _ in range(n)]
    for a,b in E:N[a].add(b);N[b].add(a)
    C=[-1]*n
    def rec():
        left=[i for i in range(n) if C[i]<0]
        if not left:return True
        i=max(left,key=lambda j:(len({C[x] for x in N[j] if C[x]>=0}),len(N[j])))
        for c in range(k):
            if any(C[x]==c for x in N[i]):continue
            C[i]=c
            if rec():return True
        C[i]=-1;return False
    if not rec():return None
    assert all(C[i]!=C[j] for i,j in E)
    return C
def ctl(A,nt,P,aug,rng):
    st,FC,E,AF,AE=weak_drawing(A,nt,P,aug);ell=st['max_line']
    assert ell>=5
    for k in range(1,len(A)+1):
        for _ in range(3):
            S=set(rng.sample(range(len(A)),k));m,r=skeleton(A,E,S,ell);st['subset_checks']+=1;st['induced_edges_sum']+=m;st['skeleton_edges_sum']+=r
    C=kcolor(len(A),E,3*ell);assert C
    return st,FC,E,C
def main_col():
    A,nt=col_ref();rng=random.Random(928571);total=collections.Counter();W=[]
    for k in (3,6,9):
      for rep in range(2):
        for attempt in range(10):
            eps=F(1,2**(7+attempt));P=perturb_stock(A,nt,eps,k,rng)
            st,FC,E,C=ctl(A,nt,P,(),rng)
            if st['nonsimplex'] or not st['local2_ext2'] or not st['improper_meet_or_overlap']:continue
            total.update({a:b for a,b in st.items() if a!='max_line'});total['max_line']=max(total['max_line'],st['max_line']);total['stocks']+=1
            if rep==0:W.append(dict(power=k,eps=str(eps),P=[list(map(str,p)) for p in P],stats=dict(st),colors=C))
            break
        else:raise ValueError(('no',k,rep))
    n=len(A);eps=F(1,1024);tie=tuple(range(7,12));ext=tuple(range(n,n+6))
    P=[spherical_top(a,eps) if i in tie else add(spherical_top(a,eps),(F(0),F(0),-eps**6)) for i,a in enumerate(A[:nt])]
    P += [sc(a,eps) for a in A[nt:]]+exterior(eps)
    s,FC,E,C=ctl(A,nt,P,[(7,8)],rng);assert tie+ext in FC
    print(json.dumps(dict(reference=[list(map(str,a)) for a in A],summary=dict(total),witnesses=W),separators=(',',':')),flush=True)
    print(json.dumps(dict(nonsimplex=dict(eps=str(eps),tie=tie,ext=ext,facet=tie+ext,normal=list(map(str,FC[tie+ext])),chosen_pair=[7,8],stats=dict(s),colors=C)),separators=(',',':')),flush=True)
if __name__=='__main__':main_col()
