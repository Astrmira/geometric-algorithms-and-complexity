from fractions import Fraction as F
from itertools import combinations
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
anchors=[circ(F(i,7)) for i in [-17,-8,1,9,29]]
anchors2=[circ(F(i,11)) for i in [-37,-9,7,24,41]]
rng=random.Random(99123)
banks,linecounts,detchecks,tripzeros,topes,vertices,request_masks,cover_sum,anchorchecks=0,0,0,0,0,0,0,0,0
for n in [6,7,8]:
  for bank in range(2):
    ts=sorted(F(rng.randint(-25000,25000),rng.randint(1000,10000)) for _ in range(n))
    assert len(set(ts))==n
    zs=list(map(circ,ts))
    for kind in [3,5]:
      if kind==3:
        vals=[model0(z,3) for z in zs]
      else:
        sh=leading_shift(anchors)
        vals=[model0(z,5,sh) for z in zs]
        sh2=leading_shift(anchors2)
        alt=[model0(z,5,sh2) for z in zs]
      ids,rows,ws=line_rows(zs,vals)
      pp,td=signs(ids,rows)
      if kind==3:trig_line_check(ids,rows,zs)
      if kind==5:
        A2,R2,W2=line_rows(zs,alt)
        pp2,td2=signs(A2,R2)
        assert (pp2,td2)==(pp,td)
        anchorchecks+=len(pp)+len(td)
      banks+=1;linecounts+=len(rows);detchecks+=len(pp)+len(td);tripzeros+=td.count(0)
      if n<=7:
        pat,nv=geometry_patterns(rows)
        rq=reqs(ids,ws,zs);masks=reqmask(pat,rq)
        k0=cover(masks,len(rq))
        topes+=len(pat);vertices+=nv;request_masks+=len(masks);cover_sum+=k0
      for e in [F(1,10**10),F(1,10**30)]:
        if kind==3:
            pts=[radial(z,e,3) for z in zs]
            vl=[(*coeff(x)[:2],(dot(x,x)-1)/e) for x in pts]
            spd=lambda B:e*e*dot(B,B)<1
        else:
            pts,vl,c=moving_values(zs,anchors,e)
            spd=lambda B:dot(add(c[:2],mul(B,e**4)),add(c[:2],mul(B,e**4)))<1
        A1,R1,W1=line_rows(pts,vl)
        ss1,tt1=signs(A1,R1)
        assert A1==ids and ss1==pp and tt1==td
        assert reqs(A1,W1,pts)==reqs(ids,ws,zs)
        detchecks+=len(pp)+len(td);tripzeros+=tt1.count(0);linecounts+=len(R1)
        if n<=7:
            pat1,nv1=geometry_patterns(R1,spd)
            assert pat1==pat and nv1==nv
            masks1=reqmask(pat1,rq)
            assert masks1==masks and cover(masks1,len(rq))==k0
            topes+=len(pat1);vertices+=nv1;request_masks+=len(masks1);cover_sum+=k0
print("MATCH",banks,linecounts,detchecks,tripzeros,topes,vertices,request_masks,cover_sum,anchorchecks)
