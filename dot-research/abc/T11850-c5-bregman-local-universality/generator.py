
# Standalone independent verifier for canonical raw JSON banks (one stock per list).
# python audit.py raw.json ; input "-" reads JSON stdin.
from fractions import Fraction as F
from itertools import product
from math import factorial,lcm
import sys,json,hashlib,copy
sys.set_int_max_str_digits(0)
def dotx(x,y):return sum(a*b for a,b in zip(x,y))
def n2(x):return dotx(x,x)
def falling(k,j):
    if j>k:return 0
    return factorial(k)//factorial(k-j)
def mono_der(k,j,t):return falling(k,j)*t**(k-j) if j<=k else F(0)
def curve(a,t,j=0):return [v*mono_der(k,j,t) for k,v in enumerate(a,1)]
def hder(a,t,j=0):return sum(v*v*mono_der(2*k,j,t) for k,v in enumerate(a,1))
def polyder(p,t,j=0):return sum(v*mono_der(k,j,t) for k,v in enumerate(p))
def Pwr(b,x):return n2(x)-dotx(b[:-1],x)-b[-1]
def rc(x):return (x&~(x<<1)).bit_count()
def fr(x):return list(map(F,x))
def matrix(x):return [fr(y) for y in x]

def inv(M):
    n=len(M);T=[list(row)+[F(i==j) for j in range(n)] for i,row in enumerate(M)]
    for k in range(n):
        i=next(i for i in range(k,n) if T[i][k])
        T[k],T[i]=T[i],T[k];p=T[k][k];T[k]=[v/p for v in T[k]]
        for i in range(n):
            if i==k:continue
            p=T[i][k]
            if p:T[i]=[v-p*w for v,w in zip(T[i],T[k])]
    R=[v[n:] for v in T]
    assert all(dotx(row,col)==int(i==j) for i,row in enumerate(M) for j,col in enumerate(zip(*R)))
    return R

def H4(x):return sum(v**4 for v in x)
def psi(x,u):return n2(x)+u*H4(x)
def grad(x,u):return [2*v+4*u*v**3 for v in x]
def hd4(a,t,j,u):
    return sum(v*v*mono_der(2*k,j,t)+u*v**4*mono_der(4*k,j,t) for k,v in enumerate(a,1))
def solve_case(z):
    d,q,m=z['d'],z['q'],z['m'];a=fr(z['a']);ts=fr(z['ts']);eta=F(z['eta']);N=z['node_count_per_cluster']
    P=matrix(z['nodes']);A0=matrix(z['unperturbed_anchors']);tau=fr(z['anchor_target_parameters']);xi=F(1,z['xi_den'])
    A=[[x+xi*(y-x) for x,y in zip(v,curve(a,t))] for v,t in zip(A0,tau)]
    assert all(abs(x-y)<=eta for v,w in zip(A0,A) for x,y in zip(v,w))
    X=max(1,max(abs(x) for p in P+A for x in p));lim=F(1)
    for o in z['controls']:
        b=fr(o['sphere']);c=[v/2 for v in b[:-1]];w=o['mask'];R=F(o['radius2'])
        old=[Pwr(b,x) for x in P+A]
        assert all((v<0 if w[j//N]>>(j%N)&1 else v>0) for j,v in enumerate(old[:len(P)])) and all(v>0 for v in old[len(P):])
        margin=min(map(abs,old));B=d*X**4+4*X*sum(abs(v)**3 for v in c)
        lim=min(lim,margin/(2*B))
    delta=F(1,10)
    while delta*delta>=lim:delta/=10
    tmax=max(ts)+1
    for attempt in range(30):
        u=delta*delta;cert=[];ok=True
        for o in z['blockers']:
            J=[tuple(v) for v in o['contacts']];alpha=fr(o['alpha']);st=o['start'];k=o['count'];pts=A0[st:st+k];hh=o['h']
            h=[hd4(a,ts[j],r,u) for j,r in J]
            Kmean=sum(psi(x,u) for x in pts)/len(pts)-dotx(alpha,h)
            if Kmean>=0:ok=False;break
            M=[hd4(a,tmax,r+1,u)+sum(curve(a,tmax,r+1)) for j,r in J]
            Q=sum(abs(c)*v for c,v in zip(alpha,M))
            Cshift=max(2*sum(map(abs,x))+2*d+4*u*sum((abs(v)+1)**3 for v in x) for x in pts)
            U0=(Q+Cshift)/(-Kmean);P0=len(pts)*(Q+Cshift)
            rows=[[F(r==0)]+curve(a,ts[j],r) for j,r in J]+[[F(1)]+x for x in pts[:hh]]
            R=inv(rows)
            rhs=[U0*abs(v)+w for v,w in zip(h,M)]+[U0*psi(x,u)+P0 for x in pts[:hh]]
            Y0=max(sum(abs(c)*v for c,v in zip(row,rhs)) for row in R)
            if eta*U0>=1 or eta*Y0>=1:ok=False;break
            cert.append(dict(s=o['s'],Kmean=str(Kmean),rho_upper=str(eta*U0),affine_upper=str(eta*Y0)))
        if ok:break
        delta/=10
    else:assert False
    u=delta*delta;witness=[]
    for o in z['controls']:
        b=fr(o['sphere']);c=[v/2 for v in b[:-1]];w=o['mask'];g=grad(c,u)
        radius=b[-1]-psi(c,u)+dotx(g,c)
        assert radius==F(o['radius2'])+3*u*H4(c)>0
        actual=[psi(x,u)-psi(c,u)-dotx(g,[xx-yy for xx,yy in zip(x,c)])-radius for x in P+A]
        assert all((v<0 if w[j//N]>>(j%N)&1 else v>0) for j,v in enumerate(actual[:len(P)])) and all(v>0 for v in actual[len(P):])
        # Actual physical y=delta*x, center=delta*c, threshold=delta^2*radius:
        # φ(y)=||y||²+sum y_i^4, ∇φ(δc)=δ*g; direct rational physical recompute.
        oc=[delta*v for v in c];gg=[2*v+4*v**3 for v in oc];rr=u*radius
        assert gg==[delta*v for v in g]
        for x,v in zip(P+A,actual):
            y=[delta*t for t in x]
            assert n2(y)+H4(y)-n2(oc)-H4(oc)-dotx(gg,[t-s for t,s in zip(y,oc)])-rr==u*v
        witness.append(dict(r=o['r'],kind=o['kind'],normalized_radius=str(radius),normalized_min_margin=str(min(map(abs,actual)))))
    return dict(id=z['id'],d=d,q=q,delta=str(delta),physical_phi="sum x_i^2+x_i^4",negative_certs=cert,witnesses=witness,summary=dict(d=d,q=q,anchors=len(A),nodes=len(P),true_Bregman_balls=len(witness),physical_power_checks=len(witness)*(len(P)+len(A)),negative_certs=len(cert),delta_power=-(len(str(delta.denominator))-1)))
import gzip,base64
n=int(sys.stdin.readline());raw=gzip.decompress(base64.b64decode(sys.stdin.read(n)));z=json.loads(raw)[0]
out=solve_case(z);out['source_raw_sha256']=hashlib.sha256(raw).hexdigest()
x=(json.dumps(out,sort_keys=True,separators=(',',':'))+'\n').encode()
print(json.dumps(dict(sha=hashlib.sha256(x).hexdigest(),raw_bytes=len(x),summary=out['summary'],b64=base64.b64encode(gzip.compress(x,mtime=0)).decode()),sort_keys=True,separators=(',',':')))
