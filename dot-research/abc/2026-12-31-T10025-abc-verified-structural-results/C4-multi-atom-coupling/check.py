from fractions import Fraction as F
from itertools import product
def base(t):
    if t is None:return F(-2),F(0)
    return 2*(1-t*t)/(1+t*t),2*t/(1+t*t)
def bt(t):return -8*t/(1+t*t)**2,2*(1-t*t)/(1+t*t)**2
def add(a,b):return a[0]+b[0],a[1]+b[1]
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def rot(a):return -a[1],a[0]
def mat(Q,a,b):return Q[0]*a[0]*b[0]+Q[1]*(a[0]*b[1]+a[1]*b[0])+Q[2]*a[1]*b[1]
def conv(P):
    return all(det(sub(P[(i+1)%len(P)],P[i]),sub(w,P[i]))>0 for i in range(len(P)) for j,w in enumerate(P) if j not in (i,(i+1)%len(P)))
def extrema(Q,a,b,P):
    c=sub(b,a);z=rot(c);den=dot(c,c)
    cc,cz,zz=mat(Q,c,c),mat(Q,c,z),mat(Q,z,z)
    hi=[];lo=[]
    for w in P:
        if w==a or w==b:continue
        v=(w[0]-(a[0]+b[0])/2,w[1]-(a[1]+b[1])/2)
        X,Y=dot(v,c),dot(v,z);assert Y
        D=-zz*Y-2*cz*X-cc*(X*X-den*den/4)/Y
        (hi if Y>0 else lo).append(D)
    return max(hi),min(lo)
c1=(F(-9,10),F(0));c2=(F(9,10),F(0));r2=F(73,100)
def setup(theta):
    C=(1-theta*theta)/(1+theta*theta);S=2*theta/(1+theta*theta)
    def R(w):return (C*w[0]-S*w[1],S*w[0]+C*w[1])
    def pt(t,atom):
        p=base(t)
        return add(c2,R(sub(p,c2))) if atom==2 else p
    def tan(t,atom):return R(bt(t)) if atom==2 else bt(t)
    return pt,tan
def coeff(pt,tan,p,q,atom):
    c=sub(pt(q,atom),pt(p,atom));z=rot(c);den=dot(c,c)
    T,W=tan(p,atom),tan(q,atom)
    S=dot(T,c)/dot(T,z)+dot(W,c)/dot(W,z)
    return ((S*c[0]**2+2*c[0]*z[0])/den,
            (2*S*c[0]*c[1]+2*(c[0]*z[1]+c[1]*z[0]))/den,
            (S*c[1]**2+2*c[1]*z[1])/den)
def intersect(L,R):
    c=(L[0]-L[2],L[1]);d=(R[0]-R[2],R[1]);den=det(c,d)
    assert den
    x=(-L[2]*d[1]+c[1]*R[2])/den;y=(-c[0]*R[2]+L[2]*d[0])/den
    return (x,y,1-x)
physical=0;extrema_checks=0;outsiders=0;stocks=0;anchors=0;qd=0
for theta in (F(1,1000),F(1,2000),F(1,5000)):
    pt,tan=setup(theta);h=theta**2/100
    L=coeff(pt,tan,F(-2),F(2),1)
    R=coeff(pt,tan,F(-1,2),F(1,2),2)
    assert intersect(L,R)==(F(1,2),F(0),F(1,2))
    anchors+=1
    # Fixed far points plus close candidate points and guards in the four contact arcs.
    # Full actual stock is a finite convex stock on base/rotated ellipse pieces.
    ts=[(F(t),0) for t in (-7,-4,-3,-1,0,1,3,4,7)]
    ts+=[(F(-3,4),0),(F(-1,4),0),(F(1,4),0),(F(3,4),0)]
    for center,atom in ((F(-2),1),(F(2),1),(F(-1,2),2),(F(1,2),2)):
        ts+=[(center+j*h,atom) for j in range(-4,5)]
    ts=sorted(ts)+[(None,0)]
    P=[pt(t,atom) for t,atom in ts]
    assert conv(P);stocks+=1
    for (t,atom),w in zip(ts,P):
        assert dot(sub(w,c1),sub(w,c1))>=r2
        assert dot(sub(w,c2),sub(w,c2))>=r2
    for j,k,l,m in product((-1,0,1),repeat=4):
        p1,q1=F(-2)+j*h,F(2)+k*h
        p2,q2=F(-1,2)+l*h,F(1,2)+m*h
        for off in (F(0),h/5):
            # Shape indices may come from nearby virtual pair sums, not
            # only the exact anchor of each actual tested request.
            L=coeff(pt,tan,p1+off,q1,1);R=coeff(pt,tan,p2-off,q2,2)
            Q=intersect(L,R)
            assert Q[0]>0 and Q[0]*Q[2]>Q[1]*Q[1] and Q[0]+Q[2]==1
            assert abs(Q[0]-F(1,2))<F(1,10) and abs(Q[1])<F(1,10)
            assert sum(a*b for a,b in zip(Q,L))==sum(a*b for a,b in zip(Q,R))==0
            qd+=1
            for p,q,at in ((p1,q1,1),(p2,q2,2)):
                a,b=pt(p,at),pt(q,at);G=[pt(x,at) for x in (p-h,p+h,q-h,q+h)]
                U,V=extrema(Q,a,b,P);u,v=extrema(Q,a,b,G)
                assert U==u and V==v and U<V
                physical+=1;extrema_checks+=1;outsiders+=len(P)-2
print("MATCH",anchors,stocks,qd,physical,extrema_checks,outsiders)
