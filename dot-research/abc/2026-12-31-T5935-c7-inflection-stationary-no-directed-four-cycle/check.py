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

from pathlib import Path
D=json.loads(sys.argv[1]) if len(sys.argv)>1 else json.loads(Path(__file__).with_name('data.json').read_text())
L=D['labels'];n=len(L);P=[tuple(map(F,q[:4])) for q in D['coeff']];C=[F(q[4]) for q in D['coeff']]
E=sorted((F(x),L.index(u),L.index(v)) for x,u,v in D['events'])
assert n==6 and len(E)==6
edges={frozenset((u,v)) for x,u,v in E}
assert all(sum(i in e for e in edges)==2 for i in range(6))
seen={0}
while True:
    S=seen|{j for e in edges if e&seen for j in e}
    if S==seen:break
    seen=S
assert seen==set(range(6))
ratio=[];mins=[]
for t,i,j in E:
    q=sub(P[j],P[i]);rate=C[j]-C[i];k=3*q[3]
    assert k>0 and rate>0 and val(q,t)==0 and val(der(q),t)==-rate and val(der(der(q)),t)==0
    assert q==poly(-k*t**3/3+rate*t,k*t*t-rate,-k*t,k/3)
    assert add(der(q),poly(rate))==poly(k*t*t,-2*k*t,k)
    for v in range(n):
        if v not in (i,j):assert val(P[v],t)>val(P[i],t);mins.append(val(sub(P[v],P[i]),t))
    ratio.append((t,i,j,rate/k))
gc=0
for (t,i,j,s1),(u,b,c,s2) in itertools.combinations(ratio,2):
    assert t<u
    if i==b:
        assert 3*s1<(u-t)**2<3*s2;gc+=1
    if j==c:
        assert 3*s2<(u-t)**2<3*s1;gc+=1
# Guard insertion and exact aligned-bank validation, stationarity for all chosen full intervals.
e=F(1,16)
while True:
    ok=True
    for q,(t,i,j) in enumerate(E):
        if q+1<len(E) and t+4*e>=E[q+1][0]:ok=False;break
        for z in range(n):
            if z==j:continue
            v=bern(sub(P[z],P[j]),t,t+2*e)
            if not(v[0]>=0 and min(v[1:])>0):ok=False;break
        if not ok:break
    if ok:break
    e/=2
r=list(P);rates=list(C);marks=[]
for t,i,j in E:
    a=t+e;b=t+2*e;new=len(r)
    r.append(add(r[j],poly(a*b,-a-b,1)));rates.append(C[j]+e)
    marks.append((j,t,a,i,new))
N=len(r);g=[add(der(p),poly(c)) for p,c in zip(r,rates)]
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
d=[h*c+h**3*q[3]/2 for q,c in zip(r,rates)];new=[add(q,poly(c)) for q,c in zip(p,d)]
assert [translate(q,h) for q in new]==[add(q,scl(w,h/2)) for q,w in zip(r,g)]
bc=ep=0
for i,z,a,b in ctrl:
    for bank,l,u in ((p,a,b),(new,a+h,b+h)):
        v=bern(sub(bank[z],bank[i]),l,u)
        assert v[0]>=0 and min(v[1:3])>0 and v[3]>=0;bc+=4
for i,a,b,j,k in marks:
    for bank,l,u in ((p,a,b),(new,a+h,b+h)):
        for s,v,x in [(j,i,l),(i,k,u)]:
            assert val(bank[s],x)==val(bank[v],x) and val(der(sub(bank[s],bank[v])),x)>0
            assert all(val(bank[w],x)>val(bank[s],x) for w in range(N) if w not in (s,v))
            ep+=N
for k,(i,a,b,j,v) in enumerate(marks):
    assert a<a+h<b<b+h and b-a==(b+h)-(a+h)
    if k+1<len(marks):assert b+h<marks[k+1][1]
print(json.dumps(dict(base_labels=n,base_edges=len(E),N=N,marks=len(marks),guard_width=str(e),shift_power=h_power,
                      outsider_min=str(min(mins)),squared_gap_checks=gc,bernstein_subcells=len(ctrl),bernstein_values=bc,endpoint_controls=ep),sort_keys=True))
