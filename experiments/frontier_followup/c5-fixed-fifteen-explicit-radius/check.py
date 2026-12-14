import pathlib,sys,math
from itertools import combinations
from collections import Counter
from pre import P,cross,dot,sub
N=1<<int(sys.argv[1] if len(sys.argv)>1 else 19)
class I:
    __slots__=('l','h')
    def __init__(self,l,h=None): self.l=l; self.h=l if h is None else h
    def __add__(self,y):
        if isinstance(y,int): y=I(y)
        return I(self.l+y.l,self.h+y.h)
    __radd__=__add__
    def __neg__(self): return I(-self.h,-self.l)
    def __sub__(self,y): return self+(-y)
    def __mul__(self,y):
        if isinstance(y,int): y=I(y)
        a,b,c,d=self.l*y.l,self.l*y.h,self.h*y.l,self.h*y.h
        return I(min(a,b,c,d),max(a,b,c,d))
    def square(self): return I(0 if self.l<=0<=self.h else min(self.l**2,self.h**2),max(self.l**2,self.h**2))
    def amax(self): return max(abs(self.l),abs(self.h))
    def merged(self,other): return I(min(self.l,other.l),max(self.h,other.h))
def zero(v):return (v>0)-(v<0)
def sign(x):return 1 if x.l>0 else -1 if x.h<0 else 0
def templates(Q,iv=False):
    sq=lambda p:sum((x.square() if iv else x*x) for x in p)
    for S in combinations(range(len(P)),4):
        o=Q[S[0]]; u,v,w=(sub(Q[j],o) for j in S[1:])
        C=(cross(v,w),cross(w,u),cross(u,v))
        d=dot(u,C[0]); s=sign(d) if iv else zero(d)
        assert s,('coplanar four',S)
        q0=[sq(a) for a in (u,v,w)]
        bt=tuple(sum(q0[j]*C[j][k] for j in range(3)) for k in range(3))
        if s<0: d=-d;bt=tuple(-a for a in bt)
        b=tuple(x+(d*y)*2 for x,y in zip(bt,o))
        c=-(d*sq(o))-dot(bt,o)
        def eval_relative(p):
            t=sub(p,o)
            return (sign if iv else zero)(dot(bt,t)-d*sq(t))
        f=[None if i in S else eval_relative(p) for i,p in enumerate(Q)]
        yield (4,S),(d,*b,c),f
    for S in combinations(range(len(P)),3):
        o=Q[S[0]];b=cross(sub(Q[S[1]],o),sub(Q[S[2]],o))
        for s in range(2):
            if s:b=tuple(-a for a in b)
            c=-dot(b,o)
            f=[None if i in S else (sign if iv else zero)(dot(b,sub(p,o))) for i,p in enumerate(Q)]
            yield (3,S,s),(*b,c),f
U=tuple(tuple(I(N*x-1,N*x+1) for x in p) for p in P)
B={a:[] for a in combinations(range(len(P)),2)}
H={a:[] for a in B}
T=set()
n_ambiguous=0
for k,y,f in templates(U,True):
    pplus=tuple(i for i,s in enumerate(f) if s==1)
    extra=tuple(i for i,s in enumerate(f) if s is None or s==0)
    n_ambiguous+=0 in f
    def traces(j):
        if len(pplus)<=j:
            for a in combinations(extra,j-len(pplus)):yield tuple(sorted(pplus+a))
    if k[0]==4:
        d,*b,c=y
        yy=(d*N*N,*(x*N for x in b),c)
        for a in traces(2): B[a].append(yy)
        T.update(traces(3))
    else:
        *b,c=y
        yy=(*(x*N for x in b),c)
        for a in traces(2): H[a].append(yy)
# Triple feasiblity witness also needs a vertex, no projected sign criterion.
names=tuple(combinations(range(len(P)),4))
F=[S for S in names if all(a not in T for a in combinations(S,3))]
print('four-site determinants certified',len(names),'off-contact uncertain templates',n_ambiguous,'conservative triple traces',len(T),'free old fours',len(F))
def bound(d,*w):
    *b,c=w
    r2=(sum(v.square() for v in b)+d*c*4).h
    root=math.isqrt(max(0,r2))+1
    return (max(i.amax() for i in b)+root)//(2*d.l)+1
outer_candidates=[]
for f in F:
    e=tuple(combinations(f,2))
    if not any(H[a] for a in e):
        outer_candidates.append((max((bound(*z) for a in e for z in B[a]),default=1),f))
assert outer_candidates
R,outer=min(outer_candidates)
R=max(R,55)
print('exterior certified cube radius, omission',R,outer)
def topball(q,l,h,D):
    d,*b,c=q; d=d.l
    y=4*d*c.h*D*D
    for v,a,z in zip(b,l,h):
        mx=None
        for t,a_,z_ in [(v.l,a,min(z,0)),(v.h,max(a,0),z)]:
            if a_>z_:continue
            u=t*D
            if u<=2*d*a_:w=4*d*a_*(u-d*a_)
            elif u>=2*d*z_:w=4*d*z_*(u-d*z_)
            else:w=u*u
            mx=w if mx is None else max(mx,w)
        y+=mx
    return y
def topplane(q,l,h,D):
    *b,c=q
    return c.h*D+sum(max(x.l*y,x.l*z,x.h*y,x.h*z) for x,y,z in zip(b,l,h))
pairs=list(B); idx={a:i for i,a in enumerate(pairs)}
checks=[(1<<i,B[a],H[a]) for i,a in enumerate(pairs)]
FW=[sum(1<<idx[a] for a in combinations(S,2)) for S in F]
todo=[((-R,)*3,(R,)*3)]
counts=Counter(); D=1
for lev in range(35):
    nxt=[]
    for l,h in todo:
        bad=0
        for mask,b,hp in checks:
            if any(topplane(t,l,h,D)>=0 for t in hp) or any(topball(t,l,h,D)>=0 for t in b):
                bad|=mask
        a=next((i for i,x in enumerate(FW) if bad&x==0),None)
        if a is not None:
            counts[a]+=1;continue
        k=lev%3
        a=[2*x for x in l];b=[2*x for x in h]
        s=list(a);t=list(b);s[k]=t[k]=l[k]+h[k]
        nxt.extend([(tuple(a),tuple(t)),(tuple(s),tuple(b))])
    D*=2;todo=nxt
    if not todo:
        print('closed cube: strict leaves, distinct omissions, depth',sum(counts.values()),len(counts),lev)
        break
else:raise AssertionError('uncertified interior')
print('All q in R^3; independent site coordinate error <= 1 /',N)
