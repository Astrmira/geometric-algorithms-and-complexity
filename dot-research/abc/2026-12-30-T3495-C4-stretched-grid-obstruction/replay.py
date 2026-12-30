from fractions import Fraction as Q
from itertools import product,combinations
from math import prod
import random

rng=random.Random(119112)
def stretch(d,m):
    X=[]
    for h in range(d):
        K=2*d*(X[-1][-1] if X else 1)
        X.append(tuple(K**j for j in range(m)))
    return X

def val(F,p):
    return sum(c*prod(x**e for x,e in zip(p,E)) for E,c in F.items())
def normF(F):return {E:c for E,c in F.items() if c}

def pieces(X,F,stats):
    d=len(X);F=normF(F)
    if not d:return [()] if not F or sum(F.values())<=0 else []
    m=len(X[0])
    if not F:return [tuple((0,len(u)-1) for u in X)]
    terms=list(F.items());B=len(terms)+1
    if len(terms)==1:
        return [tuple((0,len(u)-1) for u in X)] if terms[0][1]<0 else []
    ordinary=[{} for _ in X];exception=[set() for _ in X]
    paircounts=0
    for (A,c),(C,e) in combinations(terms,2):
        D=tuple(a-b for a,b in zip(A,C));h=max(i for i,x in enumerate(D) if x)
        lo=hi=abs(c/e)
        for i in range(h):
            x,y=X[i][0],X[i][-1]
            L=Q(x)**D[i];U=Q(y)**D[i]
            lo*=min(L,U);hi*=max(L,U)
        sig=[]
        for j,z in enumerate(X[h]):
            r=Q(z)**D[h];a,b=lo*r,hi*r
            if a>B:sig.append(1)
            elif b<Q(1,B):sig.append(-1)
            else:sig.append(0);exception[h].add(j)
        ordinary[h][paircounts]=sig;paircounts+=1
    stats["exception_slices"]+=sum(map(len,exception))
    groups=[]
    for h in range(d):
        G=[];last=None
        for j in range(len(X[h])):
            if j in exception[h]:last=None;continue
            sig=tuple(row[j] for row in ordinary[h].values())
            assert 0 not in sig
            if last==sig and G[-1][1]==j-1:G[-1]=(G[-1][0],j)
            else:G.append((j,j))
            last=sig
        groups.append(G)
    out=[]
    for box in product(*groups):
        p=tuple(X[i][l] for i,(l,h) in enumerate(box));stats["ordinary_boxes"]+=1
        t=[c*prod(x**a for x,a in zip(p,E)) for E,c in terms]
        v=max(t,key=abs)
        assert sum(abs(w)==abs(v) for w in t)==1 and all(abs(v)>B*abs(w) for w in t if w!=v)
        assert (sum(t)<=0)==(v<0)
        if v<0:out.append(box)
    for h in range(d):
        for j in exception[h]:
            F1={}
            for E,c in terms:
                A=E[:h]+E[h+1:];F1[A]=F1.get(A,0)+c*X[h][j]**E[h]
            X1=X[:h]+X[h+1:]
            for box in pieces(X1,F1,stats):out.append(box[:h]+((j,j),)+box[h:])
    return out

def check(X,F,stats):
    D=len(X);B=pieces(X,F,stats);Z=set()
    for box in B:
        for p in product(*(range(a,b+1) for a,b in box)):
            z=tuple(X[j][i] for j,i in enumerate(p));assert val(F,z)<=0;Z.add(p)
    U={p for p in product(*(range(len(x)) for x in X)) if val(F,tuple(X[j][i] for j,i in enumerate(p)))<=0}
    assert U==Z;stats["boxes"]+=len(B);stats["points"]+=prod(map(len,X));stats["banks"]+=1
def ellipse(cx,cy,a,b,w):
    u,v=w;vv=u*u+v*v
    AA=Q(u*u,a*a*vv)+Q(v*v,b*b*vv)
    BB=Q(2*u*v,a*a*vv)-Q(2*u*v,b*b*vv)
    CC=Q(v*v,a*a*vv)+Q(u*u,b*b*vv)
    return {(2,0):AA,(1,1):BB,(0,2):CC,(1,0):-2*AA*cx-BB*cy,(0,1):-2*CC*cy-BB*cx,(0,0):AA*cx*cx+BB*cx*cy+CC*cy*cy-1}
def stats():return {k:0 for k in ("exception_slices","ordinary_boxes","boxes","points","banks")}
S=stats()
for m in (5,9,16,23):
    X=stretch(2,m)
    for _ in range(20):
        a=Q(rng.choice(X[0]));b=Q(rng.choice(X[1]))
        cx=rng.choice(X[0]);cy=rng.choice(X[1])
        check(X,ellipse(cx,cy,a,b,rng.choice(((1,0),(0,1),(1,2),(3,-2)))),S)
print("actual ellipse controls",S)
S=stats()
for d,D,m in ((1,5,13),(2,3,11),(3,3,5),(4,2,4)):
    X=stretch(d,m);terms=[e for e in product(range(D+1),repeat=d) if sum(e)<=D]
    for _ in range(16):
        F={}
        for E in rng.sample(terms,rng.randrange(1,len(terms)+1)):
            p=tuple(rng.choice(x) for x in X)
            F[E]=Q(rng.choice((-3,-2,-1,1,2,3)),prod(x**a for x,a in zip(p,E)))
        # Exact cancellation at a chosen stock point in some instances.
        if rng.randrange(2):
            p=tuple(rng.choice(x) for x in X);e=(0,)*d;F[e]=F.get(e,0)-val(F,p)
        check(X,F,S)
print("mixed polynomial cancellation controls",S)
print("PASS: exact rank box decomposition, including exceptional-slice recursion and equality.")

from math import ceil,floor
def radical(k,p):
    z=Q(0);step=Q(1,p)
    while k:
        k,r=divmod(k,p);z+=r*step;step/=p
    return z
def reverse_digits(a,p,e):
    r=0
    for _ in range(e):a,x=divmod(a,p);r=r*p+x
    return r
for d in (1,2,3,4,5):
    primes=(2,3,5,7,11)[:d];count=0
    for _ in range(500):
        m=rng.randrange(2,500);box=[]
        for p in primes:
            lo=rng.randrange(m);hi=rng.randrange(lo,m)
            box.append((lo,hi))
        mod=[];res=[]
        for (lo,hi),p in zip(box,primes):
            left,right=Q(lo,m),Q(hi+1,m);L=right-left;power=1;e=0
            while Q(1,power)>L/2:power*=p;e+=1
            a=ceil(left*power)
            assert left<=Q(a,power)<Q(a+1,power)<=right and Q(1,power)>L/(2*p)
            mod.append(power);res.append(reverse_digits(a,p,e))
        M=prod(mod);k=sum(r*(M//q)*pow(M//q,-1,q) for r,q in zip(res,mod))%M
        for (lo,hi),p in zip(box,primes):
            z=floor(m*radical(k,p))
            assert lo<=z<=hi
        vol=prod(Q(hi-lo+1,m) for lo,hi in box)
        assert k<Q(prod(2*p for p in primes),vol)
        count+=1
    print("Halton CRT dimension",d,"exact rank box controls",count)
print("PASS: actual finite Halton points rounded to stock labels.")
