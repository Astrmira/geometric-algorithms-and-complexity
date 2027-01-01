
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

def phi(x):return sum(t*t+t**4 for t in x)
def physgrad(x):return [2*t+4*t**3 for t in x]
def neg_audit(z,rec):
    d,q,m=z['d'],z['q'],z['m'];delta=F(rec['delta']);u=delta*delta;a=fr(z['a']);ts=fr(z['ts']);eta=F(z['eta']);N=z['node_count_per_cluster']
    assert d==rec['d'] and q==rec['q'] and 0<delta<1
    P=matrix(z['nodes']);A0=matrix(z['unperturbed_anchors']);tau=fr(z['anchor_target_parameters']);xi=F(1,z['xi_den'])
    A=[[x+xi*(y-x) for x,y in zip(v,curve(a,t))] for v,t in zip(A0,tau)]
    assert all(abs(x-y)<=eta<=1 for v,w in zip(A0,A) for x,y in zip(v,w))
    # Evaluate normalized height via actual physical φ(δx)/δ², not generator's ψ implementation.
    def hh(x):return phi([delta*t for t in x])/u
    def deriv(t,k):
        return sum(v*v*mono_der(2*i,k,t)+u*v**4*mono_der(4*i,k,t) for i,v in enumerate(a,1))
    tmax=max(ts)+1;ncs={tuple(r['s']):r for r in rec['negative_certs']}
    assert set(ncs)=={tuple(r['s']) for r in z['blockers']}
    for blk in z['blockers']:
        ncr=ncs[tuple(blk['s'])];J=[tuple(v) for v in blk['contacts']];alpha=fr(blk['alpha']);st=blk['start'];k=blk['count'];pts=A0[st:st+k];hfree=blk['h']
        x=fr(blk['anchor'])
        rows=[[F(ell==0)]+curve(a,ts[j],ell) for j,ell in J]
        assert [sum(c*row[i] for c,row in zip(alpha,rows)) for i in range(d+1)]==[F(1)]+x
        assert [sum(p[i] for p in pts)/len(pts) for i in range(d)]==x
        height=[deriv(ts[j],ell) for j,ell in J]
        Kmean=sum(hh(x) for x in pts)/len(pts)-dotx(alpha,height)
        assert Kmean==F(ncr['Kmean'])<0
        M=[deriv(tmax,ell+1)+sum(curve(a,tmax,ell+1)) for j,ell in J]
        Q0=sum(abs(c)*v for c,v in zip(alpha,M))
        C=max(2*sum(map(abs,x))+2*d+4*u*sum((abs(v)+1)**3 for v in x) for x in pts)
        U=(Q0+C)/(-Kmean);V=k*(Q0+C)
        rows += [[F(1)]+x for x in pts[:hfree]]
        R=inv(rows)
        rhs=[U*abs(v)+w for v,w in zip(height,M)]+[U*hh(x)+V for x in pts[:hfree]]
        Y=max(sum(abs(c)*v for c,v in zip(row,rhs)) for row in R)
        assert eta*U==F(ncr['rho_upper'])<1 and eta*Y==F(ncr['affine_upper'])<1
    total=0
    assert len(rec['witnesses'])==len(z['controls'])
    for w0,w1 in zip(z['controls'],rec['witnesses']):
        assert w0['r']==w1['r'] and w0['kind']==w1['kind']
        b=fr(w0['sphere']);oc=[delta*v/2 for v in b[:-1]];g=physgrad(oc)
        rr=u*F(b[-1])-phi(oc)+dotx(g,oc)
        assert rr/u==F(w1['normalized_radius'])>0
        yy=[]
        for x in P+A:
            y=[delta*t for t in x]
            yy.append(phi(y)-phi(oc)-dotx(g,[v-w for v,w in zip(y,oc)])-rr)
        w=w0['mask']
        assert all((v<0 if w[j//N]>>(j%N)&1 else v>0) for j,v in enumerate(yy[:len(P)]))
        assert all(v>0 for v in yy[len(P):])
        assert min(map(abs,yy))/u==F(w1['normalized_min_margin'])
        total+=len(yy)
    return dict(id=z['id'],d=d,true_bregman_balls=len(z['controls']),negative_certs=len(ncs),physical_power_checks=total)
if __name__=='__main__':
    raw=open(sys.argv[1],'rb').read();rec=json.load(open(sys.argv[2]));assert hashlib.sha256(raw).hexdigest()==rec['source_raw_sha256']
    print(json.dumps(neg_audit(json.loads(raw)[0],rec),sort_keys=True,separators=(',',':')))
