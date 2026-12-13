from fractions import Fraction as F
from itertools import product, combinations
from functools import lru_cache
import random,json
def panel(X,Y):
    P=list(product(X,Y)); N=len(P); E=list(combinations(range(N),2))
    def d(u,t): return sum((P[u][i]-P[t][i])**2 for i in range(2))
    def pay(s,u,t): return d(u,t)<d(s,t)
    axis=set()
    for s,(x,y) in enumerate(P):
        for j in (0,1):
            for sign in (-1,1):
                ts=[t for t,z in enumerate(P) if z[1-j]==P[s][1-j] and sign*(z[j]-P[s][j])>0]
                if ts: axis.add((s,min(ts,key=lambda t:d(s,t))))
    bad={}; coarse=0
    for i,x in enumerate(X):
        s=P.index((x,0)); dirs=0
        for sign in (-1,1):
            if not 0<=i+sign<len(X):continue
            a=sign*(X[i+sign]-x)
            am=sign*(x-X[i-sign]) if 0<=i-sign<len(X) else float('inf')
            for yy in (Y[0],Y[-1]):
                b=abs(yy);c=abs(sum(Y)-yy)
                T=[t for t,(tx,ty) in enumerate(P) if ty==yy and sign*(tx-x)>0]
                wrong=any(0<2*a*dx-dx**2-c**2<=2*b*c for z in X if (dx:=sign*(z-x))>0)
                if a>c and am<b:dirs+=1
                if a>c and am<b and wrong:
                    bad.setdefault(s,[]).append(T)
                else:
                    xa=P.index((X[i+sign],0));ya=P.index((x,yy))
                    assert all(any(all(not pay(s,u,z) or pay(s,u,t) for u in range(N) if u!=s) for z in (xa,ya)) for t in T)
        coarse+=bool(dirs)
    assert all(len(qs)<=2 for qs in bad.values())
    return P,E,pay,axis,bad,coarse


def union_masks(masks):
    r=0
    for m in masks:r|=m
    return r

def parts(items):
    if not items:
        yield ()
        return
    x,*rest=items
    for z in parts(rest):
        yield ((x,),)+z
        for i,a in enumerate(z):
            yield z[:i]+((x,)+a,)+z[i+1:]

def cover(Opts,n):
    choices=[{} for _ in range(n)]
    for mask,w in Opts:
        for i in range(n):
            if mask>>i&1:
                choices[i][mask]=min(choices[i].get(mask,w),w)
    @lru_cache(None)
    def opt(rem):
        if not rem:return F(0)
        q=min((i for i in range(n) if rem>>i&1),key=lambda i:len(choices[i]))
        return min((w+opt(rem&~c) for c,w in choices[q].items()),default=float('inf'))
    return opt((1<<n)-1)

def compare(X,Y,W=None):
    P,E,pay,axis,bad,_=panel(X,Y); n=len(P)
    A=[[] for _ in P]
    for s,t in sorted(axis):
        A[s].append((t,0,0)) # t, sign to restrict, axis of sign
    D=[(s,t) for s in range(n) for t in range(n) if s!=t]
    if W is None: W=[F(rng.randrange(9),rng.randrange(1,4)) for _ in E]
    actual=cover([(sum(1<<j for j,(s,t) in enumerate(D)
                       if s in (a,b) and pay(s,a+b-s,t)),w) for (a,b),w in zip(E,W)],len(D))
    def sd(x): return (x>0)-(x<0)
    def ranges(s,Qs):
        if len(Qs)==1:
            yield list(A[s]),Qs[0]
            return
        dirs=[tuple(sd(P[T[0]][q]-P[s][q]) for q in (0,1)) for T in Qs]
        same=dirs[0][0]==dirs[1][0]
        coord=0 if same else 1
        assert dirs[0][coord]==dirs[1][coord]
        for side in (-1,0,1):
            axis_t=next(t for t,_,_ in A[s] if
                        sd(P[t][coord]-P[s][coord])==dirs[0][coord] and
                        P[t][1-coord]==P[s][1-coord])
            R=[(t,side,2-coord) if t==axis_t else (t,0,0) for t,_,_ in A[s]]
            Q=next((T for T,d in zip(Qs,dirs) if d[1-coord]*side<0),[])
            yield R,Q
    def limited(s,Q):
        if not Q:return []
        xx,yy=P[s]; side=sd(P[Q[0]][0]-xx)
        a=min(side*(ux-xx) for ux in X if side*(ux-xx)>0)
        return [t for t in sorted(Q) if abs(P[t][0]-xx)<a+abs(Y[0]*Y[-1])/a]
    def accepts(s,u,g):
        for t,sign,code in g:
            if not pay(s,u,t):return False
            if code in (1,2) and sd(P[u][code-1]-P[s][code-1])!=sign:return False
            if code==3 and P[u][0]>P[s][0]:return False
            if code==4 and P[u][0]<P[s][0]:return False
        return True
    menus=[]
    for s,Qs in sorted(bad.items()):
        M=[]
        for R,Q in ranges(s,Qs):
            Q=limited(s,Q)
            for i in range(len(Q)+1):
                rows=R+([(Q[i-1],0,3)] if i else [])+([(Q[i],0,4)] if i<len(Q) else [])
                # Each block must have a physical payer before it can participate.
                for z in parts(rows):
                    if all(any(accepts(s,u,g) for u in range(n) if u!=s) for g in z):
                        M.append(z)
        menus.append(M)
    current=float('inf')
    for family in product(*menus):
        gs={s:((row,) for row in ax) for s,ax in enumerate(A)}
        gs.update(dict(zip(sorted(bad),family)))
        groups=[(s,g) for s,G in gs.items() for g in G]
        lookup=[[(i,g) for i,(owner,g) in enumerate(groups) if owner==s] for s in range(n)]
        opts=[]
        for (a,b),w in zip(E,W):
            U=[[i for i,g in lookup[s] if accepts(s,u,g)] for s,u in ((a,b),(b,a))]
            opts.extend((1<<i,w) for Wd in U for i in Wd)
            opts.extend(((1<<i)|(1<<j),w) for i in U[0] for j in U[1])
        current=min(current,cover(opts,len(groups)))
    assert actual==current,(X,Y,actual,current)
    return str(current), {s:[(sd(P[T[0]][0]-P[s][0]),sd(P[T[0]][1]-P[s][1])) for T in Q] for s,Q in bad.items()}

rng=random.Random(55071)
roster=[]
for X,Y in [([-9,0,10],[-9,0,10]),([-4,0,6],[-5,0,5]),([-7,0,7],[-5,0,9]),([-7,0,7],[-2,0,9]),([-4,0,6,7],[-5,0,5]),([-7,0,7,8],[-5,0,10])]:
    roster.append(compare(list(map(F,X)),list(map(F,Y))))
for _ in range(14):
    X=sorted(map(F,rng.sample(range(-12,13),3)))
    Y=[F(-rng.randint(1,10)),F(0),F(rng.randint(1,12))]
    roster.append(compare(X,Y))
X=Y=list(map(F,[-9,0,10]))
P,E,pay,axis,bad,_=panel(X,Y); s=P.index((0,0))
free={P.index(x) for x in ((10,-9),(-9,10),(-9,0),(0,-9))}
W=[int(s in e and not (set(e)&free)) for e in E]
D=sorted(axis)
axis_only=cover([(sum(1<<j for j,(p,t) in enumerate(D) if p in (a,b) and pay(p,a+b-p,t)),w) for (a,b),w in zip(E,W)],len(D))
real,_=compare(X,Y,W)
assert (real,axis_only)==("1",0)
print(json.dumps(dict(weighted_panels=roster,authored_9=[real,str(axis_only)]),sort_keys=True))
