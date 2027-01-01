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

def anglecmp(a,b):
    if a==b:return 0
    def half(z):return int(z[1]<0 or (z[1]==0 and z[0]<0))
    A,B=half(a),half(b)
    if A!=B:return sg(A-B)
    return -sg(cr(a,b))
def wind(angles):
    p=(F(1),F(0));w=0
    for z,lift in angles:
        v=cm(p,z)
        if anglecmp(v,p)<0:w+=1
        w+=lift
        p=v
    return w,p

def transition(si,zs):
    n=len(si);idx=[i for i in range(n) if si[i]!=si[(i+1)%n]]
    if not idx:return len(idx)//2,[],[]
    j=next(i for i in idx if si[i]==1 and si[(i+1)%n]==-1)
    lo=[];hi=[]
    for t in range(j,j+n):
        if si[t%n]!=si[(t+1)%n]:
            lo.append((zs[t%n],t//n))
            hi.append((zs[(t+1)%n],(t+1)//n))
    return len(lo)//2,lo,hi

def predict(si,zs):
    r,lo,hi=transition(si,zs)
    if r<=2:return True
    if r>=4:return False
    a,_=wind(lo);b,z=wind(hi)
    jmin=a+1;jmax=b-int(z==(F(1),F(0)))
    return any(j%2 for j in range(jmin,jmax+1))

def trace_circuit(si,ids,weights):
    wanted=[]
    for k,(A,w) in enumerate(zip(ids,weights)):
        orient=[si[i]*sg(x) for i,x in zip(A,w)]
        if all(s==orient[0] for s in orient):
            wanted.append((k,orient[0]))
    return wanted

def detn(A):
    M=[list(r) for r in A];d=F(1)
    for j in range(len(M)):
        i=next((i for i in range(j,len(M)) if M[i][j]),None)
        if i is None:return F(0)
        if i!=j:M[i],M[j]=M[j],M[i];d=-d
        p=M[j][j];d*=p
        for i in range(j+1,len(M)):
            a=M[i][j]/p
            if a:
                M[i][j:]=[x-a*y for x,y in zip(M[i][j:],M[j][j:])]
    return d

rng=random.Random(71311)
banks,labels,extra,detchecks,orient,rotcounts,four_selectors,sign_checks=0,0,0,0,0,0,0,0
factor_sign=None
for n in [6,7,8]:
  for bank in range(1 if n==8 else 2):
    ts=[F(rng.randint(-900,900),rng.randint(50,300)) for _ in range(n)]
    zs=sorted(map(circ,ts),key=cmp_to_key(anglecmp))
    assert len(set(zs))==n
    vals=[model0(z,3) for z in zs]
    ids,rows,ws=line_rows(zs,vals)
    pat,nv=geometry_patterns(rows)
    # Independent full parameter-plane sign cells + signed affine-null tests.
    for si in product([-1,1],repeat=n):
        req=trace_circuit(si,ids,ws)
        yes=any(all(s[i]==sign for i,sign in req) for s in pat)
        assert yes==predict(si,zs)
        labels+=1
        if yes and transition(si,zs)[0]==3:extra+=1
    for I in combinations(range(n),6):
        angles=[zs[i] for i in I]
        mat=[(F(1),*z,*cm(z,z),2*powc(z,3)[0]) for z in angles]
        d=detn(mat)
        w,z=wind([(a,0) for a in angles])
        v=0 if z==(F(1),F(0)) else (-1)**w
        if v==0:assert d==0
        else:
            if factor_sign is None:factor_sign=sg(d)*v
            assert sg(d)==factor_sign*v
        detchecks+=1
    banks+=1
# Cyclic incidence identity underlying exact rotation expectation.
for n in range(6,16):
  for k in range(1,n):
    cnt=0;gap=[0]*n
    for I in combinations(range(n),k):
        S=set(I)
        T=[i for i in range(n) if ((i in S)!=((i+1)%n in S))]
        if len(T)==6:
            cnt+=1
            for j in T:gap[j]+=1
    assert all(n*g==6*cnt for g in gap)
    def C(a,b):
        if a<b:return 0
        r=1
        for i in range(b):r=r*(a-i)//(i+1)
        return r
    assert 3*cnt==n*C(k-1,2)*C(n-k-1,2)
    rotcounts+=1
# Actual positive-e four-root uniform-generator sign construction, independently
# evaluate all samples and SPD matrix after solving low constraints.
for e in [F(1,10**6),F(1,10**15)]:
  for bank in range(8):
    rz=sorted([circ(F(rng.randint(-950,950),rng.randint(100,500))) for _ in range(4)],key=cmp_to_key(anglecmp))
    if len(set(rz))<4:continue
    pts=[radial(z,e,3) for z in rz]
    A=[(F(1),x[0],x[1],*coeff(x)[:2]) for x in pts]
    H=[2*powc(z,3)[0]+e*powc(z,3)[0]**2 for z in rz]
    j=next(j for j in range(5) if detn([tuple(v for i,v in enumerate(a) if i!=j) for a in A]))
    A2=A+[tuple(F(i==j) for i in range(5))]
    base=solve(A2,[-v for v in H]+[F(0)])
    kern=solve(A2,[F(0)]*4+[F(1)])
    stock=sorted([circ(F(i,19)) for i in range(-45,46)]+[(F(-1),F(0))],key=cmp_to_key(anglecmp))
    stock=[z for z in stock if z not in rz]
    # Before first root outside; then alternate, after fourth outside.
    def desired(z):return (-1)**sum(anglecmp(x,z)<0 for x in rz)
    W=[]
    for z in stock:
        x=radial(z,e,3)
        l=(F(1),x[0],x[1],*coeff(x)[:2])
        hh=2*powc(z,3)[0]+e*powc(z,3)[0]**2
        W.append((dot(l,base)+hh,dot(l,kern),desired(z),x))
    if W[0][1]*W[0][2]<0:kern=mul(kern,-1);W=[(a,-b,s,x) for a,b,s,x in W]
    assert all(b*s>0 for a,b,s,x in W)
    c=max([F(1)]+[abs(a)/abs(b)+1 for a,b,s,x in W])
    a=add(base,mul(kern,c))
    assert e*e*(a[3]*a[3]+a[4]*a[4])<1
    for (u,v,s,x),z in zip(W,stock):
        effective=u+c*v
        h=2*powc(z,3)[0]+e*powc(z,3)[0]**2
        assert effective*s>0
        orig=dot(x,x)+e*dot((a[1],a[2]),x)+e*(a[3]*(x[0]**2-x[1]**2)+2*a[4]*x[0]*x[1])+e*a[0]-1
        assert orig==e*effective
        sign_checks+=1
    four_selectors+=1
print("MATCH",banks,labels,extra,detchecks,rotcounts,four_selectors,sign_checks,factor_sign)
