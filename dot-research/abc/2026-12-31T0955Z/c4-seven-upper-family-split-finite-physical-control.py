from fractions import Fraction as F
from itertools import combinations,product
from functools import cmp_to_key
import math
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def sub(a,b):return (a[0]-b[0],a[1]-b[1])
def add(a,b):return (a[0]+b[0],a[1]+b[1])
def scale(a,s):return (a[0]*s,a[1]*s)
def prim(v):
    d=math.lcm(*(F(x).denominator for x in v));w=tuple(int(x*d) for x in v);g=math.gcd(*w);assert g;return tuple(x//g for x in w)
def mat(Q,v):a,b,c=Q;return a*v[0]+b*v[1],b*v[0]+c*v[1]
def det(Q):a,b,c=Q;return a*c-b*b
def spd(Q):return Q[0]>0 and det(Q)>0
def facet(P,i,j,Q):
    p,q=P[i],P[j];d=sub(q,p);lo=hi=None;D=det(Q)
    for k,s in enumerate(P):
        if k in (i,j):continue
        O=cross(d,sub(s,p));z=dot(sub(s,p),mat(Q,sub(s,q)))
        if O>0:
            u=z/(2*D*O);hi=u if hi is None else min(hi,u)
        elif O<0:
            u=z/(2*D*O);lo=u if lo is None else max(lo,u)
        elif z<=0:return None
    if lo is not None and hi is not None and lo>=hi:return None
    M=scale(mat(Q,d),F(1,2));N=scale((-d[1],d[0]),D)
    return M,N,lo,hi
def graph(P,Q):return {ij for ij in combinations(range(len(P)),2) if facet(P,*ij,Q) is not None}
def signs(f,v):
    M,N,lo,hi=f;u,w=dot(M,v),dot(N,v);S=set()
    if lo is None:
        if w:S.add(-1 if w>0 else 1)
        elif u:S.add(1 if u>0 else -1)
    else:
        z=u+w*lo
        if z:S.add(1 if z>0 else -1)
    if hi is None:
        if w:S.add(1 if w>0 else -1)
        elif u:S.add(1 if u>0 else -1)
    else:
        z=u+w*hi
        if z:S.add(1 if z>0 else -1)
    return S
def findsplit(P,Q,R):
    if len(graph(P,Q)|graph(P,R))!=21:return -1,None
    for i in range(7):
        fs=[[x for V in (Q,R) if (x:=facet(P,i,j,V)) is not None] for j in range(7) if j!=i]
        assert all(fs);dirs=set()
        for ff in fs:
         for M,N,lo,hi in ff:
            for t in (lo,hi):
                w=N if t is None else add(M,scale(N,t));v=prim((-w[1],w[0]));dirs.add(v);dirs.add(scale(v,-1))
        def half(v):return v[1]<0 or (v[1]==0 and v[0]<0)
        def cmp(a,b):
            if half(a)!=half(b):return 1 if half(a) else -1
            z=cross(a,b);return -1 if z>0 else 1 if z<0 else 0
        D=sorted(dirs,key=cmp_to_key(cmp))
        for a,b in zip(D,D[1:]+D[:1]):
            v=add(a,b)
            if v==(0,0):v=(-a[1],a[0])
            if all(set.union(*(signs(f,v) for f in ff))=={-1,1} for ff in fs):return i,prim(v)
    return -2,None
def family(r,t,q,eta,a,b,delta):
    d=1+t*t;A=r*(q+t)-1;M=r*(q+r*d-t);Z=r*r*d
    if not 0<A<1 or not 0<M<1 or Z<=M:return None
    U=2*t-r*d;V=1-t*t+r*t*d;kap=(M*M-A*(Z-M))/(A*M*(1-M));B=-t+kap*U/2;C=t*t+kap*V
    if not spd((1,B,C)):return None
    p=r/A;L=r*(r-p)/eta+B*r+(1+(C-1)/2)*eta;m=-p/L
    T=lambda x:(x/(1+x*x),1/(1+x*x))
    P=[(r,eta),(p,F(0)),T(q),(-a,-m*a),T(t),add(T(t),scale((V,-U),b)),(F(0),F(0))]
    Q=lambda j:(F(1),j*B,1+j*(C-1))
    X,Y=Q(-delta),Q(1+delta)
    if not spd(X) or not spd(Y):return None
    return P,X,Y
def gcontrast(Q,R):
    a,b,c=Q;d,e,f=R;tr=(c*d+a*f-2*b*e)/det(Q);D=det(R)/det(Q)
    z=float(tr)/math.sqrt(float(D));assert z>=2-1e-9
    return (z+math.sqrt(max(0,z*z-4)))/2
R0=[]
# slightly broaden the rational parameter family beyond the old sample
for r in [F(-8,21),F(-2,5),F(-1,3),F(-3,8),F(-4,9),F(-1,4),F(-5,12)]:
 for t in [F(-2),F(-3,2),F(-5,2),F(-3),F(-7,4)]:
  for q in [F(-16,15),F(-1),F(-3,4),F(-5,4),F(-1,2),F(-3,2)]:
   for delta in [F(1,100),F(1,20),F(1,10),F(1,5),F(1,3),F(1,2),F(3,4),F(1),F(2)]:
    z=family(r,t,q,F(1,1000),F(1,10**6),F(1,10**6),delta)
    if z:
        g=gcontrast(z[1],z[2])
        a,b,c=z[1];d0,e0,f0=z[2];tr=(c*d0+a*f0-2*b*e0)/det(z[1]);D0=det(z[2])/det(z[1])
        if tr*tr<D0*(40+F(1,40))**2:R0.append((g,r,t,q,delta,z))
R0.sort(key=lambda z:z[0]);counts=[0,0,0]
for g,r,t,q,d,z in R0:
    P,Q,R=z;i,v=findsplit(P,Q,R);counts[0]+=1
    if i==-1:counts[1]+=1
    elif i==-2:counts[2]+=1
    else:
        print("FOUND FAMILY",g,r,t,q,d,i,v,Q,R,P,flush=True);break
else:print("NO FAMILY SPLIT",counts,"feasible params",len(R0),flush=True)
