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

def patterns(nei):
    d=len(nei);out=set()
    # even slot denotes facet, odd slot denotes gap following it
    for a,b in combinations(range(2*d),2):
        for flip in (0,1):
            P=[]
            for i in range(d):
                x=2*i
                v=3 if x in (a,b) else (1 if a<x<b else 2)
                if flip and v!=3:v=3-v
                P.append(v)
            out.add(tuple(P))
    out.add((1,)*d);out.add((2,)*d)
    return out
def cyclic(P,i,ns):
    def half(v):return v[1]<0 or (v[1]==0 and v[0]<0)
    def cmp(j,k):
        a,b=sub(P[j],P[i]),sub(P[k],P[i]);h1,h2=half(a),half(b)
        if h1!=h2:return 1 if h1 else -1
        z=cross(a,b);return -1 if z>0 else 1 if z<0 else 0
    return sorted(ns,key=cmp_to_key(cmp))
def combsplit(P,Q,R):
    E,B=graph(P,Q),graph(P,R)
    if len(E|B)!=21:return None
    counts=[];wins=[]
    for i in range(7):
        A=cyclic(P,i,[next(x for x in e if x!=i) for e in E if i in e])
        D=cyclic(P,i,[next(x for x in e if x!=i) for e in B if i in e])
        n=0
        for p in patterns(A):
         X={q:x for q,x in zip(A,p)}
         for v in patterns(D):
            Y={q:x for q,x in zip(D,v)}
            if all(X.get(q,0)|Y.get(q,0)==3 for q in range(7) if q!=i):
                n+=1
                if n==1:wins.append((i,A,D,p,v))
        counts.append(n)
    return counts,wins
types={};total=0
for r in [F(-8,21),F(-2,5),F(-1,3),F(-3,8),F(-4,9),F(-1,4),F(-5,12)]:
 for t in [F(-2),F(-3,2),F(-5,2),F(-3),F(-7,4)]:
  for q in [F(-16,15),F(-1),F(-3,4),F(-5,4),F(-1,2),F(-3,2)]:
   for delta in [F(1,100),F(1,20),F(1,10),F(1,5),F(1,3),F(1,2),F(3,4),F(1),F(2)]:
    z=family(r,t,q,F(1,1000),F(1,10**6),F(1,10**6),delta)
    if not z:continue
    P,Q,R=z;a,b,c=Q;d,e,f=R
    tr=(c*d+a*f-2*b*e)/det(Q);D=det(R)/det(Q)
    if tr*tr>=D*(40+F(1,40))**2:continue
    E,B=graph(P,Q),graph(P,R)
    if len(E|B)!=21:continue
    key=(tuple(sorted(E)),tuple(sorted(B)),tuple(tuple(cyclic(P,i,[j for j in range(7) if i!=j])) for i in range(7)))
    if key not in types:types[key]=[0,combsplit(P,Q,R),str((r,t,q,delta))]
    types[key][0]+=1;total+=1
print("actual banks",total,"distinct types",len(types))
for k,(n,(C,W),par) in types.items():print("type",n,"combinatorial feasible pattern counts",C,"example",par,"first",W[:1],flush=True)
