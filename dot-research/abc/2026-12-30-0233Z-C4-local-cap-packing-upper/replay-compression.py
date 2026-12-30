
from fractions import Fraction as F
from functools import cmp_to_key
from itertools import combinations
import math
a,b=F(1),F(2);Delta=b-a;eps=F(1,10000);rho=F(1,400);eta=F(1,40000);T=1+eta;Tp=T+eps/4;R=2*rho;L0=F(4)
h2=R*eps/L0
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(a,s):return tuple(x*s for x in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def norm2(a):return dot(a,a)
def cmp(a,b):
 def half(v):return int(v[1]<0 or v[1]==0 and v[0]<0)
 if half(a)!=half(b):return -1 if half(a)<half(b) else 1
 z=det(a,b);return -1 if z>0 else 1 if z<0 else 0
def circle(N):
 Q=set()
 for j in range(-N,N+1):
    t=F(j,N);u=((1-t*t)/(1+t*t),2*t/(1+t*t))
    Q.add(u);Q.add(mul(u,-1))
 out=sorted(Q,key=cmp_to_key(cmp));assert all(norm2(v)==1 for v in out)
 assert all(det(a,b)>0 for a,b in zip(out,out[1:]+out[:1]))
 return out
# Actual symmetric 3D stock: +/- (x, y*w_i), w_i rational unit circle.
W=circle(96);m=len(W);x=F(1,2);y=F(883,1250) # .7064
base=2*x*x+y*y;g=2*x*y;B=(Tp-base)/g;assert B>0
P=[(sg*x,sg*y*w[0],sg*y*w[1]) for w in W for sg in (-1,1)]
assert len(set(P))==2*m
assert all(norm2(p)<=1 for p in P) # triangle inequality gives diameter<=2
# Exact polygon: adjacent tangent normals intersect at known rational vertex.
V=[]
for u,v in zip(W,W[1:]+W[:1]):
 p=mul(add(u,v),B/(1+dot(u,v)))
 assert all(dot(w,p)<=B for w in W) and dot(u,p)==dot(v,p)==B
 assert norm2(p)<R*R
 V.append(p)
# Edges (V[i-1],V[i]) have active W[i].
def project(z):
 if all(dot(w,z)<=B for w in W):return z
 best=None
 for i in range(m):
    a,b=V[i-1],V[i];d=sub(b,a);t=dot(sub(z,a),d)/norm2(d);t=max(F(0),min(F(1),t));p=add(a,mul(d,t));D=norm2(sub(z,p))
    if best is None or D<best[0]:best=(D,p)
 p=best[1];n=sub(z,p)
 assert all(dot(n,sub(v,p))<=0 for v in V)
 return p
nw=circle(32);net=[mul(w,2*R) for w in nw]
# Exact squared chord distance from each minor-arc midpoint to its endpoint.
vr=1-h2/(2*(2*R)**2);assert vr>0
assert all((1+dot(p,q))/2>=vr*vr for p,q in zip(nw,nw[1:]+nw[:1]))
# Every point in the minor arc is closer to one endpoint than its midpoint.
selected=set();halfspaces=[];one=two=0
for z in net:
 p=project(z);n=sub(z,p);act=[i for i,w in enumerate(W) if dot(w,p)==B]
 assert norm2(n)>0 and len(act) in (1,2)
 if len(act)==1:
    w=W[act[0]];lam=dot(n,w);assert lam>0 and mul(w,lam)==n;one+=1
 else:
    i,j=act;u,v=W[i],W[j];den=det(u,v);assert den
    lam=det(n,v)/den;mu=det(u,n)/den
    assert lam>=0 and mu>=0 and add(mul(u,lam),mul(v,mu))==n;two+=1
 selected.update(act);halfspaces.append((p,n))
assert len(selected)<m
print("actual rational 3D stock",2*m,"polygon vertices",len(V),"outer-circle net",len(net),"exact active normal cone one/two",one,two,"selected sites",2*len(selected))
# Actual ellipsoid centered radius for symmetric P equals largest Q norm.
def actual(s,ids):
 wmax=max(dot(W[i],s) for i in ids)
 assert x+y*wmax>0 and x-y*max(abs(s[0]),abs(s[1]))*2>0
 return x*x+y*y+(x+y*wmax)**2/(1+norm2(s))
def affine(s,ids):return base+g*max(dot(W[i],s) for i in ids)
bad=0;checks=0;proj=0
for i in range(-20,21):
 for j in range(-20,21):
    s=(F(i,8000),F(j,8000))
    if norm2(s)>rho*rho:continue
    checks+=1
    q=actual(s,range(m));f=affine(s,range(m));assert abs(q-f)<=eta
    if q<=(1+eps)**2:continue
    bad+=1;assert f-Tp>eps
    p=project(s);assert norm2(sub(s,p))>(eps/L0)**2
    assert any(dot(n,sub(s,p0))>0 for p0,n in halfspaces);proj+=1
    assert affine(s,selected)>Tp
    assert actual(s,selected)>1
print("actual rational palette grid",checks,"strict bad axes",bad,"exact projection and selected-site obstructions",proj)

