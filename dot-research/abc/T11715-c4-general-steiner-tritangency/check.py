from fractions import Fraction as F
from itertools import combinations, product
from math import gcd,lcm
import random

def sg(x): return (x>0)-(x<0)
def dot(a,b): return sum(x*y for x,y in zip(a,b))
def add(a,b): return tuple(x+y for x,y in zip(a,b))
def sub(a,b): return tuple(x-y for x,y in zip(a,b))
def mul(a,c): return tuple(x*c for x in a)
def cr(a,b): return a[0]*b[1]-a[1]*b[0]
def cr3(a,b): return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def det(a,b,c): return dot(cr3(a,b),c)
def cm(a,b): return (a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0])
def conj(a): return (a[0],-a[1])
def circ(t): return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def powc(z,k):
    a=(F(1),F(0))
    for _ in range(k):a=cm(a,z)
    return a
def solve(a,b):
    m=[list(r)+[v] for r,v in zip(a,b)]
    for j in range(len(b)):
        k=next(k for k in range(j,len(b)) if m[k][j])
        m[k],m[j]=m[j],m[k]
        d=m[j][j];m[j]=[v/d for v in m[j]]
        for k in range(len(b)):
            if k!=j:
                d=m[k][j];m[k]=[v-d*w for v,w in zip(m[k],m[j])]
    return tuple(r[-1] for r in m)
def coeff(x):
    u,v=x
    return (u*u-v*v,2*u*v,u,v,F(1))
def normint(v):
    den=lcm(*(x.denominator for x in v))
    z=tuple(int(x*den) for x in v)
    g=gcd(*z)
    assert g
    return tuple(x//g for x in z)
def circfit_weights(p):
    m=[(F(1),*x) for x in p]
    w=tuple((-1)**i*det(*(m[:i]+m[i+1:])) for i in range(4))
    assert all(w)
    assert all(sum(w[i]*m[i][j] for i in range(4))==0 for j in range(3))
    return w
def line_rows(pts,vals):
    ids=list(combinations(range(len(pts)),4))
    rows=[];weights=[]
    for A in ids:
        w=circfit_weights([pts[i] for i in A])
        v=tuple(sum(w[k]*vals[i][j] for k,i in enumerate(A)) for j in range(3))
        rows.append(normint(v));weights.append(w)
    return ids,rows,weights
def signs(ids,rows):
    pp=[sg(cr(a[:2],b[:2])) for a,b in combinations(rows,2)]
    assert all(pp)
    td=[]
    for (A,a),(B,b),(C,c) in combinations(zip(ids,rows),3):
        d=sg(det(a,b,c))
        assert (d==0)==(len(set(A+B+C))<=5)
        td.append(d)
    return pp,td
def model0(z,k,shift=(F(0),)*5):
    z2=cm(z,z)
    return (*z2,2*powc(z,k)[0]+dot(shift,coeff(z)))
def radial(z,e,k):
    return mul(z,1+e*powc(z,k)[0])
def moving(z,e):
    # Order-four non-conic cos5 perturbation on a moving affine ellipse.
    a,b=radial(z,e**4,5)
    return ((1+e)*a+e*b+e*e, e*e*a+(1-e/2)*b-e)
def fit_ellipse(anchors,fn,e):
    ps=[fn(z,e) for z in anchors]
    c=solve([coeff(x) for x in ps],[-dot(x,x) for x in ps])
    for x in ps: assert dot(x,x)+dot(c,coeff(x))==0
    assert c[0]*c[0]+c[1]*c[1]<1
    return c
def moving_values(zs,anchors,e):
    c=fit_ellipse(anchors,moving,e)
    pts=[moving(z,e) for z in zs]
    vals=[(*coeff(x)[:2],(dot(x,x)+dot(c,coeff(x)))/e**4) for x in pts]
    return pts,vals,c
def leading_shift(anchors):
    return solve([coeff(x) for x in anchors],[-2*powc(x,5)[0] for x in anchors])
def geometry_patterns(rows,spd=None):
    # All strict affine arrangement topes by the sectors at every vertex.
    # If spd given, all vertices tested strictly inside the actual SPD domain.
    st=set();verts=set()
    for a,b in combinations(rows,2):
        x,y,d=cr3(a,b)
        assert d
        if d<0:x,y,d=-x,-y,-d
        g=gcd(x,y,d);P=(x//g,y//g,d//g)
        verts.add(P)
    for P in verts:
        if spd is not None:
            B=(F(P[0],P[2]),F(P[1],P[2]))
            assert spd(B)
        ss=[sg(dot(a,P)) for a in rows];zero=[i for i,y in enumerate(ss) if not y]
        assert len(zero)>=2
        for j in zero:
            a,b,_=rows[j]
            v=(-b,a)
            for direction in [-1,1]:
              for side in [-1,1]:
                s=list(ss)
                for k in zero:
                    s[k]=side if k==j else direction*sg(dot(rows[k][:2],v))
                    assert s[k]
                st.add(tuple(s))
    return st,len(verts)
def reqs(ids,weights,pts):
    im={A:i for i,A in enumerate(ids)}
    r=[]
    for p,q in combinations(range(len(pts)),2):
        d=sub(pts[q],pts[p])
        pos=[j for j in range(len(pts)) if j not in (p,q) and cr(d,sub(pts[j],pts[p]))>0]
        neg=[j for j in range(len(pts)) if j not in (p,q) and cr(d,sub(pts[j],pts[p]))<0]
        assert len(pos)+len(neg)==len(pts)-2
        s=[]
        for a in pos:
          for b in neg:
            A=tuple(sorted([p,q,a,b]));i=im[A]
            sign=sg(weights[i][A.index(a)])
            assert sign==sg(weights[i][A.index(b)])
            s.append((i,sign))
        if s: r.append(tuple(sorted(s)))
    return r
def reqmask(patterns,req):
    masks=set()
    for s in patterns:
        masks.add(sum(1<<j for j,L in enumerate(req) if all(s[i]==v for i,v in L)))
    return masks
def cover(masks,N):
    target=(1<<N)-1
    ms=[m for m in masks if not any(m!=b and m|b==b for b in masks)]
    states={0}
    for k in range(1,N+1):
        states={s|m for s in states for m in ms}
        if target in states:return k
    raise AssertionError
def trig_line_check(A,rows,zs):
    for ids,L in zip(A,rows):
        e4=(F(1),F(0));e1=(F(0),F(0))
        for i in ids:
            e4=cm(e4,zs[i]);e1=add(e1,zs[i])
        v1=mul(sub(e4,(F(1),F(0))),F(1,2))
        v2=cm((F(0),F(-1,2)),add(e4,(F(1),F(0))))
        v3=sub(cm(e4,e1),conj(e1))
        V=(v1,v2,v3)
        for i,j in combinations(range(3),2):assert mul(V[i],L[j])==mul(V[j],L[i])

from functools import cmp_to_key

def detn(A):
    M=[list(r) for r in A];d=F(1)
    for j in range(len(M)):
        i=next((i for i in range(j,len(M)) if M[i][j]),None)
        if i is None:return F(0)
        if i!=j:M[i],M[j]=M[j],M[i];d=-d
        p=M[j][j];d*=p
        for i in range(j+1,len(M)):
            a=M[i][j]/p
            if a:M[i][j:]=[x-a*y for x,y in zip(M[i][j:],M[j][j:])]
    return d

def matrix_rank(A):
    M=[list(r) for r in A];rank=0
    for j in range(len(M[0])):
        i=next((i for i in range(rank,len(M)) if M[i][j]),None)
        if i is None:continue
        M[i],M[rank]=M[rank],M[i]
        p=M[rank][j]
        for i in range(rank+1,len(M)):
            a=M[i][j]/p
            if a:M[i][j:]=[x-a*y for x,y in zip(M[i][j:],M[rank][j:])]
        rank+=1
        if rank==len(M):break
    return rank

def hull_faces_and_3sets(X):
    # X homogeneous 6-vector, general linear position.
    n=len(X);D={}
    def sd(I):
        if I not in D:D[I]=sg(detn([X[i] for i in I]))
        assert D[I]
        return D[I]
    forbidden=set()
    for A in combinations(range(n),7):
        w=[sg((-1)**i*sd(A[:i]+A[i+1:])) for i in range(7)]
        p=tuple(a for a,s in zip(A,w) if s==1);q=tuple(a for a,s in zip(A,w) if s==-1)
        assert sorted((len(p),len(q)))==[3,4]
        forbidden.add(p if len(p)==3 else q)
    facets=[]
    faces=set()
    for I in combinations(range(n),5):
        sides=[]
        for j in range(n):
            if j in I:continue
            K=tuple(sorted(I+(j,)))
            # Sorted rows to original I followed j, permutation sign.
            sides.append(sd(K)*(-1)**sum(i>j for i in I))
        if all(x==sides[0] for x in sides):
            facets.append(I)
            faces.update(combinations(I,3))
    all3=set(combinations(range(n),3))-forbidden
    assert all3==faces
    assert len(all3)==2*n*n-12*n+20
    return all3,len(facets),len(forbidden),len(D)

def anglecmp(a,b):
    if a==b:return 0
    def half(z):return int(z[1]<0 or (z[1]==0 and z[0]<0))
    A,B=half(a),half(b)
    if A!=B:return sg(A-B)
    return -sg(cr(a,b))
def runs(S,n):
    t=set(S);return sum(i in t and (i-1)%n not in t for i in range(n))
def trace_req(S,n,ids,weights):
    labels=[-1 if i in S else 1 for i in range(n)]
    R=[]
    for j,(A,w) in enumerate(zip(ids,weights)):
        v=[labels[i]*sg(x) for i,x in zip(A,w)]
        if all(t==v[0] for t in v):R.append((j,v[0]))
    return R
def feasible(S,n,ids,weights,topes):
    R=trace_req(S,n,ids,weights)
    return any(all(t[i]==v for i,v in R) for t in topes)
rng=random.Random(31881)
banks,facets,total_faces,nonfaces,rank6_checks,sign_extra,sign_base,ranks,jetrows=0,0,0,0,0,0,0,0,0
# Generic planar Veronese (not just convex) and effective analytic profile lifts.
for n in [7,8,9,10,11]:
    pts=[(F(rng.randint(-500,500),rng.randint(10,200)),F(rng.randint(-500,500),rng.randint(10,200))) for _ in range(n)]
    X=[(F(1),x,y,x*x,x*y,y*y) for x,y in pts]
    T,Fc,U,D=hull_faces_and_3sets(X)
    banks+=1;facets+=Fc;total_faces+=len(T);nonfaces+=U;rank6_checks+=D
for n in [7,8]:
  for m in [3,4,5]:
    zs=sorted([circ(F(rng.randint(-700,700),rng.randint(50,300))) for _ in range(n)],key=cmp_to_key(anglecmp))
    assert len(set(zs))==n
    pts=zs
    vals=[model0(z,m) for z in zs]
    X=[(F(1),*p,*v) for p,v in zip(pts,vals)]
    T,Fc,U,D=hull_faces_and_3sets(X)
    banks+=1;facets+=Fc;total_faces+=len(T);nonfaces+=U;rank6_checks+=D
    ids,R,ws=line_rows(pts,vals)
    _,RN,_=line_rows(pts,[(a,b,-c) for a,b,c in vals])
    pp,_=geometry_patterns(R);pmask,_=geometry_patterns(RN)
    ep=en=0
    for S in combinations(range(n),3):
        p=feasible(S,n,ids,ws,pp);q=feasible(S,n,ids,ws,pmask)
        if runs(S,n)<=2:
            assert p and q and S in T
            sign_base+=1
        else:
            assert not(p and q)
            assert (p or q)==(S in T)
            ep+=p;en+=q
            sign_extra+=1
    assert ep+en==(n-4)*(n-5)

# Exact low-Fourier Hermite Jacobian ranks for nonnegative support functions
# with varied multiple contact patterns. h chosen as product of chord
# powers, nonlow whenever sum half-multiplicities >=3.
def la_mul(A,B):
    C={}
    for i,a in A.items():
        for j,b in B.items():C[i+j]=add(C.get(i+j,(F(0),F(0))),cm(a,b))
    return C
def la_eval(P,z,j):
    out=(F(0),F(0))
    for k,a in P.items():
        zz=powc(z,k) if k>=0 else conj(powc(z,-k))
        t=cm(a,zz)
        for _ in range(j):t=mul(( -t[1],t[0]),k)
        out=add(out,t)
    assert out[1]==0
    return out[0]
low=[{0:(F(1),F(0))},
     {1:(F(1,2),F(0)),-1:(F(1,2),F(0))},
     {1:(F(0),F(-1,2)),-1:(F(0),F(1,2))},
     {2:(F(1,2),F(0)),-2:(F(1,2),F(0))},
     {2:(F(0),F(-1,2)),-2:(F(0),F(1,2))}]
for m in [(2,2,2),(2,2,2,2),(4,2),(4,4),(2,4,2),(6,2),(2,2,2,2,2),(4,2,2,2)]:
  for rep in range(4):
    r=len(m)
    z=[circ(F(i+rep, r+3)) for i in range(r)]
    P={0:(F(1),F(0))}
    for a,q in zip(z,m):
        D={-1:mul(a,-1),0:(F(2),F(0)),1:mul(conj(a),-1)}
        for _ in range(q//2):P=la_mul(P,D)
    J=[]
    for i,(a,q) in enumerate(zip(z,m)):
        assert la_eval(P,a,q)>0
        for j in range(q):
            assert la_eval(P,a,j)==0
            jj=[la_eval(L,a,j) for L in low]+[F(0)]*r
            jj[5+i]=la_eval(P,a,j+1)
            J.append(jj)
            jetrows+=1
    assert matrix_rank(J)==r+min(5,sum(m)-r)
    ranks+=1
print("MATCH",banks,facets,total_faces,nonfaces,rank6_checks,sign_base,sign_extra,ranks,jetrows)
