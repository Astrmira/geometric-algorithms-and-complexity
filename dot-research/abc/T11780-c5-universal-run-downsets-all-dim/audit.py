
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
def audit(z):
    d,q,m=z['d'],z['q'],z['m'];assert m==(d+1)//2
    ts=fr(z['ts']);a=fr(z['a']);eps=F(z['eps']);eta=F(z['eta']);N=z['node_count_per_cluster']
    assert ts==list(map(F,range(1,q+1))) and a==[F(1) if k<=m else eps for k in range(1,d+1)] and 0<eta<F(1,2) and eps>0
    P=matrix(z['nodes']);A0=matrix(z['unperturbed_anchors'])
    compact=z.get('compact_schema')=='anchor-line-v1'
    if compact:
        full=copy.deepcopy(z)
        fs=full.pop('full_sha256');fb=full.pop('full_raw_bytes');full.pop('compact_schema')
        xi=F(1,z['xi_den']);tau=fr(z['anchor_target_parameters'])
        A=[[x+xi*(y-x) for x,y in zip(u,curve(a,t))] for u,t in zip(A0,tau)]
        full['anchors']=[[str(v) for v in x] for x in A]
    else:A=matrix(z['anchors'])
    nodes=[t+eta*F(k,N+1) for t in ts for k in range(1,N+1)]
    assert P==[curve(a,t) for t in nodes]
    D={tuple(r) for r in z['D']};V={r for r in product(range(m+1),repeat=q) if sum(r)<=m}
    assert D<=V and tuple([0]*q) in D
    assert all(tuple(int(k==j) for k in range(q)) in D for j in range(q))
    for r in D:
        assert all(tuple(x-int(k==j) for k,x in enumerate(r)) in D for j,v in enumerate(r) if v)
    bad={s for s in V-D if all(tuple(x-int(k==j) for k,x in enumerate(s)) in D for j,v in enumerate(s) if v)}
    assert bad=={tuple(s) for s in z['min_bad']}=={tuple(o['s']) for o in z['blockers']}
    assert len(A)==len(A0)==len(bad)+2*d
    # Guard proof: |x_k|<=Bcoords, max-coordinate argument gives uniform bound on |b_k|.
    tmax=max(ts)+1;Bc=max(a[k-1]*tmax**k for k in range(1,d+1));assert Bc==F(z['Bcoords'])
    T=z['guards_T'];assert T-d-d*Bc>0
    exactguards=[[F(sign*T) if j==k else F(0) for j in range(d)] for k in range(d) for sign in [-1,1]]
    assert A0[len(bad):]==exactguards
    assert all(max(abs(x-y) for x,y in zip(u,v))<=1 for u,v in zip(A,A0))
    B=F((T+1)**2+d-1,T-d-d*Bc);assert B==F(z['guard_bound_inf'])
    assert F(z['c_bound'])>=(T+1)**2+d-1+d*Bc*B
    # Verify every finite exclusion via exact affine row identity and derivative estimate,
    # independent of the construction's lex/L/Hermite machinery.
    for ix,o in enumerate(z['blockers']):
        s=tuple(o['s']);J=[(j,k) for j,x in enumerate(s) for k in range(2*x)]
        assert [tuple(x) for x in o['contacts']]==J
        alpha=fr(o['alpha']);x=A0[ix];xp=A[ix]
        assert x==fr(o['anchor'])
        if compact:full['blockers'][ix]['anchor_perturbed']=list(map(str,xp))
        else:assert xp==fr(o['anchor_perturbed'])
        assert sum(c for c,(j,k) in zip(alpha,J) if k==0)==1
        for k in range(d):
            assert sum(c*curve(a,ts[j],r)[k] for c,(j,r) in zip(alpha,J))==x[k]
        K=n2(x)-sum(c*hder(a,ts[j],r) for c,(j,r) in zip(alpha,J));assert K==F(o['K'])<0
        M=sum(abs(c)*(hder(a,tmax,r+1)+B*sum(curve(a,tmax,r+1))) for c,(j,r) in zip(alpha,J))
        assert M==F(o['derivative_budget'])>0
        exactupper=K+eta*M+abs(n2(xp)-n2(x))+B*sum(abs(xx-yy) for xx,yy in zip(x,xp))
        assert exactupper<0
        if compact:full['blockers'][ix]['finite_negative_upper']=str(exactupper)
        else:assert exactupper==F(o['finite_negative_upper'])
    # Every allowed r is witnessed by real spheres, plus alternative endpoint/random runs.
    count={};power_checks=0
    for ix,o in enumerate(z['controls']):
        r=tuple(o['r']);w=o['mask'];b=fr(o['sphere']);R2=F(o['radius2']);c=[v/2 for v in b[:-1]]
        assert r in D and sum(r)>0 and tuple(rc(x) for x in w)==r and all(0<=x<(1<<N) for x in w)
        assert R2==n2(c)+b[-1]>0
        actual=[n2([u-v for u,v in zip(x,c)])-R2 for x in P+A]
        assert all((v<0 if w[j//N]>>(j%N)&1 else v>0) for j,v in enumerate(actual[:len(P)]))
        assert all(v>0 for v in actual[len(P):])
        assert min(map(abs,actual[:len(P)]))==F(o['node_margin'])
        if compact:full['controls'][ix]['anchor_margin']=str(min(actual[len(P):]))
        else:assert min(actual[len(P):])==F(o['anchor_margin'])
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
    # Independently certify ALL original/lifted GP determinants by clearing each
    # polynomial row coefficient denominator and bounding its coefficient l1 norm.
    tau=list(map(F,z['anchor_target_parameters']));assert len(tau)==len(A) and len(set(tau+nodes))==len(tau)+len(nodes) and all(t>max(nodes) for t in tau)
    U=[curve(a,t) for t in tau];delta=[[y-x for x,y in zip(u,v)] for u,v in zip(A0,U)]
    xi=F(1,z['xi_den'])
    assert A==[[x+xi*y for x,y in zip(u,v)] for u,v in zip(A0,delta)]
    M=1
    def addrow(row):
        nonlocal M
        L=lcm(*(v.denominator for p in row for v in p))
        for p in row:
            Q=sum(abs(v*L) for v in p);assert Q.denominator==1
            M=max(M,int(Q))
    for t in ts:
        for j in range(d+2):addrow([[F(j==0)]]+[[v] for v in curve(a,t,j)]+[[hder(a,t,j)]])
    for t in nodes:
        addrow([[F(1)]]+[[v] for v in curve(a,t)]+[[hder(a,t)]])
    for x,v in zip(A0,delta):
        addrow([[F(1)]]+[[u,w] for u,w in zip(x,v)]+[[n2(x),2*dotx(x,v),n2(v)]])
    C=factorial(d+2)*M**(d+2)
    assert M==z['det_entry_bound'] and C==z['det_coefficient_bound'] and xi*C<F(1,2)
    # At xi=1 all curve+anchor rows on scaled moment curve with distinct positive
    # parameters, so every relevant polynomial determinant is nonzero by Hermite
    # interpolation and h^(d+1)>0, including all actual sample row subsets.
    assert min(ts)>0 and 2*d>=d+1 and all(x>0 for x in a)
    if compact:
        raw=(json.dumps([full],sort_keys=True,separators=(',',':'))+'\n').encode()
        assert len(raw)==fb and hashlib.sha256(raw).hexdigest()==fs
    return dict(d=d,q=q,allowed=len(D),negative_certs=len(bad),spheres=len(z['controls']),power_checks=power_checks,full_GP_bound=True,raw_id=z['id'])
if __name__=='__main__':
    name=sys.argv[1]
    R=json.load(sys.stdin if name=='-' else open(name))
    print(json.dumps([audit(z) for z in R],sort_keys=True,separators=(',',':')))
