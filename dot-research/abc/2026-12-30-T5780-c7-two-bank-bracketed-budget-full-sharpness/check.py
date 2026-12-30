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
def build(n):
    cs=[-F(1,2)+F(j,n) for j in range(1,n)]
    thresholds=[F(2)]+[f(c) for c in cs]+[-F(2)]
    beta=F(0); r=[]
    for j in range(n):
        if j: beta-=f(cs[j-1])
        r.append(poly(beta,-3*j,0,j))
    windows=[(-F(3,4),-F(2,3))]
    for c in cs: windows.append((c-F(1,10*n),c+F(1,10*n)))
    windows.append((F(2,3),F(3,4)))
    # D_j label n+j.
    for j,(a,b) in enumerate(windows):
        if j in (0,n):
            i=0 if j==0 else n-1
            r.append(add(r[i],poly(a*b,-a-b,1)))
            continue
        c=cs[j-1]; P=r[j-1]; Q=r[j]; q=sub(Q,P)
        L=val(q,b)/(b-a)
        assert L<0
        S=div_linear(sub(poly(-L*a,L),q),b)
        Sbound=sum(abs(v)*2**k for k,v in enumerate(S))
        assert -2<=c<=b+1<=2
        K=F(math.floor(max(-L,(Sbound+1)/(c-a),F(1)))+1)
        assert K>-L and K*(c-a)>Sbound
        d=add(P,poly(K*a*b-L*a,K*(-a-b)+L,K))
        assert val(d,a)==val(P,a) and val(d,b)==val(Q,b)
        r.append(d)
    assert len(set(r))==2*n+1
    marks=[(i,windows[i][1],windows[i+1][0],n+i,n+i+1) for i in range(n)]
    for i,a,b,j,k in marks: assert a<b
    rates=[None]*len(r); rates[n]=F(0)
    switches=[]
    for i,a,b,j,k in marks:
        switches.extend([(j,i,a),(i,k,b)])
    for u,v,x in switches:
        assert rates[u] is not None and rates[v] is None
        assert val(r[u],x)==val(r[v],x)
        dr=val(der(sub(r[u],r[v])),x)
        assert dr>0
        for z in range(len(r)):
            if z not in (u,v): assert val(r[z],x)>val(r[u],x)
        rates[v]=rates[u]+dr
    assert all(c is not None for c in rates)
    g=[add(der(p),poly(c)) for p,c in zip(r,rates)]
    for u,v,x in switches: assert val(g[u],x)==val(g[v],x)
    outer=[]
    for i in range(n):
        lo,hi=thresholds[i+1],thresholds[i]
        target=(lo+hi)/2
        assert lo<target<hi
        for a,b in [(-F(2),-F(1)),(F(1),F(2))]:
            for k in range(200):
                z=(a+b)/2
                w=f(z)
                if lo<w<hi: break
                if w<target: a=z
                else: b=z
            else: raise AssertionError('no outer sample')
            assert abs(z)>1
            assert all(val(r[j],z)>val(r[i],z) for j in range(len(r)) if j!=i)
            outer.append((i,z))
    return r,g,rates,marks,outer,windows

def run(n):
    r,g,C,marks,outer,windows=build(n); N=len(r)
    h0=F(1,100); controls=[]
    def restrict(v,w):
        nonlocal h0
        assert v>=0
        if v==0: assert w==0
        elif w: h0=min(h0,v/abs(w))
    for i,a,b,j,k in marks:
        h0=min(h0,(b-a)/4)
        for z in range(N):
            if z==i: continue
            q=sub(r[z],r[i]); w=sub(g[z],g[i])
            for l,u,bq in subs(q,a,b):
                bw=bern(w,l,u)
                for x,y in zip(bq,bw): restrict(x,y)
                controls.append((i,z,l,u))
    for a,b in windows: h0=min(h0,(b-a)/4)
    for i,x in outer:
        for z in range(N):
            if z==i: continue
            restrict(val(sub(r[z],r[i]),x),val(sub(g[z],g[i]),x))
    # A smaller dyadic h ensures actual rational output and strict cushions.
    h_power=1
    while F(1,2**h_power)>=h0: h_power+=1
    h=F(1,2**h_power)
    p=[sub(q,scl(w,h/2)) for q,w in zip(r,g)]
    delta=[h*c+h**3*q[3]/2 for q,c in zip(r,C)]
    new=[add(q,poly(d)) for q,d in zip(p,delta)]
    aligned=[translate(q,h) for q in new]
    assert aligned==[add(q,scl(w,h/2)) for q,w in zip(r,g)]
    assert all(delta[i]<delta[i+1] for i in range(n-1))
    # Direct actual polynomial basis checks (including true shifted coordinates).
    bchecks=0
    for i,z,a,b in controls:
        for bank,l,u in ((p,a,b),(new,a+h,b+h)):
            bq=bern(sub(bank[z],bank[i]),l,u)
            assert bq[0]>=0 and bq[3]>=0 and bq[1]>0 and bq[2]>0
            bchecks+=4
    endpoint_checks=0
    for i,a,b,j,k in marks:
        for bank,l,u in ((p,a,b),(new,a+h,b+h)):
            for s,v,t in [(j,i,l),(i,k,u)]:
                assert val(bank[s],t)==val(bank[v],t)
                assert val(der(sub(bank[s],bank[v])),t)>0
                assert all(val(bank[w],t)>val(bank[s],t) for w in range(N) if w not in (s,v))
                endpoint_checks+=N
    outside_checks=0
    for i,x in outer:
        for bank,t in ((p,x),(new,x+h)):
            assert t<marks[0][1] or t>marks[-1][2]+h
            assert all(val(bank[z],t)>val(bank[i],t) for z in range(N) if z!=i)
            outside_checks+=N-1
    for q in range(n):
        _,a,b,_,_=marks[q]; c=a+h; d=b+h
        assert a<c<b<d and b-a==d-c
        if q+1<n: assert d<marks[q+1][1]
    # D=0 by strict owner offset ascent.
    D=sum(delta[marks[q][0]]>=delta[marks[q+1][0]] for q in range(n-1))
    assert n+n+1+D==N
    return dict(t=n,N=N,M=n,D=D,h_power=h_power,bernstein_subcells=len(controls),
                bernstein_values=bchecks,endpoint_controls=endpoint_checks,
                outside_comparisons=outside_checks,offset_equality=True)

if __name__=='__main__':
    for n in [1,2,3,4,6,8,12,16,24,32]:
        print(json.dumps(run(n),sort_keys=True),flush=True)
