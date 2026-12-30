"""Exact rank-one projection-order disjunction for eight-site reciprocal forms.
The checker enumerates all candidate order pairs and regenerates every affine row.
"""
from itertools import combinations, permutations
from functools import lru_cache
from collections import defaultdict

N=8; E=list(combinations(range(N),2)); EN={e:i for i,e in enumerate(E)}; T=sorted(combinations(range(N),3),key=lambda t:(t[2],t[0])); TN={t:i for i,t in enumerate(T)}; Q=tuple(combinations(range(N),4)); C=28 # constant zero angle

def parity(t):return (-1)**sum(a>b for a,b in combinations(t,2))
def ori(code,t):return (1 if code>>TN[tuple(sorted(t))]&1 else -1)*parity(t)
def cross_edges(code,q):
    a,b,c,d=q
    for x,y in [((a,b),(c,d)),((a,c),(b,d)),((a,d),(b,c))]:
        if ori(code,x+(y[0],))*ori(code,x+(y[1],))<0 and ori(code,y+(x[0],))*ori(code,y+(x[1],))<0:return x,y
    return None
@lru_cache(None)
def determinants(code):
    g=defaultdict(list);A=[]
    for q in Q:
        r=cross_edges(code,q)
        if r is not None:
            x,y=r;g[x].append(y);g[y].append(x);A.append((q,x,y))
    col={}
    for e in g:
        if e in col:continue
        assert not col # all seven necessary eight-point charts have one component
        col[e]=0;stack=[e]
        while stack:
            u=stack.pop()
            for v in g[u]:
                if v in col:assert col[v]!=col[u]
                else:col[v]=1-col[u];stack.append(v)
    dx={};dy={}
    for q,e,f in A:
        if col[e]:e,f=f,e
        w=e+f;sg=ori(code,e+(f[0],));dx[q]=-sg*parity(w);dy[q]=sg*parity(w)
    for q in Q:
        if q in dx:continue
        inside=[]
        for d in q:
            a,b,c=(x for x in q if x!=d);z=ori(code,(a,b,c))
            if all(ori(code,t)==z for t in ((a,b,d),(b,c,d),(c,a,d))):inside.append((a,b,c,d,z))
        assert len(inside)==1
        *w,z=inside[0];dx[q]=dy[q]=z*parity(w)
    return dx,dy,col

def signed_monotone(code,D,P):
    # For four x-ordered nodes, the second divided differences in omit-descending
    # order are monotone with sign of the third divided difference. For the y
    # projection both second and third signs reverse, so same test applies.
    for w in combinations(P,4):
        vals=[ori(code,t) for t in combinations(w,3)];s=D[tuple(sorted(w))]*parity(w)
        if any(s*(b-a)<0 for a,b in zip(vals,vals[1:])):return False
    # For any five nodes, third divided differences are a3+a4*sum(nodes).
    for w in combinations(P,5):
        vals=[D[tuple(sorted(t))]*parity(t) for t in combinations(w,4)]
        if sum(a!=b for a,b in zip(vals,vals[1:]))>1:return False
    return True
@lru_cache(None)
def axis_orders(code,axis):
    D=determinants(code)[axis]
    return tuple(P for P in permutations(range(N)) if P[0]<P[-1] and signed_monotone(code,D,P))

def pair_ok(code,X,Y):
    y={a:i for i,a in enumerate(Y)}
    for a,b,c in combinations(X,3):
        z=ori(code,(a,b,c))
        if y[b]>max(y[a],y[c]) and z>0:return False
        if y[b]<min(y[a],y[c]) and z<0:return False
    return True
@lru_cache(None)
def order_pairs(code):
    return tuple((x,y) for x in axis_orders(code,0) for y0 in axis_orders(code,1) for y in (y0,y0[::-1]) if pair_ok(code,x,y))

def direction_poset(code):
    A=[set() for e in E]
    for a,b,c in T:
        P=[EN[a,b],EN[a,c],EN[b,c]][::ori(code,(a,b,c))]
        for i,j in combinations(P,2):A[i].add(j)
    for k in range(len(E)):
      for i in range(len(E)):
        if k in A[i]:A[i]|=A[k]
    assert all(i not in A[i] for i in range(len(E)))
    return A

def case_rows(X,Y,h):
    """Each (i,j,a) means theta_i-theta_j<=a/2, theta_C=0.
    Formula derived by eliminating the common eigenaxis angle alpha.
    The actual strict generic case satisfies all the strict versions.
    """
    x={a:i for i,a in enumerate(X)};y={a:i for i,a in enumerate(Y)}
    nx={i for i,(a,b) in enumerate(E) if x[a]>x[b]};ny={i for i,(a,b) in enumerate(E) if y[a]>y[b]};px=set(range(C))-nx;py=set(range(C))-ny
    if h==0: # alpha in (0,1/2), x positive below alpha+1/2, y negative below alpha
        L=[(C,0)]+[(i,0) for i in ny]+[(i,-1) for i in px]
        U=[(C,1)]+[(i,0) for i in py]+[(i,-1) for i in nx]
    else: # alpha in (1/2,1), x negative below alpha-1/2, y negative below alpha
        L=[(C,1)]+[(i,0) for i in ny]+[(i,1) for i in nx]
        U=[(C,2)]+[(i,0) for i in py]+[(i,1) for i in px]
    return frozenset((i,j,b-a) for i,a in L for j,b in U)

@lru_cache(None)
def cases(code,vertical,bound):
    # Reduce only by known strict order constraints and the exact vertical angle.
    A=direction_poset(code);fixed={C:0,vertical:2*bound};res=set();skipped=0;raw=0
    for x0,y0 in order_pairs(code):
      for x,y in ((x0,y0),(x0[::-1],y0[::-1])):
       for h in (0,1):
        raw+=1;r=case_rows(x,y,h);rows=set();possible=True
        for i,j,a0 in r:
            a=a0
            # Substitute fixed angle, keeping one shared constant column.
            if i in fixed:a-=fixed[i];i=C
            if j in fixed:a+=fixed[j];j=C
            if i==j:
                if a<=0:possible=False;break
                continue
            # Integer half-turn bounds: -2 < theta differences*2 < 2 (unless both fixed).
            low,high=(-2,2) if i!=C and j!=C else (0,2) if j==C else (-2,0)
            if i!=C and j!=C:
                if j in A[i]:high=0
                elif i in A[j]:low=0
            if a<=low:possible=False;break
            if a>=high:continue
            rows.add((i,j,a))
        if not possible:skipped+=1;continue
        res.add(tuple(sorted(rows)))
    assert res
    return tuple(sorted(res)),raw,skipped

def verify_cover(code,vertical,bound,selected):
    R,_,_=cases(code,vertical,bound);ss=set(map(tuple,selected));assert ss
    assert all(type(i)==type(j)==type(a)==int and 0<=i<=C and 0<=j<=C and i!=j and -2<a<2 for i,j,a in ss)
    assert ss<=set().union(*map(set,R))
    assert all(ss.intersection(r) for r in R)
    return tuple(sorted(ss))

@lru_cache(None)
def rowbank(code,vertical,bound):
    R,_,_=cases(code,vertical,bound);M=defaultdict(int)
    for k,r in enumerate(R):
        for z in r:M[z]|=1<<k
    return tuple(sorted(M)),tuple(M[z] for z in sorted(M)),(1<<len(R))-1

def choose(code,vertical,bound,theta):
    """Floating chooser only. Exact verify_cover is the trusted step."""
    rows,masks,full=rowbank(code,vertical,bound);T=tuple(theta)+(0.,);viol=[T[i]-T[j]-a/2 for i,j,a in rows]
    remaining=full;selected=[];gap=float('inf');candidates=[k for k,v in enumerate(viol) if v>1e-8]
    covered=0
    for k in candidates:covered|=masks[k]
    if covered!=full:return None
    # Avoid tiny gaps if a stronger common violating row has the same coverage.
    while remaining:
        q=max(candidates,key=lambda k:((masks[k]&remaining).bit_count()*min(viol[k],.1)**.45,viol[k],-k))
        assert masks[q]&remaining;selected.append(rows[q]);remaining&=~masks[q];gap=min(gap,viol[q])
        if len(selected)>16:return None
    # Remove any redundant selected row, while preserving literal coverage.
    for q in tuple(selected):
        S=[r for r in selected if r!=q];B=0
        for r in S:B|=masks[rows.index(r)]
        if B==full:selected=S
    verify_cover(code,vertical,bound,selected)
    return gap/max(1,len(selected))**.5,selected
