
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
def audit(z):
    d,q,m=z['d'],z['q'],z['m'];assert m==(d+1)//2
    ts=fr(z['ts']);a=fr(z['a']);eps=F(z['eps']);eta=F(z['eta']);N=z['node_count_per_cluster']
    assert ts==list(map(F,range(1,q+1))) and a==[F(1) if i<=m else eps for i in range(1,d+1)] and 0<eta<F(1,2)
    P=matrix(z['nodes']);A0=matrix(z['unperturbed_anchors'])
    nodes=[t+eta*F(k,N+1) for t in ts for k in range(1,N+1)]
    assert P==[curve(a,t) for t in nodes]
    tau=fr(z['anchor_target_parameters']);xi=F(1,z['xi_den']);U=[curve(a,t) for t in tau]
    assert len(tau)==len(A0) and len(set(tau+nodes))==len(tau)+len(nodes) and all(t>max(nodes) for t in tau)
    delta=[[y-x for x,y in zip(u,v)] for u,v in zip(A0,U)]
    A=[[x+xi*y for x,y in zip(u,v)] for u,v in zip(A0,delta)]
    assert all(abs(x-y)<=eta for u,v in zip(A,A0) for x,y in zip(u,v))
    D={tuple(r) for r in z['D']};V={r for r in product(range(m+1),repeat=q) if sum(r)<=m}
    assert D<=V and tuple([0]*q) in D and all(tuple(int(k==j) for k in range(q)) in D for j in range(q))
    for r in D:assert all(tuple(x-int(k==j) for k,x in enumerate(r)) in D for j,v in enumerate(r) if v)
    bad={s for s in V-D if all(tuple(x-int(k==j) for k,x in enumerate(s)) in D for j,v in enumerate(s) if v)}
    assert bad=={tuple(s) for s in z['min_bad']}=={tuple(o['s']) for o in z['blockers']}
    tmax=max(ts)+1;off=0
    # Independent exact normalized-direction certificate for every forbidden s.
    for o in z['blockers']:
        s=tuple(o['s']);J=[(j,k) for j,x in enumerate(s) for k in range(2*x)]
        assert [tuple(x) for x in o['contacts']]==J
        n=len(J);hh=d+1-n;assert hh==o['h'] and o['count']==hh+1 and o['start']==off
        alpha=fr(o['alpha']);x=fr(o['anchor']);pts=A0[off:off+hh+1];off+=hh+1
        assert pts==matrix(o['unperturbed_simplex'])
        W=[[F(int(k==j-1)) for k in range(d)] for j in range(n,d+1)]
        W.append([-sum(w[k] for w in W) for k in range(d)])
        zz=F(o['zeta']);assert pts==[[u+zz*v for u,v in zip(x,w)] for w in W]
        assert [sum(pt[k] for pt in pts)/len(pts) for k in range(d)]==x
        rows=[[F(k==0)]+curve(a,ts[j],k) for j,k in J]
        assert [sum(c*row[k] for c,row in zip(alpha,rows)) for k in range(d+1)]==[F(1)]+x
        hd=[hder(a,ts[j],k) for j,k in J]
        K=n2(x)-dotx(alpha,hd);assert K==F(o['K'])<0
        Kmean=sum(n2(pt) for pt in pts)/len(pts)-dotx(alpha,hd);assert Kmean==F(o['Kmean'])<0
        Ms=[hder(a,tmax,k+1)+sum(curve(a,tmax,k+1)) for j,k in J];assert Ms==fr(o['derivative_M'])
        Q=sum(abs(c)*M for c,M in zip(alpha,Ms));Cshift=max(2*sum(map(abs,pt))+2*d for pt in pts)
        assert Q==F(o['derivative_Q']) and Cshift==F(o['shift_const'])
        # Normalize any possible forbidden trace power to max(|rho|,|b|,|c|)=1,
        # rho>0. Rolle bounds contact derivative residuals <=eta Ms.
        # Mean evaluation yields rho<=eta U0; sum and positivity at perturbed
        # simplex points imply all unperturbed P(pt) <=eta P0 in absolute value.
        U0=(Q+Cshift)/(-Kmean);P0=len(pts)*(Q+Cshift)
        Arows=rows+[[F(1)]+pt for pt in pts[:hh]]
        R=inv(Arows)
        b0=[U0*abs(v)+M for v,M in zip(hd,Ms)]+[U0*n2(pt)+P0 for pt in pts[:hh]]
        Y0=max(sum(abs(c)*v for c,v in zip(row,b0)) for row in R)
        assert U0==F(o['rho_coeff']) and Y0==F(o['affine_coeff'])
        assert eta*U0==F(o['rho_upper'])<1 and eta*Y0==F(o['affine_upper'])<1
        # Impossible unit normalization: every coordinate bounded strictly less than 1.
    assert off==len(A)==sum(d+2-2*sum(s) for s in bad)
    count={};power_checks=0
    for o in z['controls']:
        r=tuple(o['r']);w=o['mask'];b=fr(o['sphere']);R2=F(o['radius2']);c=[v/2 for v in b[:-1]]
        assert r in D and sum(r)>0 and tuple(rc(x) for x in w)==r and all(0<=x<(1<<N) for x in w)
        assert R2==n2(c)+b[-1]>0
        actual=[n2([u-v for u,v in zip(x,c)])-R2 for x in P+A]
        assert all((v<0 if w[j//N]>>(j%N)&1 else v>0) for j,v in enumerate(actual[:len(P)]))
        assert all(v>0 for v in actual[len(P):])
        assert min(map(abs,actual[:len(P)]))==F(o['node_margin'])
        assert all(v==Pwr(b,x) for v,x in zip(actual,P+A))
        count[r]=count.get(r,0)+1;power_checks+=len(P)+len(A)
    assert set(count)=={r for r in D if sum(r)} and all(c==3 for c in count.values())
    canon={tuple(o['r']):o for o in z['canonical']};assert set(canon)==set(count)
    for r,o in canon.items():
        b=fr(o['sphere']);H=fr(o['H']);assert b==[(H[k] if k<len(H) else 0)/a[k-1] for k in range(1,d+1)]+[H[0]]
        for j,t in enumerate(ts):
            if r[j]:
                assert all(hder(a,t,k)==polyder(H,t,k) for k in range(2*r[j]))
                assert hder(a,t,2*r[j])>polyder(H,t,2*r[j])
            else:assert Pwr(b,curve(a,t))>0
        assert all(Pwr(b,x)>0 for x in A)
    M=1
    def addrow(row):
        nonlocal M
        L=lcm(*(v.denominator for p in row for v in p))
        for p in row:
            Q=sum(abs(v*L) for v in p);assert Q.denominator==1
            M=max(M,int(Q))
    for t in ts:
        for j in range(d+2):addrow([[F(j==0)]]+[[v] for v in curve(a,t,j)]+[[hder(a,t,j)]])
    for t in nodes:addrow([[F(1)]]+[[v] for v in curve(a,t)]+[[hder(a,t)]])
    for x,v in zip(A0,delta):addrow([[F(1)]]+[[u,w] for u,w in zip(x,v)]+[[n2(x),2*dotx(x,v),n2(v)]])
    C=factorial(d+2)*M**(d+2)
    assert M==z['det_entry_bound'] and C==z['det_coefficient_bound'] and xi*C<F(1,2)
    assert min(ts)>0 and 2*d>=d+1 and all(x>0 for x in a)
    return dict(d=d,q=q,allowed=len(D),negative_certs=len(bad),anchors=len(A),spheres=len(z['controls']),power_checks=power_checks,full_GP_bound=True,raw_id=z['id'])
if __name__=='__main__':
    name=sys.argv[1];R=json.load(sys.stdin if name=='-' else open(name))
    print(json.dumps([audit(z) for z in R],sort_keys=True,separators=(',',':')))
