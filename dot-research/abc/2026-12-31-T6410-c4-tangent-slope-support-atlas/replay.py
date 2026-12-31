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

def gp_check(D,r):
 fail=[]
 for S in combinations(range(8),r-2):
    rem=[a for a in range(8) if a not in S]
    for a,b,c,d in combinations(rem,4):
      p=[D(S+(a,b))*D(S+(c,d)),-D(S+(a,c))*D(S+(b,d)),D(S+(a,d))*D(S+(b,c))]
      if min(p)==max(p):fail.append((S,a,b,c,d,p))
 return fail

W0=[11259033427116627,28099140433384273,562937067976513,3588788773021710,30328992650626643,27021617719842801,30394929302078209]
def det5(code,dx,dy):
 D5={}
 for T in combinations(range(8),5):
   vals=[]
   for S in combinations(T,3):
    a,b=[x for x in T if x not in S]
    u=dx(S+(a,))*dy(S+(b,));v=dx(S+(b,))*dy(S+(a,))
    if u!=v:vals.append(u*ori(code,S)*parity(S+(a,b)))
   assert len(set(vals))==1;D5[T]=vals[0]
 return D5
def threshold_order(code):
 X,Y,_=determinants(code)
 dx=lambda t:X[tuple(sorted(t))]*parity(t)
 dy=lambda t:Y[tuple(sorted(t))]*parity(t)
 D5=det5(code,dx,dy)
 Qs=[q for q in Q if cross_edges(code,q) is not None]
 A={q:set() for q in Qs}
 for p,q in combinations(Qs,2):
    S=tuple(sorted(set(p)&set(q)))
    if len(S)!=3:continue
    a=next(iter(set(p)-set(S)));b=next(iter(set(q)-set(S)))
    # A(p)*D_Y(q)-A(q)*D_Y(p) sign = ori(S)*D5(S,a,b).
    # r(p)-r(q)= -this / (D_Y(p)*D_Y(q)), with signs in same local row orders.
    sg=-ori(code,S)*D5[tuple(sorted(S+(a,b)))]*parity(S+(a,b))*dy(S+(a,))*dy(S+(b,))
    if sg<0:A[p].add(q)
    else:A[q].add(p)
 edges0=sum(map(len,A.values()))
 for k in Qs:
    for i in Qs:
      if k in A[i]:A[i]|=A[k]
 cyc=[i for i in Qs if i in A[i]]
 reverse={q:{p for p in Qs if q in A[p]} for q in Qs}
 return Qs,edges0,A,reverse,cyc

def schedule(code):
 X,Y,col=determinants(code);Q0=[q for q in Q if cross_edges(code,q) is not None]
 links={q:cross_edges(code,q) for q in Q0}
 old=sorted(e for e,k in col.items() if k==0);new=sorted(f for f,k in col.items() if k==1)
 avail={e:[] for e in old};qmap={}
 for q,(e,f) in links.items():
   if col[e]:e,f=f,e
   avail[e].append(f);qmap[e,f]=q
 match=[]
 def rec(i,S,cur):
   if i==len(old):match.append(cur);return
   e=old[i]
   for f in avail[e]:
     if f not in S:rec(i+1,S|{f},cur+[(e,f)])
 rec(0,set(),[]);assert len(match)==1
 M=match[0];em={e:qmap[e,f] for e,f in M};fm={f:qmap[e,f] for e,f in M}
 events=set(em.values());A={q:set() for q in Q0}
 for q,(e,f) in links.items():
   if col[e]:e,f=f,e
   if q not in events:A[em[e]].add(q);A[q].add(fm[f])
 def closure(A):
   for k in Q0:
    for i in Q0:
     if k in A[i]:A[i]|=A[k]
   assert all(q not in A[q] for q in Q0)
 closure(A)
 return Q0,events,A
def extent(Q,A):
 return sum(map(len,A.values())),[q for q in Q if not any(q in A[p] for p in Q)],[q for q in Q if not A[q]]

import json
from fractions import Fraction as F
DATA=json.loads("[[0,[225,54,25,23,15,8,8],[[[[0,1,5,7],[0,2,3,4],[1,3,4,5]],[[1,2,5,7],[3,4,5,7]],[]],[[[0,2,3,4],[1,3,4,5],[4,5,6,7]],[[0,1,2,6],[1,2,5,7],[3,4,5,7]],[]],[[[0,2,3,4],[1,3,4,5],[4,5,6,7]],[[0,1,2,6],[2,3,4,6],[3,4,5,7]],[[7,4,5]]],[[[0,2,3,4],[1,3,4,5],[4,5,6,7]],[[0,1,2,6],[1,2,5,7],[2,3,4,6],[3,4,5,7]],[]],[[[0,1,5,7],[0,2,3,4],[1,3,4,5],[4,5,6,7]],[[0,1,2,6],[1,2,5,7],[2,3,4,6]],[]],[[[0,1,5,7],[0,2,3,4],[1,3,4,5],[4,5,6,7]],[[0,1,2,6],[1,2,5,7],[3,4,5,7]],[]],[[[0,1,5,7],[0,2,3,4],[1,3,4,5],[4,5,6,7]],[[0,1,2,6],[2,3,4,6],[3,4,5,7]],[]],[[[0,1,5,7],[0,2,3,4],[1,3,4,5],[4,5,6,7]],[[0,1,2,6],[1,2,5,7],[2,3,4,6],[3,4,5,7]],[]]]],[1,[105,20,10,8,3,2,2],[[[[0,1,2,4],[0,1,3,5],[1,5,6,7]],[[0,3,6,7],[1,2,3,4],[2,4,5,6]],[]],[[[0,1,2,4],[0,1,3,5],[1,5,6,7],[2,4,6,7]],[[0,3,6,7],[1,2,3,4],[2,4,5,6]],[]]]],[2,[225,59,29,24,16,7,7],[[[[0,1,2,5],[0,1,3,4],[2,5,6,7]],[[0,1,6,7],[1,2,3,4],[3,5,6,7]],[[4,1,3]]],[[[0,1,2,5],[0,1,3,4],[2,5,6,7]],[[0,1,6,7],[2,4,5,6],[3,5,6,7]],[]],[[[0,1,2,5],[0,1,3,4],[2,5,6,7]],[[0,1,6,7],[1,2,3,4],[2,4,5,6],[3,5,6,7]],[]],[[[0,1,2,5],[0,1,3,4],[2,5,6,7],[3,4,5,7]],[[0,1,6,7],[1,2,3,4],[2,4,5,6]],[]],[[[0,1,2,5],[0,1,3,4],[2,5,6,7],[3,4,5,7]],[[0,1,6,7],[1,2,3,4],[3,5,6,7]],[]],[[[0,1,2,5],[0,1,3,4],[2,5,6,7],[3,4,5,7]],[[0,1,6,7],[2,4,5,6],[3,5,6,7]],[]],[[[0,1,2,5],[0,1,3,4],[2,5,6,7],[3,4,5,7]],[[0,1,6,7],[1,2,3,4],[2,4,5,6],[3,5,6,7]],[]]]],[3,[465,164,84,71,60,25,23],[[[[0,1,2,5],[0,1,3,6],[2,4,5,7]],[[0,1,6,7],[1,2,3,6],[2,3,4,5]],[[4,2,5]]],[[[0,1,2,5],[0,1,3,6],[2,4,5,7]],[[0,1,2,4],[0,1,6,7],[1,2,3,6],[2,3,4,5]],[]],[[[0,1,2,5],[0,1,3,6],[2,4,5,7]],[[0,1,2,4],[1,2,3,6],[2,3,4,5],[4,5,6,7]],[[7,4,5]]],[[[0,1,2,5],[0,1,3,6],[2,4,5,7]],[[0,1,6,7],[1,2,3,6],[2,3,4,5],[4,5,6,7]],[]],[[[0,1,2,5],[0,1,3,6],[2,4,5,7]],[[0,1,2,4],[0,1,6,7],[1,2,3,6],[2,3,4,5],[4,5,6,7]],[]],[[[0,1,2,5],[0,1,3,6],[3,5,6,7]],[[0,1,2,4],[0,1,6,7],[2,3,4,5],[4,5,6,7]],[]],[[[0,1,2,5],[0,1,3,6],[3,5,6,7]],[[0,1,2,4],[0,1,6,7],[1,2,3,6],[2,3,4,5],[4,5,6,7]],[]],[[[0,1,3,6],[2,4,5,7],[3,5,6,7]],[[0,1,2,4],[0,1,6,7],[2,3,4,5]],[]],[[[0,1,3,6],[2,4,5,7],[3,5,6,7]],[[0,1,6,7],[1,2,3,6],[2,3,4,5]],[[0,1,6],[4,2,5]]],[[[0,1,3,6],[2,4,5,7],[3,5,6,7]],[[0,1,2,4],[0,1,6,7],[1,2,3,6],[2,3,4,5]],[]],[[[0,1,3,6],[2,4,5,7],[3,5,6,7]],[[0,1,2,4],[0,1,6,7],[2,3,4,5],[4,5,6,7]],[]],[[[0,1,3,6],[2,4,5,7],[3,5,6,7]],[[0,1,6,7],[1,2,3,6],[2,3,4,5],[4,5,6,7]],[[0,1,6]]],[[[0,1,3,6],[2,4,5,7],[3,5,6,7]],[[0,1,2,4],[0,1,6,7],[1,2,3,6],[2,3,4,5],[4,5,6,7]],[]],[[[0,1,2,5],[0,1,3,6],[2,4,5,7],[3,5,6,7]],[[0,1,6,7],[2,3,4,5]],[[4,2,5]]],[[[0,1,2,5],[0,1,3,6],[2,4,5,7],[3,5,6,7]],[[0,1,2,4],[0,1,6,7],[2,3,4,5]],[]],[[[0,1,2,5],[0,1,3,6],[2,4,5,7],[3,5,6,7]],[[0,1,6,7],[1,2,3,6],[2,3,4,5]],[[4,2,5]]],[[[0,1,2,5],[0,1,3,6],[2,4,5,7],[3,5,6,7]],[[0,1,2,4],[0,1,6,7],[1,2,3,6],[2,3,4,5]],[]],[[[0,1,2,5],[0,1,3,6],[2,4,5,7],[3,5,6,7]],[[0,1,2,4],[2,3,4,5],[4,5,6,7]],[]],[[[0,1,2,5],[0,1,3,6],[2,4,5,7],[3,5,6,7]],[[0,1,6,7],[2,3,4,5],[4,5,6,7]],[]],[[[0,1,2,5],[0,1,3,6],[2,4,5,7],[3,5,6,7]],[[0,1,2,4],[0,1,6,7],[2,3,4,5],[4,5,6,7]],[]],[[[0,1,2,5],[0,1,3,6],[2,4,5,7],[3,5,6,7]],[[0,1,2,4],[1,2,3,6],[2,3,4,5],[4,5,6,7]],[]],[[[0,1,2,5],[0,1,3,6],[2,4,5,7],[3,5,6,7]],[[0,1,6,7],[1,2,3,6],[2,3,4,5],[4,5,6,7]],[]],[[[0,1,2,5],[0,1,3,6],[2,4,5,7],[3,5,6,7]],[[0,1,2,4],[0,1,6,7],[1,2,3,6],[2,3,4,5],[4,5,6,7]],[]]]],[4,[225,54,32,30,23,13,13],[[[[0,3,4,6],[3,5,6,7]],[[0,1,2,3],[1,3,4,5],[1,5,6,7],[2,4,5,6]],[[7,5,6]]],[[[0,1,5,7],[0,3,4,6],[3,5,6,7]],[[1,3,4,5],[1,5,6,7]],[]],[[[0,1,5,7],[0,3,4,6],[3,5,6,7]],[[0,1,2,3],[1,3,4,5],[1,5,6,7],[2,4,5,6]],[]],[[[0,1,5,7],[2,4,6,7],[3,5,6,7]],[[0,1,2,3],[1,3,4,5],[1,5,6,7]],[]],[[[0,1,5,7],[2,4,6,7],[3,5,6,7]],[[0,1,2,3],[1,3,4,5],[2,4,5,6]],[]],[[[0,1,5,7],[2,4,6,7],[3,5,6,7]],[[0,1,2,3],[1,3,4,5],[1,5,6,7],[2,4,5,6]],[]],[[[0,3,4,6],[2,4,6,7],[3,5,6,7]],[[0,1,2,3],[1,3,4,5],[1,5,6,7]],[]],[[[0,3,4,6],[2,4,6,7],[3,5,6,7]],[[0,1,2,3],[1,3,4,5],[1,5,6,7],[2,4,5,6]],[]],[[[0,1,5,7],[0,3,4,6],[2,4,6,7],[3,5,6,7]],[[0,1,2,3],[1,3,4,5],[1,5,6,7]],[]],[[[0,1,5,7],[0,3,4,6],[2,4,6,7],[3,5,6,7]],[[1,3,4,5],[2,4,5,6]],[[2,4,6]]],[[[0,1,5,7],[0,3,4,6],[2,4,6,7],[3,5,6,7]],[[0,1,2,3],[1,3,4,5],[2,4,5,6]],[]],[[[0,1,5,7],[0,3,4,6],[2,4,6,7],[3,5,6,7]],[[1,3,4,5],[1,5,6,7],[2,4,5,6]],[[2,4,6]]],[[[0,1,5,7],[0,3,4,6],[2,4,6,7],[3,5,6,7]],[[0,1,2,3],[1,3,4,5],[1,5,6,7],[2,4,5,6]],[]]]],[5,[225,45,22,19,17,7,7],[[[[0,1,2,5],[0,2,4,6],[1,3,5,6]],[[0,1,2,4],[2,3,4,5]],[]],[[[0,1,2,5],[0,1,3,7],[0,2,4,6],[1,3,5,6]],[[1,2,3,7],[2,3,4,5]],[[7,1,3]]],[[[0,1,2,5],[0,1,3,7],[0,2,4,6],[1,3,5,6]],[[0,1,2,4],[1,2,3,7],[2,3,4,5]],[[7,1,3]]],[[[0,1,2,5],[0,1,3,7],[0,2,4,6],[1,3,5,6]],[[0,1,2,4],[1,2,3,7],[3,5,6,7]],[[4,0,2]]],[[[0,1,2,5],[0,1,3,7],[0,2,4,6],[1,3,5,6]],[[0,1,2,4],[2,3,4,5],[3,5,6,7]],[]],[[[0,1,2,5],[0,1,3,7],[0,2,4,6],[1,3,5,6]],[[1,2,3,7],[2,3,4,5],[3,5,6,7]],[]],[[[0,1,2,5],[0,1,3,7],[0,2,4,6],[1,3,5,6]],[[0,1,2,4],[1,2,3,7],[2,3,4,5],[3,5,6,7]],[]]]],[6,[225,45,22,19,17,11,11],[[[[0,3,4,5],[0,5,6,7],[1,2,3,4]],[[0,1,3,5],[1,2,4,7],[1,3,4,6]],[[2,1,4]]],[[[0,3,4,5],[0,5,6,7],[1,2,3,4]],[[0,1,3,5],[1,2,4,7],[1,3,4,6],[3,5,6,7]],[[2,1,4]]],[[[0,3,4,5],[2,4,5,6]],[[0,1,3,5],[1,2,4,7],[1,3,4,6],[3,5,6,7]],[[0,3,5]]],[[[0,3,4,5],[0,5,6,7],[2,4,5,6]],[[0,1,3,5],[1,2,4,7],[1,3,4,6]],[]],[[[0,3,4,5],[0,5,6,7],[2,4,5,6]],[[0,1,3,5],[1,2,4,7],[1,3,4,6],[3,5,6,7]],[]],[[[1,2,3,4],[2,4,5,6]],[[1,2,4,7],[1,3,4,6],[3,5,6,7]],[]],[[[0,3,4,5],[1,2,3,4],[2,4,5,6]],[[0,1,3,5],[1,2,4,7],[1,3,4,6],[3,5,6,7]],[[0,3,5]]],[[[0,5,6,7],[1,2,3,4],[2,4,5,6]],[[0,1,3,5],[1,2,4,7],[1,3,4,6]],[]],[[[0,5,6,7],[1,2,3,4],[2,4,5,6]],[[0,1,3,5],[1,2,4,7],[1,3,4,6],[3,5,6,7]],[]],[[[0,3,4,5],[0,5,6,7],[1,2,3,4],[2,4,5,6]],[[0,1,3,5],[1,2,4,7],[1,3,4,6]],[]],[[[0,3,4,5],[0,5,6,7],[1,2,3,4],[2,4,5,6]],[[0,1,3,5],[1,2,4,7],[1,3,4,6],[3,5,6,7]],[]]]]]")

def forces(code,A,B):
 dx,dy,col=determinants(code)
 U=[]
 for p in range(8):
    cp=[(0,q) for q in A if p in q]+[(1,q) for q in B if p in q]
    if len(cp)!=2:continue
    (r,P),(s,Q)=cp
    def sign(side,q):return (-1 if side==0 else 1)*dy[q]*(-1)**q.index(p)*ori(code,tuple(v for v in q if v!=p))
    if sign(r,P)==sign(s,Q):continue
    # For previous atlas, same-metric opposite-sign degree-two ruled out.
    assert r==0 and s==1
    lo=set(P)-set(Q);hi=set(Q)-set(P);common=set(P)&set(Q)-{p}
    assert lo and hi and len(common)<=2
    U.append((p,tuple(sorted(lo)),tuple(sorted(common)),tuple(sorted(hi))))
 return U
def conditions(code,A,B):
 U=forces(code,A,B)
 equal=[];less=[]
 for p,lo,mid,hi in U:
   idx=lambda q:EN[tuple(sorted((p,q)))]
   lo,mid,hi=tuple(map(idx,lo)),tuple(map(idx,mid)),tuple(map(idx,hi))
   less.extend([(v,w) for v in hi for w in lo])
   less.extend([(v,w) for v in hi for w in mid])
   less.extend([(v,w) for v in mid for w in lo])
   equal.extend(combinations(mid,2))
 return U,tuple(less),tuple(equal)
def dsuequal(eq):
 root=list(range(28))
 def find(a):
    while root[a]!=a:a=root[a]
    return a
 for a,b in eq:root[find(a)]=find(b)
 return tuple(find(a) for a in range(28))
def cyclic(rows,root):
 B=[0]*28
 for a,b in rows:
    x,y=root[a],root[b]
    if x==y:return True
    B[x]|=1<<y
 for k in range(28):
    for i in range(28):
      if B[i]>>k&1:B[i]|=B[k]
 ans=any(B[i]>>i&1 for i in range(28))
 # Independent topological deletion on equality-contracted original graph.
 G={i:set() for i in set(root)}
 for a,b in rows:G[root[a]].add(root[b])
 while G:
    # Remove vertices with no outgoing edges; delete them from remaining arcs.
    zeros={i for i in G if not G[i]}
    if not zeros:break
    for i in zeros:del G[i]
    for i in G:G[i]-=zeros
 assert bool(G)==ans
 return ans
def geom_rows(code,X,Y):
 x={a:i for i,a in enumerate(X)};y={a:i for i,a in enumerate(Y)}
 s=[((x[a]>x[b])==(y[a]>y[b]))*2-1 for a,b in E]
 out=[]
 for p in range(8):
   for q,r in combinations((a for a in range(8) if a!=p),2):
      i,j=EN[tuple(sorted((p,q)))],EN[tuple(sorted((p,r)))]
      if s[i]!=s[j]:continue
      z=ori(code,(p,q,r))*(1 if (x[p]<x[q])==(x[p]<x[r]) else -1)*s[i]
      out.append((i,j) if z>0 else(j,i))
 return s,tuple(out)
out=[]
for cl,counts,RR in DATA:
 w=W0[cl];RR=[(tuple(map(tuple,U)),tuple(map(tuple,V)),tuple(map(tuple,T))) for U,V,T in RR]
 maps=[]
 for U,V,T in RR:
    F0,less,eq=conditions(w,U,V)
    root=dsuequal(eq)
    maps.append((U,V,T,F0,less,eq,root))
 bank=[geom_rows(w,X,Y) for X,Y in order_pairs(w)]
 cnt=[0]*len(RR);num0=len(bank);pruned=[]
 for i,(U,V,T,F0,less,eq,root) in enumerate(maps):
    for s,rs in bank:
      if not all(s[EN[tuple(sorted((p,q)))]]*s[EN[tuple(sorted((p,r)))]]==-1 for p,q,r in T):continue
      if not cyclic(rs+less,root):cnt[i]+=1
    if not cnt[i]:
       pruned.append(i);print('PRUNED',cl,i,F0,len(less),len(eq),flush=True)
 print('class',cl,'old',len(RR),'axis pairs',num0,'retained',sum(x>0 for x in cnt),'counts',cnt,flush=True)
 out.append([cl,cnt,pruned])
print("COUNTS",json.dumps(out,separators=(',',':')),flush=True)

# Literal same-outward-normal contact circles/ellipses, in rational coordinates.
def literal_ori(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
p=(F(1),F(0))
def power(q,H):
 x,y=q
 return x*x+y*y-1 if H==0 else x*x+2*y*y+x-2
def site(m,H):
 t=F(2 if H==0 else 3,1)/(1+(1 if H==0 else 2)*m*m)
 return 1-t,m*t
def ratio(q):
 x,y=q
 return y*y/((x-1)**2+y*y)
controls=0
import random
rng=random.Random(78125)
upper=[F(n,d)*sg for n in range(2,14) for d in range(1,n) for sg in (-1,1)]
lower=[F(n,d)*sg for d in range(2,14) for n in range(1,d) for sg in (-1,1)]
for a in (0,1,2):
  shared=[F(1),F(-1)][:a]
  for tries in range(500):
    L=[p]+[site(m,0) for m in shared+rng.sample(sorted(set(upper)),3-a)]
    H=[p]+[site(m,1) for m in shared+rng.sample(sorted(set(lower)),3-a)]
    P=list(set(L+H))
    if len(P)!=7-a or not all(literal_ori(x,y,z) for x,y,z in combinations(P,3)):continue
    break
  else:raise AssertionError
  assert set(L)&set(H)=={p}|{site(m,0) for m in shared}
  assert all(power(q,0)==0 for q in L) and all(power(q,1)==0 for q in H)
  assert all(power(q,1)>0 for q in L if q not in H)
  assert all(power(q,0)>0 for q in H if q not in L)
  assert all(ratio(q)>F(1,2) for q in L if q not in H)
  assert all(ratio(q)<F(1,2) for q in H if q not in L)
  assert all(ratio(q)==F(1,2) for q in L if q!=p and q in H)
  for q in P:
    x,y=q
    assert power(q,1)-F(3,2)*power(q,0)==((y*y-(x-1)**2)/2)
  controls+=len(P)
  print("literal tangent common contacts",a+1,"point count",len(P),"L",L,"H",H)
# Inserting a low contact in the wrong sector actually violates emptiness.
assert power(site(F(1,3),0),1)<0
assert power(site(F(2),1),0)<0
print('literal point identities',controls,'wrong-sector exclusion controls',2)
