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

"""Bounded numerical search over the exact necessary projection orders; only exact Fraction controls count."""
from pathlib import Path
import sys,math,json
from fractions import Fraction as F
import numpy as np
from scipy.optimize import linprog
rng=np.random.default_rng(6233);W=[11259033427116627,28099140433384273,562937067976513,3588788773021710,30328992650626643,27021617719842801,30394929302078209]

def vand(x,a,b,c):return (x[b]-x[a])*(x[c]-x[a])*(x[c]-x[b])
def linear(v,axis,code,order):
    dx,dy,_=determinants(code);M=[]
    for a,b,c in T:
        z=np.zeros(8);z[a]=v[c]-v[b];z[b]=v[a]-v[c];z[c]=v[b]-v[a];z*=ori(code,(a,b,c))*(1 if axis==1 else -1);M.append(z)
    for q in Q:
        z=np.zeros(8);sg=(dx if axis==1 else dy)[q]
        for k,i in enumerate(q):
            a,b,c=[j for j in q if j!=i];z[i]=sg*((-1)**(k+(1 if axis==1 else 0)))*vand(v,a,b,c)
        M.append(z)
    for a,b in zip(order,order[1:]):z=np.zeros(8);z[b]=1;z[a]=-1;M.append(z)
    M=np.asarray(M);scale=np.max(np.abs(M),axis=1)
    if min(scale)<1e-14:return None
    M/=scale[:,None];obj=[0.]*8+[-1.];bounds=[(0.,1.)]*8+[(0,None)];bounds[order[0]]=(0,0);bounds[order[-1]]=(1,1)
    res=linprog(obj,A_ub=np.column_stack([-M,np.ones(len(M))]),b_ub=np.zeros(len(M)),bounds=bounds,method='highs')
    if not res.success or res.x[-1]<1e-7:return None
    return res.x[:8],float(res.x[-1])

def bank(order,gaps=None):
    if gaps is None:gaps=np.ones(7)
    z=np.r_[0,np.cumsum(gaps)];z/=z[-1];out=np.zeros(8)
    for a,b in zip(order,z):out[a]=b
    return out

def verify(x,y,code):
    dx,dy,col=determinants(code);sub=lambda a,b:(a[0]-b[0],a[1]-b[1]);cr=lambda a,b:a[0]*b[1]-a[1]*b[0]
    for sc in (10**6,10**8,10**10,10**12):
        P=[(F(round(a*sc),sc),F(round(b*sc),sc)) for a,b in zip(x,y)]
        if any(ori(code,(a,b,c))*cr(sub(P[b],P[a]),sub(P[c],P[a]))<=0 for a,b,c in T):continue
        def det(q,o):
            a,b,c,d=q;U,V,W=(sub(P[i],P[d]) for i in (a,b,c));z=[P[i][o]**2-P[d][o]**2 for i in (a,b,c)];return cr(U,V)*z[2]+cr(V,W)*z[0]+cr(W,U)*z[1]
        if any(dx[q]*det(q,0)<=0 or dy[q]*det(q,1)<=0 for q in Q):continue
        ts=[]
        for q in Q:
            cross=cross_edges(code,q)
            if cross is None:continue
            e,f=cross
            if col[e]:e,f=f,e
            a,b=(P[i] for i in e);c,d=(P[i] for i in f);u=sub(b,a);v=sub(d,c);D=cr(u,v);t=cr(sub(c,a),v)/D;s=cr(sub(c,a),u)/D;assert 0<t<1 and 0<s<1
            A=t*(1-t)*u[0]**2;B=t*(1-t)*u[1]**2;C0=s*(1-s)*v[0]**2;H=s*(1-s)*v[1]**2;assert A<C0 and B>H;ts.append((C0-A)/(B-H))
        g2=max(ts)/min(ts);L=min(ts)*F(999999,1000000);H=max(ts)*F(1000001,1000000)
        # Exact independent center half-plane interval verification for all 28 pairs.
        def edges(rho):
            S=set()
            for i,j in E:
                a,b=P[i],P[j];d=sub(b,a);v=(-d[1],d[0]);LL=[];UU=[]
                for k,p in enumerate(P):
                    if k in (i,j):continue
                    h=2*(v[0]*(p[0]-a[0])+v[1]*(p[1]-a[1]));assert h
                    c=(p[0]-a[0])*(p[0]-b[0])+rho*(p[1]-a[1])*(p[1]-b[1]);(UU if h>0 else LL).append(c/h)
                if LL and UU and max(LL)>=min(UU):continue
                lo=max(LL) if LL else None;hi=min(UU) if UU else None;z=(lo+hi)/2 if lo is not None and hi is not None else lo+1 if lo is not None else hi-1 if hi is not None else F(0)
                cc=((a[0]+b[0])/2+z*v[0],(a[1]+b[1])/2+z*v[1]/rho);power=lambda q:(q[0]-cc[0])**2+rho*(q[1]-cc[1])**2;R=power(a);assert R==power(b)>0 and all(power(p)>R for k,p in enumerate(P) if k not in (i,j));S.add((i,j))
            return S
        low,high=edges(L),edges(H);assert len(low|high)==28
        return {'P':[[str(t) for t in a] for a in P],'rho_low':str(L),'rho_high':str(H),'g2':str(g2),'g':math.sqrt(float(g2)),'strict_g':math.sqrt(float(H/L)),'edges':[len(low),len(high)]}
    return None


# New independent, seeded pilot. Exact replay on every improving stock.
for cl in (0,1,5,6,2,3,4):
 w=W[cl];pairs=list(order_pairs(w));rng.shuffle(pairs);best=None;counts=[0,0,0,0]
 for ci,(X,Y) in enumerate(pairs):
    starts=4 if ci<100 else 2
    for trial in range(starts):
      x=bank(X, None if trial==0 else rng.lognormal(0,2.2,7))
      res=linear(x,1,w,Y);counts[0]+=1
      if res is None:continue
      y,_=res;counts[1]+=1
      for it in range(12):
        # Randomly perturb the convex feasible LP anchor in either direction.
        res=linear(y,0,w,X)
        if res is None:break
        x,_=res;counts[2]+=1
        z=verify(x,y,w)
        if z:
          counts[3]+=1
          if best is None or F(z['g2'])<F(best['g2']):
            best=z;print('EXACT',cl,ci,trial,it,z['g'],json.dumps(z,separators=(',',':')),flush=True)
          break
        res=linear(x,1,w,Y)
        if res is None:break
        y,_=res
    if ci%30==29:print('PROGRESS',cl,ci+1,len(pairs),counts,flush=True)
 print('CLASS',cl,counts,'best',None if best is None else best['g'],flush=True)
