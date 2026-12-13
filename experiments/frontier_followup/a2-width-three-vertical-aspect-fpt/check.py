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


def solve(P,E,pay,axis,bad,W):
 n=len(P); Ecost=dict(zip(E,W))
 def cost(s,u):return Ecost[tuple(sorted((s,u)))]
 def sign(x):return (x>0)-(x<0)
 def pay_d(s,u,row):
    if row[0]=='a':
        _,t,k,z=row
        return pay(s,u,t) and (k is None or sign(P[u][k]-P[s][k])==z)
    if row[0]=='all':return all(pay(s,u,t) for t in row[1])
    _,T,side=row
    return side*sign(P[u][0]-P[s][0])>0 and bool(any(pay(s,u,t) for t in T)) and not all(pay(s,u,t) for t in T)
 A=[[] for _ in P]
 for s,t in sorted(axis): A[s].append(('a',t,None,0))
 def signrows(s,Qs):
    if len(Qs)==1:yield A[s],Qs[0];return
    dirs=[tuple(sign(P[T[0]][q]-P[s][q]) for q in (0,1)) for T in Qs]
    k=0 if dirs[0][0]==dirs[1][0] else 1
    for z in [-1,0,1]:
        ax=[('a',row[1],1-k,z) if sign(P[row[1]][k]-P[s][k])==dirs[0][k] and P[row[1]][1-k]==P[s][1-k] else row for row in A[s]]
        Q=next((T for T,d in zip(Qs,dirs) if d[1-k]*z<0),[])
        yield ax,Q
 def limits(s,Q):
    if not Q:return []
    x,y=P[s];b=abs(P[Q[0]][1]-y);c=max(abs(z[1]-y) for z in P if (z[1]-y)*(P[Q[0]][1]-y)<0)
    side=sign(P[Q[0]][0]-x); a=min(side*(z[0]-x) for z in P if side*(z[0]-x)>0)
    return [t for t in Q if abs(P[t][0]-x)<a+b*c/a]
 def offer(s,u,g):return all(pay_d(s,u,d) for d in g)
 menu=[]
 for s,existing in sorted(bad.items()):
    m=[]
    for aa,qq in signrows(s,existing):
        T=tuple(limits(s,qq))
        if not T: choices=[aa]
        else:
            side=sign(P[T[0]][0]-P[s][0])
            choices=[aa+[('all',T)],aa+[('pre',T,-side),('suf',T,side)]]
        for row in choices:
            for G in parts(row):
                if all(any(offer(s,u,g) for u in range(n) if u!=s) for g in G):m.append(G)
    menu.append(m)
 best=float('inf'); cases=0
 # Full rooted geometry compare; use actual sparse suffix lists. To keep this small replay
 # separate from repository's graph matching backend, finish with literal tiny DP.
 for groups in product(*menu):
    gs=[tuple((r,) for r in aa) for aa in A]
    for s,G in zip(sorted(bad),groups):gs[s]=G
    lookup=[[] for _ in P]; owner=[]
    prefix={};suffix={}
    for s,G in enumerate(gs):
        for g in G:
            i=len(owner);lookup[s].append(i);owner.append((s,g))
            for d in g:
                if d[0]=='pre':prefix[s]=(i,d[1])
                if d[0]=='suf':suffix[s]=i
    elif_edges=[]
    for s,t in E:
        if s in bad and t in bad:
            p=[i for i in lookup[s] if offer(s,t,owner[i][1])]
            q=[i for i in lookup[t] if offer(t,s,owner[i][1])]
            elif_edges.append(((s,t),[()]+[(i,) for i in p+q]+[(i,j) for i in p for j in q]))
    for fg in product(*(m for _,m in elif_edges)):
        used={};base=F(0);ok=True
        for (e,_),g in zip(elif_edges,fg):
            if not g:continue
            if any(i in used for i in g):ok=False;break
            base+=Ecost[e]
            for i in g:used[i]=e[1] if owner[i][0]==e[0] else e[0]
        if not ok:continue
        menus=[]
        for s,i in suffix.items():
            if i in used:continue
            options=[(s,i,None,None)]
            for u in range(n):
                if u in bad or not offer(s,u,owner[i][1]):continue
                for j in lookup[u]:
                    if not offer(u,s,owner[j][1]):continue
                    assert P[owner[j][1][0][1]][0]!=P[u][0] # genuine proper suffix never remotely pays vertical
                    options.append((s,i,u,j))
            menus.append(options)
        for eg in product(*menus):
            fixed=dict(used);paid=base;private={};ok=True
            for s,i,u,j in eg:
                if u is None:private[s]=i;continue
                if j in fixed:ok=False;break
                fixed[i]=u;fixed[j]=s;paid+=cost(s,u)
            if not ok:continue
            rem=[i for i in range(len(owner)) if i not in fixed and i not in private.values()]
            ids={i:k for k,i in enumerate(rem)}
            def admissible_prefix(s,u):
                si=suffix[s]; pi,T=prefix[s]
                assert pi is not None
                def pair(v):return all(pay(s,u,t) or pay(s,v,t) for t in T)
                if si in fixed:return 0 if pair(fixed[si]) else float('inf')
                return min((cost(s,v) for v in range(n) if s!=v and v not in bad and offer(s,v,owner[si][1]) and pair(v)),default=float('inf'))
            for s,(pi,_) in prefix.items():
                if pi in fixed:paid+=admissible_prefix(s,fixed[pi])
            if paid==float('inf'):continue
            opts=[]
            for s,u in E:
                if s in bad and u in bad:continue
                B=[]
                for v,t in [(s,u),(u,s)]:
                    side=[]
                    for i in lookup[v]:
                        if i not in ids or not offer(v,t,owner[i][1]):continue
                        extra=admissible_prefix(v,t) if v in prefix and prefix[v][0]==i else F(0)
                        if extra<float('inf'):side.append((1<<ids[i],extra))
                    B.append(side)
                opts.extend((m,c+cost(s,u)) for side in B for m,c in side)
                opts.extend((m|m2,c+c2+cost(s,u)) for m,c in B[0] for m2,c2 in B[1])
            best=min(best,paid+cover(opts,len(rem)));cases+=1
 return best,cases

def compare(X,Y):
 P,E,pay,axis,bad,_=panel(X,Y);n=len(P)
 rng=random.Random(sum(int(x*612) for x in X)+77)
 W=[F(rng.randrange(9),rng.randrange(1,5)) for e in E]
 Ds=[(s,t) for s in range(n) for t in range(n) if s!=t]
 truth=cover([(sum(1<<j for j,(s,t) in enumerate(Ds) if s in (a,b) and pay(s,a+b-s,t)),w) for (a,b),w in zip(E,W)],len(Ds))
 value,cases=solve(P,E,pay,axis,bad,W)
 assert truth==value,(truth,value,X,Y)
 return [str(value),cases,len(bad)]

result=[compare(list(map(F,X)),list(map(F,Y))) for X,Y in [
 ([-9,0,10],[-9,0,10]),([-4,0,6],[-5,0,5]),([-7,0,7],[-5,0,9]),([-4,0,6,7],[-5,0,5]),
 ([-7,0,7,8],[-5,0,10]), (['-.4','0','1.4','1.9'],[-1,0,1]),
]]
H=[F(-1,2),F(0)]+[F(2)+F(i,400) for i in range(80)]+[F(18,5)]
# At the source x=0, a=2, b=c=1, d=18/5 is a real hazardous axis payer.
assert sum(F(2)<=x<F(5,2) for x in H)==80
d=H[-1]
assert 0<4*d-d*d-1<=2
potential=[]
for j,x in enumerate(H):
 for sg in [-1,1]:
    if not 0<=j+sg<len(H):continue
    a=sg*(H[j+sg]-x)
    if not (0<=j-sg<len(H) and sg*(x-H[j-sg])<1<a):continue
    if any(0<2*a*z-z*z-1<=2 for y in H if (z:=sg*(y-x))>0):
        potential.append((j,sg))
assert potential==[(1,1),(81,1)]

# Rational near-row case with a remotely shared proper suffix at the nearest forward column.
dx=F('1.4'); g=dx; cutoff=(dx*dx+3)/(2*dx)
assert 2*dx*g>dx*dx+1
assert dx<cutoff<F('1.9')<dx+1/dx
print(json.dumps({'weighted_panels':result,'shared_nearest_proper_suffix':str(cutoff),'dense_remaining_targets':80,'dense_exceptional_sources':len(potential)},sort_keys=True))
