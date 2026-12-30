from fractions import Fraction as F
from itertools import combinations
from functools import cmp_to_key
import math
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def sub(a,b):return (a[0]-b[0],a[1]-b[1])
def add(a,b):return (a[0]+b[0],a[1]+b[1])
def scale(a,s):return (a[0]*s,a[1]*s)
def prim(v):
    d=math.lcm(*(F(x).denominator for x in v));w=tuple(int(x*d) for x in v);g=math.gcd(*w)
    assert g;return tuple(x//g for x in w)
def facet(P,i,j,A,B):
    p,q=P[i],P[j];dx,dy=sub(q,p);lo=hi=None
    for k,s in enumerate(P):
        if k in (i,j):continue
        O=cross((dx,dy),sub(s,p));z=A*(s[0]-p[0])*(s[0]-q[0])+B*(s[1]-p[1])*(s[1]-q[1])
        if O>0:
            u=F(z,2*A*B*O);hi=u if hi is None else min(hi,u)
        elif O<0:
            u=F(z,2*A*B*O);lo=u if lo is None else max(lo,u)
        elif z<=0:return None
    if lo is not None and hi is not None and lo>=hi:return None
    M=(F(A*dx,2),F(B*dy,2))
    N=(-A*B*dy,A*B*dx)
    return M,N,lo,hi
def graph(P,A,B):return {ij for ij in combinations(range(len(P)),2) if facet(P,*ij,A,B) is not None}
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
def findsplit(P,G):
    A,B=G.numerator,G.denominator
    if len(graph(P,A,B)|graph(P,B,A))!=21:return None
    for i in range(7):
        fs=[[(x) for a,b in ((A,B),(B,A)) if (x:=facet(P,i,j,a,b)) is not None] for j in range(7) if j!=i]
        assert all(fs)
        dirs=set()
        for ff in fs:
         for M,N,lo,hi in ff:
            for t in (lo,hi):
                w=N if t is None else add(M,scale(N,t))
                v=prim((-w[1],w[0]));dirs.add(v);dirs.add(scale(v,-1))
        def half(v):return v[1]<0 or (v[1]==0 and v[0]<0)
        def cmp(a,b):
            if half(a)!=half(b):return 1 if half(a) else -1
            z=cross(a,b);return -1 if z>0 else 1 if z<0 else 0
        D=sorted(dirs,key=cmp_to_key(cmp))
        for a,b in zip(D,D[1:]+D[:1]):
            v=add(a,b)
            if v==(0,0):v=(-a[1],a[0])
            if all(set.union(*(signs(f,v) for f in ff))=={-1,1} for ff in fs):
                return i,prim(v)
    return None
def physical(P,G,i,v):
    m=max(map(abs,v));v=tuple(F(x,m) for x in v);p=P[i]
    width=max(max(x for x,y in P)-min(x for x,y in P),max(y for x,y in P)-min(y for x,y in P))
    for k in range(8,150):
        e=F(width,2**k);N=P[:i]+[add(p,scale(v,e)),sub(p,scale(v,e))]+P[i+1:]
        A,B=G.numerator,G.denominator
        if len(graph(N,A,B)|graph(N,B,A))==28:
            D=math.lcm(*(F(x).denominator for q in N for x in q));return k,[(int(x*D),int(y*D)) for x,y in N]
    raise AssertionError("sufficient split not realized after 149")
P4=[[-1344669163,19999611097],[-6255735308,5181128391],[-1684007714,4218493051],[19344223263,6061424669],[-2936163464,-1939233767],[-8667338047,1582773538],[-1018318504,-20000000000],[-17368893819,5521947804]]
P3=[(0,0),(-1488239,166235185),(-3986314177917046,3169352742295591),(359266312514976,4886768919073260),(-11709609795180460,4926612108384642),(-187796978610356,4989020495744682),(1217667290773521,5081533533182877),(4271976746730077,9421500252487907)]
for code,P in [(4,P4),(3,P3)]:
 found=None;count=0
 for G in map(F,(3,4,5,6,8,10,12,15,20,25,30,35,39,40,45,46,50,60)):
    for j in range(8):
        R=[tuple(x) for k,x in enumerate(P) if k!=j];count+=1
        w=findsplit(R,G)
        if w:
            print("FOUND",code,G,"removed",j,"split",w,"stocks",count,flush=True)
            k,N=physical(R,G,*w);print("PHYSICAL",k,N,flush=True);found=G;break
    if found:break
 print("DONE",code,"G",found,"stocks",count,flush=True)

G=F('45.4717');R=[tuple(x) for k,x in enumerate(P3) if k!=0]
i,v=findsplit(R,G);A,B=G.numerator,G.denominator
fs=[[(x) for a,b in ((A,B),(B,A)) if (x:=facet(R,i,j,a,b)) is not None] for j in range(7) if j!=i]
for D in (100,1000,10000,100000,10**6,10**7,10**8):
 x=F(v[0],v[1]).limit_denominator(D);w=(x.numerator,x.denominator)
 if all(set.union(*(signs(f,w) for f in ff))=={-1,1} for ff in fs):
    print("simple split",i,w);k,N=physical(R,G,i,w);print("physical epsilon exponent",k,N)
    T=sorted(combinations(range(8),3),key=lambda t:(t[2],t[0]))
    W=1653244581380607
    from itertools import permutations
    for perm in permutations(range(8)):
        code=sum((cross(sub(N[perm[j]],N[perm[i]]),sub(N[perm[k]],N[perm[i]]))>0)<<h for h,(i,j,k) in enumerate(T))
        if code==W or code^((1<<56)-1)==W:print("class3",perm,code!=W);break
    else:raise AssertionError("class3 mismatch")
    break

for G in map(F,('45.4716','45.4717','45.472','45.48','45.5')):
 R=[tuple(x) for k,x in enumerate(P3) if k!=0]
 w=findsplit(R,G);print("split probe",G,bool(w))
 if w:
    print("i/v",w);k,N=physical(R,G,*w);print("actual split",k,"edges",len(graph(N,G.numerator,G.denominator)),len(graph(N,G.denominator,G.numerator)),len(graph(N,G.numerator,G.denominator)|graph(N,G.denominator,G.numerator)))
    break
