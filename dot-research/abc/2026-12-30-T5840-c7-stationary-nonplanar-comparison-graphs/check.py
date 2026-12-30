from fractions import Fraction as F
from functools import reduce
import itertools, math, json, sys

def add(p,q): return tuple(p[k]+q[k] for k in range(4))
def sub(p,q): return tuple(p[k]-q[k] for k in range(4))
def scl(p,s): return tuple(v*s for v in p)
def poly(*c): return tuple(F(v) for v in c)+(F(0),)*(4-len(c))
def val(p,x): return sum(p[k]*x**k for k in range(4))
def der(p): return (p[1],2*p[2],3*p[3],F(0))
def translate(p,h): return tuple(sum(p[j]*math.comb(j,k)*h**(j-k) for j in range(k,4)) for k in range(4))
def f(x): return x**3-3*x
def div_linear(p,b):
    q2=p[3]; q1=p[2]+b*q2; q0=p[1]+b*q1
    assert p[0]+b*q0==0
    return (q0,q1,q2,F(0))
def bern(p,a,b):
    h=b-a; dp=der(p)
    return (val(p,a),val(p,a)+h*val(dp,a)/3,
            val(p,b)-h*val(dp,b)/3,val(p,b))
def subs(p,a,b):
    out=[]; stack=[(a,b,0)]
    while stack:
        x,y,k=stack.pop()
        v=bern(p,x,y)
        if v[0]>=0 and v[3]>=0 and v[1]>0 and v[2]>0:
            out.append((x,y,v)); continue
        assert k<128
        z=(x+y)/2
        stack.extend(((z,y,k+1),(x,z,k+1)))
    return out

import sympy as sp
from pathlib import Path

def check(D,central):
    labels=D['labels']; n=len(labels)
    P=[tuple(map(F,row[:4])) for row in D['coeff']]
    rates=[F(row[4]) for row in D['coeff']]
    E=[(F(x),labels.index(u),labels.index(v)) for x,u,v in D['events']]
    assert all(E[k][0]<E[k+1][0] for k in range(len(E)-1))
    graph={frozenset((labels[u],labels[v])) for x,u,v in E}
    assert len(graph)==len(E)
    groups=D['groups']; G={label:k for k,g in enumerate(groups) for label in g}
    assert len(G)==n and set(G)==set(labels) and len(groups)==6
    for g in groups:
        S={g[0]}
        while True:
            S1=S|{v for u in S for v in g if frozenset((u,v)) in graph}
            if S==S1:break
            S=S1
        assert S==set(g)
    partition=[[G[z] for z in p] for p in D['partition']]
    assert sorted(sum(partition,[]))==list(range(6))
    cross={frozenset(G[x] for x in edge) for edge in graph if len({G[x] for x in edge})==2}
    assert cross=={frozenset((u,v)) for u in partition[0] for v in partition[1]}
    # Check the literal stationary edges and their middle-root type independently.
    drops=[];outs=[];leading=[]
    for x,u,v in E:
        assert val(P[u],x)==val(P[v],x)
        d=val(der(sub(P[u],P[v])),x);assert d>0 and d==rates[v]-rates[u]
        drops.append(d)
        for k in range(n):
            if k not in [u,v]:
                a=val(sub(P[k],P[u]),x);assert a>0;outs.append(a)
        if P[v][3]>P[u][3]:leading.append((x,u,v))
        if central: assert P[v][3]>P[u][3]
    # Actual earlier/later global winner samples, not just signs of pair differences.
    z=sp.symbols('z');roots=[]
    for i,j in itertools.combinations(range(n),2):
        q=sp.Poly(sum(sp.Rational(sub(P[i],P[j])[k])*z**k for k in range(4)),z)
        if q.is_zero:raise AssertionError
        for (a,b),mult in q.intervals(eps=sp.Rational(1,10**30)):
            roots.append((F(a),F(b)))
    roots.sort();boxes=[]
    for a,b in roots:
        if boxes and a<=boxes[-1][1]:boxes[-1]=(boxes[-1][0],max(boxes[-1][1],b))
        else:boxes.append((a,b))
    assert boxes
    samples=[boxes[0][0]-1]+[(a[1]+b[0])/2 for a,b in zip(boxes,boxes[1:])]+[boxes[-1][1]+1]
    strict=[]
    for x in samples:
        v=[val(p,x) for p in P];m=min(v)
        if v.count(m)==1:strict.append((x,v.index(m)))
    actual=[(str(x),labels[u],labels[v]) for x,u,v in E
            if any(y<x and a==v for y,a in strict) and any(y>x and a==u for y,a in strict)]
    # Five sign separation by the leading coefficient gives exactly three simple roots
    # when the crossing is a positive derivative and the leading coefficient is negative.
    for x,u,v in leading:
        q=sub(P[u],P[v]); poly0=sp.Poly(sum(sp.Rational(q[k])*z**k for k in range(4)),z)
        roots0=poly0.intervals(eps=sp.Rational(1,10**30))
        assert len(roots0)==3 and all(m==1 for _,m in roots0)
        I=roots0[1][0];assert F(I[0])<=x<=F(I[1])
    # Turn each stationary switch into a genuine marked run by a private guard.
    e=F(1,16)
    while True:
        if any(E[k][0]+4*e>=E[k+1][0] for k in range(len(E)-1)):e/=2;continue
        ok=True
        for x,u,v in E:
            for j in range(n):
                if j==v:continue
                b=bern(sub(P[j],P[v]),x,x+2*e)
                if not(b[0]>=0 and b[1]>0 and b[2]>0 and b[3]>0):
                    ok=False;break
            if not ok:break
        if ok:break
        e/=2
    N=n+len(E);r=list(P);C=list(rates);marks=[]
    for j,(x,u,v) in enumerate(E):
        a=x+e; b=x+2*e
        r.append(add(r[v],poly(a*b,-a-b,1)));C.append(C[v]+e)
        marks.append((v,x,a,u,n+j))
    g=[add(der(p),poly(c)) for p,c in zip(r,C)]
    h0=e/4;ctrl=[]
    for i,a,b,j,k in marks:
        for x,u,v in [(a,j,i),(b,i,k)]:
            assert val(r[u],x)==val(r[v],x) and val(g[u],x)==val(g[v],x)
            assert val(der(sub(r[u],r[v])),x)>0
            assert all(val(r[z],x)>val(r[u],x) for z in range(N) if z not in (u,v))
        for z in range(N):
            if z==i:continue
            q=sub(r[z],r[i]);w=sub(g[z],g[i])
            for l,u,v in subs(q,a,b):
                for x,y in zip(v,bern(w,l,u)):
                    if x==0:assert y==0
                    elif y:h0=min(h0,x/abs(y))
                ctrl.append((i,z,l,u))
    h_power=1
    while F(1,2**h_power)>=h0:h_power+=1
    h=F(1,2**h_power);p=[sub(q,scl(w,h/2)) for q,w in zip(r,g)]
    delta=[h*c+h**3*q[3]/2 for q,c in zip(r,C)]
    new=[add(q,poly(d)) for q,d in zip(p,delta)]
    assert [translate(q,h) for q in new]==[add(q,scl(w,h/2)) for q,w in zip(r,g)]
    bc=ep=0
    for i,z,a,b in ctrl:
        for bank,l,u in ((p,a,b),(new,a+h,b+h)):
            v=bern(sub(bank[z],bank[i]),l,u)
            assert v[0]>=0 and v[1]>0 and v[2]>0 and v[3]>=0
            bc+=4
    for i,a,b,j,k in marks:
        for bank,l,u in ((p,a,b),(new,a+h,b+h)):
            for s,v,x in [(j,i,l),(i,k,u)]:
                assert val(bank[s],x)==val(bank[v],x) and val(der(sub(bank[s],bank[v])),x)>0
                assert all(val(bank[w],x)>val(bank[s],x) for w in range(N) if w not in (s,v))
                ep+=N
    for q,(i,a,b,j,k) in enumerate(marks):
        assert a<a+h<b<b+h and b-a==(b+h)-(a+h)
        if q+1<len(marks):assert b+h<marks[q+1][1]
    return dict(base_labels=n,N=N,marked=len(marks),comparisons=len(E),central_pair_roots=len(leading),
        graph_branch_sizes=list(map(len,groups)),global_earlier_later=len(actual),
        global_witness_edges=actual,root_intervals=len(roots),root_boxes=len(boxes),
        min_stationary_derivative=str(min(drops)),min_stationary_outsider=str(min(outs)),
        guard_width=str(e),shift_power=h_power,bernstein_subcells=len(ctrl),bernstein_values=bc,
        endpoint_controls=ep)

if __name__=='__main__':
    D=json.loads(sys.argv[1]) if len(sys.argv)>1 else json.loads(Path(__file__).with_name('data.json').read_text())
    for k in ['ordinaryK33','centralMinor']:print(json.dumps(check(D[k],k=='centralMinor'),sort_keys=True))
