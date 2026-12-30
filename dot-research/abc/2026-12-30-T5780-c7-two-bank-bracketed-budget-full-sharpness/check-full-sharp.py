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

def run(profile,pattern):
    t=len(profile); M=sum(profile)
    assert all(m>=1 for m in profile) and len(pattern)==t-1 and set(pattern)<={'+','-','='}
    cs=[-F(1,2)+F(j,t) for j in range(1,t)]
    eps=F(1,10*t)
    thresholds=[F(2)]+[f(c) for c in cs]+[-F(2)]
    beta=F(0); r=[]
    for j in range(t):
        if j: beta-=f(cs[j-1])
        r.append(poly(beta,-3*j,0,j))
    windows=[]; shared={}
    def addwell(owner,a,b):
        k=len(r); r.append(add(r[owner],poly(a*b,-a-b,1)))
        windows.append((a,b,k)); return k
    def addswitch(j,c,a,b):
        P=r[j-1]; Q=r[j]; q=sub(Q,P)
        L=val(q,b)/(b-a); assert L<0
        S=div_linear(sub(poly(-L*a,L),q),b)
        Sbound=sum(abs(v)*2**k for k,v in enumerate(S))
        K=F(math.floor(max(-L,(Sbound+1)/(c-a),F(1)))+1)
        assert K>-L and K*(c-a)>Sbound
        k=len(r)
        r.append(add(P,poly(K*a*b-L*a,K*(-a-b)+L,K)))
        windows.append((a,b,k)); return k
    left=[None]*t; right=[None]*t
    a,b=-F(3,4),-F(2,3); left[0]=(b,addwell(0,a,b))
    for j,c in enumerate(cs,1):
        if pattern[j-1]=='+':
            a,b=c-eps,c+eps; k=addswitch(j,c,a,b)
            right[j-1]=(a,k); left[j]=(b,k); shared[j]=(k,a,b)
        else:
            a,b=c-3*eps,c-2*eps; k=addwell(j-1,a,b)
            right[j-1]=(a,k)
            a,b=c+2*eps,c+3*eps; k=addwell(j,a,b)
            left[j]=(b,k)
    a,b=F(2,3),F(3,4); right[-1]=(a,addwell(t-1,a,b))
    marks=[]
    for i,m in enumerate(profile):
        a,ld=left[i]; b,rd=right[i]
        assert a<b
        pa=a; pd=ld; step=(b-a)/(4*(m-1)+1)
        for j in range(m-1):
            u=a+(4*j+1)*step; v=u+step; e=addwell(i,u,v)
            marks.append((i,pa,u,pd,e))
            u=a+(4*j+3)*step; v=u+step; e=addwell(i,u,v)
            pa=v; pd=e
        marks.append((i,pa,b,pd,rd))
    N=len(r); Dtarget=M-t+sum(q!='+' for q in pattern)
    assert N==M+t+1+Dtarget and len(set(r))==N
    windows.sort()
    assert all(windows[z][1]<windows[z+1][0] for z in range(len(windows)-1))
    C=[None]*N; E=[None]*N
    C[0]=E[0]=F(0)
    def drop(u,v,x):
        assert val(r[u],x)==val(r[v],x)
        D=val(der(sub(r[u],r[v])),x); assert D>0
        assert all(val(r[z],x)>val(r[u],x) for z in range(N) if z not in (u,v))
        return D
    for j in range(1,t):
        if pattern[j-1]=='+':
            k,a,b=shared[j]
            C[k]=C[j-1]+drop(j-1,k,a); E[k]=E[j-1]
            C[j]=C[k]+drop(k,j,b); E[j]=E[k]
        elif pattern[j-1]=='-':
            C[j]=C[j-1]-1; E[j]=E[j-1]
        else:
            C[j]=C[j-1]; E[j]=E[j-1]-F(1,2)
    for i,a,b,j,k in marks:
        d=drop(j,i,a); q=drop(i,k,b)
        if C[j] is None: C[j]=C[i]-d; E[j]=E[i]
        assert C[j]+d==C[i] and E[j]==E[i]
        if C[k] is None: C[k]=C[i]+q; E[k]=E[i]
        assert C[k]==C[i]+q and E[k]==E[i]
    assert all(x is not None for x in C+E)
    g=[add(der(p),poly(c)) for p,c in zip(r,C)]
    outer=[]
    for i in range(t):
        lo,hi=thresholds[i+1],thresholds[i]; target=(lo+hi)/2
        for a,b in [(-F(2),-F(1)),(F(1),F(2))]:
            for k in range(200):
                z=(a+b)/2; w=f(z)
                if lo<w<hi: break
                if w<target: a=z
                else: b=z
            else: raise AssertionError
            assert abs(z)>1 and all(val(r[j],z)>val(r[i],z) for j in range(N) if j!=i)
            outer.append((i,z))
    h0=F(1,100); controls=[]
    def restrict(v,w,e):
        nonlocal h0
        assert v>=0
        if v==0: assert w==e==0
        elif w or e: h0=min(h0,v/(abs(w)+abs(e)))
    for i,a,b,j,k in marks:
        h0=min(h0,(b-a)/4)
        for z in range(N):
            if z==i: continue
            q=sub(r[z],r[i]); w=sub(g[z],g[i]); e=E[z]-E[i]
            for l,u,bq in subs(q,a,b):
                for x,y in zip(bq,bern(w,l,u)): restrict(x,y,e)
                controls.append((i,z,l,u))
    for a,b,k in windows: h0=min(h0,(b-a)/4)
    for i,x in outer:
        for z in range(N):
            if z!=i: restrict(val(sub(r[z],r[i]),x),val(sub(g[z],g[i]),x),E[z]-E[i])
    h_power=1
    while F(1,2**h_power)>=h0: h_power+=1
    h=F(1,2**h_power); Ch=[c+h*h*e for c,e in zip(C,E)]
    gh=[add(der(p),poly(c)) for p,c in zip(r,Ch)]
    p=[sub(q,scl(w,h/2)) for q,w in zip(r,gh)]
    delta=[h*c+h**3*q[3]/2 for q,c in zip(r,Ch)]
    new=[add(q,poly(d)) for q,d in zip(p,delta)]
    assert [translate(q,h) for q in new]==[add(q,scl(w,h/2)) for q,w in zip(r,gh)]
    for j,v in enumerate(pattern,1):
        dd=delta[j]-delta[j-1]
        assert (dd>0 if v=='+' else dd<0 if v=='-' else dd==0)
    bc=ep=oc=0
    for i,z,a,b in controls:
        for bank,l,u in ((p,a,b),(new,a+h,b+h)):
            vals=bern(sub(bank[z],bank[i]),l,u)
            assert vals[0]>=0 and vals[3]>=0 and vals[1]>0 and vals[2]>0
            bc+=4
    for i,a,b,j,k in marks:
        for bank,l,u in ((p,a,b),(new,a+h,b+h)):
            for s,v,x in [(j,i,l),(i,k,u)]:
                assert val(bank[s],x)==val(bank[v],x) and val(der(sub(bank[s],bank[v])),x)>0
                assert all(val(bank[w],x)>val(bank[s],x) for w in range(N) if w not in (s,v))
                ep+=N
    for i,x in outer:
        for bank,y in ((p,x),(new,x+h)):
            assert y<marks[0][1] or y>marks[-1][2]+h
            assert all(val(bank[z],y)>val(bank[i],y) for z in range(N) if z!=i)
            oc+=N-1
    for q in range(M):
        _,a,b,_,_=marks[q]; c=a+h; d=b+h
        assert a<c<b<d and b-a==d-c
        if q+1<M: assert d<marks[q+1][1]
    D=sum(delta[marks[q][0]]>=delta[marks[q+1][0]] for q in range(M-1))
    assert D==Dtarget and M+t+1+D==N
    return dict(profile=profile,pattern=pattern,M=M,t=t,N=N,D=D,h_power=h_power,
                bernstein_subcells=len(controls),bernstein_values=bc,
                endpoint_controls=ep,outside_comparisons=oc)

if __name__=='__main__':
    cases=[([1],''),([2],''),([8],''),([1,1],'+'),([1,1],'-'),([1,1],'=')]
    cases.extend((list(p),''.join(q)) for p in itertools.product([1,2],repeat=3)
                 for q in itertools.product('+-=',repeat=2))
    cases.extend([([4,2,1,3,5],'+-=+'),([1,4,2,2,1],'-==+'),
                  ([3]*8,'+=--=++'),([1]*16,'+-='*5),([2]*12,'=+-+=-+=+-=')])
    for p,q in cases: print(json.dumps(run(p,q),sort_keys=True),flush=True)
