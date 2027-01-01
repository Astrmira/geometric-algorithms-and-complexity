
from fractions import Fraction as F
from itertools import product,combinations
from math import factorial,comb,lcm,ceil
import random,sys,json,gzip,base64,hashlib
sys.set_int_max_str_digits(0)

def trim(p):
    p=list(p)
    while len(p)>1 and p[-1]==0:p.pop()
    return p
def add(a,b):
    p=[F(0)]*max(len(a),len(b))
    for i,x in enumerate(a):p[i]+=x
    for i,x in enumerate(b):p[i]+=x
    return trim(p)
def scl(a,s):return trim([s*x for x in a])
def sub(a,b):return add(a,scl(b,-1))
def mul(a,b):
    p=[F(0)]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):p[i+j]+=x*y
    return trim(p)
def ppow(a,n):
    p=[F(1)]
    for i in range(n):p=mul(p,a)
    return p
def der(a,n=1):
    a=list(a)
    for k in range(n):a=[(i+1)*x for i,x in enumerate(a[1:])] or [F(0)]
    return a
def val(a,t):
    x=F(0)
    for b in a[::-1]:x=x*t+b
    return x
def coef(p,k):return p[k] if k<len(p) else F(0)
def mono(k):return [F(0)]*k+[F(1)]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm(a):return dot(a,a)
def solve(A,b):
    n=len(A);assert n==len(b) and all(len(a)==n for a in A)
    M=[list(row)+[v] for row,v in zip(A,b)]
    for i in range(n):
        j=next(k for k in range(i,n) if M[k][i])
        M[i],M[j]=M[j],M[i];p=M[i][i]
        M[i]=[x/p for x in M[i]]
        for j in range(n):
            if i==j:continue
            c=M[j][i]
            if c:M[j]=[x-c*y for x,y in zip(M[j],M[i])]
    z=[row[-1] for row in M]
    assert all(dot(a,z)==v for a,v in zip(A,b))
    return z
def transpose(A):return [list(x) for x in zip(*A)]
def hermite(y,ts,r):
    rows=[(t,k) for t,s in zip(ts,r) for k in range(2*s)]
    n=len(rows)
    return solve([[val(der(mono(j),k),t) for j in range(n)] for t,k in rows],[val(der(y,k),t) for t,k in rows])
def divfactor(p,t,n=2):
    p=list(p)
    if all(x==0 for x in p):return [F(0)]
    for _ in range(n):
        q=[F(0)]*(len(p)-1)
        for k in range(len(p)-1,0,-1):
            q[k-1]=p[k];p[k-1]+=t*p[k]
        assert p[0]==0
        p=trim(q)
    return p
def sphere(H,a):
    return [coef(H,k)/a[k-1] for k in range(1,len(a)+1)]+[coef(H,0)]
def powx(S,x):return norm(x)-dot(S[:-1],x)-S[-1]
def gam(a,t,k=0):return [v*val(der(mono(i),k),t) for i,v in enumerate(a,1)]
def absbound(p,t):return sum(abs(v)*t**k for k,v in enumerate(p))
def vf(v):return list(map(str,v))
def nested(X):return [vf(x) for x in X]
def basepower(ts,r,m):
    G=[F(1)]
    for t,k in zip(ts,r):G=mul(G,ppow([-t,F(1)],2*k))
    return mul(G,ppow([F(1),F(0),F(1)],m-sum(r)))
def Lspec(ts,ss,i):
    rr=list(ss);rr[i]-=1
    return [[t for t,r in zip(ts,rr) if r>k] for k in range(max(rr))]
def Lval(p,ls,l):
    return sum(l**k*sum(val(der(p,2*k),t) for t in a) for k,a in enumerate(ls))
def phi(k,t):return divfactor(sub(sub(mono(k),[t**k]),scl([-t,F(1)],F(k)*t**(k-1))),t)
def Ri(a,t):
    R=[F(0)]
    for k,v in enumerate(a,1):
        q=divfactor(sub(mono(k),[t**k]),t,1);R=add(R,scl(mul(q,q),v*v))
    return R
def runs(x):return (x&~(x<<1)).bit_count()
def vecs(q,m):return [r for r in product(range(m+1),repeat=q) if sum(r)<=m]
def le(a,b):return all(x<=y for x,y in zip(a,b))
def setup(d,q,maxD):
    m=(d+1)//2;ts=list(map(F,range(1,q+1)));V=vecs(q,m);D=[r for r in V if any(le(r,x) for x in maxD)]
    assert tuple([0]*q) in D and all(tuple(int(i==j) for i in range(q)) in D for j in range(q))
    D1=[r for r in D if sum(r)]
    bad=[s for s in V if s not in D and all(tuple(v-(j==i) for j,v in enumerate(s)) in D for i,x in enumerate(s) if x)]
    G={r:basepower(ts,r,m) for r in D1}
    h0=[F(0)]
    for k in range(1,m+1):h0=add(h0,mono(2*k))
    h1=[F(0)]
    for k in range(m+1,d+1):h1=add(h1,mono(2*k))
    H0={r:sub(h0,G[r]) for r in D1};H1={r:hermite(h1,ts,r) for r in D1}
    a0=[F(1) if k<=m else F(0) for k in range(1,d+1)]
    specs=[]
    for s in bad:
        i=next(j for j,x in enumerate(s) if x)
        ls=Lspec(ts,s,i);R0=Ri(a0,ts[i]);q0=norm(gam(a0,ts[i],1))
        for k in range(1,100):
            lam=F(1,10**k);A=Lval(R0,ls,lam)
            Bs=[Lval(divfactor(G[r],ts[i]),ls,lam) for r in D1 if r[i]]
            if A>0 and min(Bs)>0:break
        else:assert False
        th=(A+max(F(0),A-min(Bs)))/2;mu=q0/th
        assert th<A and th>max(0,A-min(Bs))
        cvec=[mu*Lval(phi(k,ts[i]),ls,lam) for k in range(1,d+1)]
        specs.append(dict(s=s,i=i,ls=ls,lam=lam,A=A,theta=th,mu=mu,cvec=cvec))
    for ex in range(1,20):
        eps=F(1,10**ex);a=[F(1) if k<=m else eps for k in range(1,d+1)]
        h=add(h0,scl(h1,eps*eps));ps=[gam(a,t) for t in ts];ds=[gam(a,t,1) for t in ts]
        H={r:add(H0[r],scl(H1[r],eps*eps)) for r in D1};S={r:sphere(H[r],a) for r in D1};P={r:sub(h,H[r]) for r in D1}
        ok=True
        for r in D1:
            for k,t in enumerate(ts):
                if r[k]:
                    assert all(val(der(P[r],j),t)==0 for j in range(2*r[k]))
                    ok&=(val(der(P[r],2*r[k]),t)>0)
                else:ok&=(powx(S[r],ps[k])>0)
        for z in specs:
            i=z['i'];v=[x*y for x,y in zip(a,z['cvec'])]
            z['v']=v;z['negative2']=norm(ds[i])-z['mu']*Lval(Ri(a,ts[i]),z['ls'],z['lam'])
            ok&=(z['negative2']<0)
            z['positive2']=[]
            for r in D1:
                if r[i]:
                    beta=[x-2*y for x,y in zip(S[r][:-1],ps[i])]
                    c2=norm(ds[i])-dot(beta,v)
                    assert c2==norm(ds[i])-z['mu']*(Lval(Ri(a,ts[i]),z['ls'],z['lam'])-Lval(divfactor(P[r],ts[i]),z['ls'],z['lam']))
                    z['positive2'].append((r,c2));ok&=(c2>0)
        if ok:break
    else:assert False
    A=[];cert=[]
    for z in specs:
        s=z['s'];i=z['i'];v=z['v'];p=ps[i];di=ds[i]
        for de in range(1,50):
            delta=F(1,10**de);x=[u+delta*w+delta*delta*y for u,w,y in zip(p,di,v)]
            K=delta**2*(z['negative2']+2*delta*dot(di,v)+delta**2*norm(v))
            if K<0 and all(powx(S[r],x)>0 for r in D1) and x not in A:break
        else:assert False
        # Completely independent linear certificate that blocker row is in contact row span.
        J=[(j,k) for j,s0 in enumerate(s) for k in range(2*s0)]
        rows=[[F(k==0)]+gam(a,ts[j],k) for j,k in J];rhs=[val(der(h,k),ts[j]) for j,k in J]
        n=len(J);alpha=solve(transpose([row[:n] for row in rows]),[F(1)]+x[:n-1])
        assert [sum(c*row[k] for c,row in zip(alpha,rows)) for k in range(d+1)]==[F(1)]+x
        assert norm(x)-dot(alpha,rhs)==K<0
        A.append(x);cert.append(dict(s=s,i=i,ls=nested(z['ls']),lambda_=str(z['lam']),A=str(z['A']),theta=str(z['theta']),mu=str(z['mu']),v=vf(v),negative2=str(z['negative2']),positive2=[[r,str(x)] for r,x in z['positive2']],delta=str(delta),anchor=vf(x),contacts=J,alpha=vf(alpha),K=str(K)))

    # Replace each point blocker by local affine-nullspace dual simplex.
    AC=[];tmax=max(ts)+1;eta=F(1,10)
    for z,x in zip(cert,A):
        J=[tuple(v) for v in z['contacts']];n=len(J);hh=d+1-n
        W=[[F(int(k==j-1)) for k in range(d)] for j in range(n,d+1)]
        W.append([-sum(w[k] for w in W) for k in range(d)])
        assert len(W)==hh+1 and all(sum(w[k] for w in W)==0 for k in range(d))
        for k in range(1,80):
            zz=F(1,10**k);pts=[[u+zz*v for u,v in zip(x,w)] for w in W]
            Kmean=F(z['K'])+zz*zz*sum(norm(w) for w in W)/len(W)
            if Kmean<0 and all(powx(S[r],pt)>0 for r in D1 for pt in pts) and not set(map(tuple,pts))&set(map(tuple,AC)):break
        else:assert False
        start=len(AC);AC+=pts
        # Independent full square row rank cert: original contact rows plus first h simplex rows.
        Arows=[[F(k==0)]+gam(a,ts[j],k) for j,k in J]
        Arows.extend([F(1)]+pt for pt in pts[:hh])
        Inv=transpose([solve(Arows,[F(int(i==j)) for i in range(d+1)]) for j in range(d+1)])
        assert all(dot(row,col)==int(i==j) for i,row in enumerate(Arows) for j,col in enumerate(transpose(Inv)))
        hd=[val(der(h,k),ts[j]) for j,k in J]
        Ms=[absbound(der(h,k+1),tmax)+sum(a[i-1]*absbound(der(mono(i),k+1),tmax) for i in range(1,d+1)) for j,k in J]
        Q=dot(list(map(abs,map(F,z['alpha']))),Ms)
        Cshift=max(2*sum(map(abs,pt))+2*d for pt in pts)
        assert Q>0
        # If eta<=t and coordinate anchor perturb <=t <=1, then normalized rho and
        # affine entries each <=t times these explicit constants.
        U0=(Q+Cshift)/(-Kmean);P0=len(pts)*(Q+Cshift)
        b0=[U0*abs(v)+M for v,M in zip(hd,Ms)]+[U0*norm(pt)+P0 for pt in pts[:hh]]
        Y0=max(dot(list(map(abs,row)),b0) for row in Inv)
        assert U0>0 and Y0>0
        eta=min(eta,F(1,4)/max(U0,Y0))
        z.update(h=hh,zeta=str(zz),start=start,count=len(pts),Kmean=str(Kmean),unperturbed_simplex=nested(pts),derivative_M=vf(Ms),derivative_Q=str(Q),shift_const=str(Cshift),rho_coeff=str(U0),affine_coeff=str(Y0))
    # Decimal eta strictly below all normalized direction upper bounds.
    eta0=F(1,10)
    while eta0>eta:eta0/=10
    eta=eta0
    rng=random.Random(20270101+d*100+q)
    count=2*m+1
    masks=[[x for x in range(1<<count) if runs(x)==r] for r in range(m+1)]
    cases=[]
    for r in D1:
        for kind in range(3):
            if kind==0:w=[sum(1<<(2*j+1) for j in range(k)) for k in r]
            elif kind==1:w=[sum(1<<(2*j) for j in range(k)) for k in r]
            else:w=[rng.choice(masks[k]) for k in r]
            assert tuple(map(runs,w))==r
            cases.append((r,w,kind))
    for attempt in range(40):
        nodes=[[t+F(k,count+1)*eta for k in range(1,count+1)] for t in ts]
        Pnodes=[gam(a,t) for row in nodes for t in row]
        controls=[];ok=True
        for r,w,kind in cases:
            cuts=[]
            for j,mask in enumerate(w):
                ns=nodes[j]
                if mask&1:cuts.append((ts[j]+ns[0])/2)
                for k in range(count-1):
                    if ((mask>>k)^(mask>>(k+1)))&1:cuts.append((ns[k]+ns[k+1])/2)
                if mask>>(count-1)&1:cuts.append((ns[-1]+ts[j]+2*eta)/2)
            assert len(cuts)==2*sum(r) and len(set(cuts))==len(cuts)
            n=len(cuts);C=solve([[t**k for k in range(n)] for t in cuts],[val(P[r],t) for t in cuts])
            SK=sphere(add(H[r],C),a);R2=norm(SK[:-1])/4+SK[-1]
            if not R2>0:ok=False;break
            y=[powx(SK,p) for p in Pnodes]
            if not all((x<0 if w[j//count]>>(j%count)&1 else x>0) for j,x in enumerate(y)) or not all(powx(SK,p)>0 for p in AC):ok=False;break
            controls.append(dict(r=r,kind=kind,mask=w,cuts=vf(cuts),sphere=vf(SK),radius2=str(R2),node_margin=str(min(map(abs,y)))))
        if ok:break
        eta/=10
    else:assert False
    # Anchor perturbation is <=eta (for finite normalized bound), and small enough
    # to preserve every canonical and finite cut witness's strict positive powers.
    rho=eta
    allS=list(S.values())+[list(map(F,z['sphere'])) for z in controls]
    for x in AC:
        for sk in allS:
            Q=powx(sk,x);assert Q>0
            rho=min(rho,Q/(2*(2*sum(map(abs,x))+d+sum(map(abs,sk[:-1])))))
    targets=[gam(a,F(q+2+j)) for j in range(len(AC))]
    diff=[[y-x for x,y in zip(xrow,yrow)] for xrow,yrow in zip(AC,targets)]
    maxcoeff=1
    def admit(row):
        nonlocal maxcoeff
        den=lcm(*(x.denominator for p in row for x in p))
        maxcoeff=max(maxcoeff,max(sum(abs(int(x*den)) for x in p) for p in row))
    for t in ts:
        for k in range(d+2):admit([[F(k==0)]]+[[v] for v in gam(a,t,k)]+[[val(der(h,k),t)]])
    for p0 in Pnodes:admit([[F(1)]]+[[v] for v in p0]+[[norm(p0)]])
    for x,v in zip(AC,diff):
        admit([[F(1)]]+[[u,w] for u,w in zip(x,v)]+[[norm(x),2*dot(x,v),norm(v)]])
    Cmax=factorial(d+2)*maxcoeff**(d+2)
    maxdiff=max((abs(x) for v in diff for x in v),default=F(0))
    den=max(2*Cmax+1,ceil(maxdiff/rho)+2)
    xi=F(1,den)
    assert xi*Cmax<F(1,2) and xi*maxdiff<rho<=eta
    AP=[[x+xi*y for x,y in zip(u,v)] for u,v in zip(AC,diff)]
    for z in cert:
        st=z['start'];sp=st+z['count'];dp=max(abs(x-y) for u,v in zip(AP[st:sp],AC[st:sp]) for x,y in zip(u,v))
        assert dp<=eta<=1
        # Verified exact finite normalized direction contradiction:
        # rho<=eta*rho_coeff, max|b,c|<=eta*affine_coeff using perturb<=eta.
        assert eta*F(z['rho_coeff'])<1 and eta*F(z['affine_coeff'])<1
        z['rho_upper']=str(eta*F(z['rho_coeff']));z['affine_upper']=str(eta*F(z['affine_coeff']))
    for z in controls:
        sk=list(map(F,z['sphere']));rr=F(z['radius2']);center=[x/2 for x in sk[:-1]]
        assert rr>0 and all(powx(sk,p)>0 for p in AP)
        assert all(norm([x-y for x,y in zip(p,center)])-rr==powx(sk,p) for p in Pnodes+AP)
    return dict(d=d,q=q,m=m,D=D,min_bad=bad,eps=str(eps),eta=str(eta),a=vf(a),ts=vf(ts),canonical=[dict(r=r,H=vf(H[r]),power=vf(P[r]),sphere=vf(S[r])) for r in D1],blockers=cert,rho=str(rho),xi_den=den,det_coefficient_bound=Cmax,det_entry_bound=maxcoeff,anchor_target_parameters=list(range(q+2,q+2+len(AC))),unperturbed_anchors=nested(AC),nodes=nested(Pnodes),node_count_per_cluster=count,controls=controls,summary=dict(d=d,q=q,m=m,allowed=len(D),excluded=len(bad),anchors=len(AP),nodes=len(Pnodes),sphere_controls=len(controls),node_power_checks=len(controls)*len(Pnodes),anchor_power_checks=len(controls)*len(AP),normalized_negative_certs=len(cert),eta_power=-(len(str(eta.denominator))-1),eps_power=-(len(str(eps.denominator))-1)))
CASES=[(3,3,[(2,0,0),(0,1,1),(0,1,0),(0,0,1)]),(4,3,[(1,1,0),(0,0,2),(0,0,1)]),(5,3,[(2,1,0),(0,0,3),(0,1,1)]),(6,3,[(1,1,1),(3,0,0),(0,2,0),(0,0,1)]),(7,1,[(2,)]),(7,3,[(2,2,0),(0,0,4),(1,0,2),(0,1,1)])]
id=int(sys.argv[1]);z=setup(*CASES[id]);z['id']=id
x=(json.dumps([z],sort_keys=True,separators=(',',':'))+'\n').encode()
print(json.dumps(dict(id=id,sha=hashlib.sha256(x).hexdigest(),raw_bytes=len(x),summary=z['summary'],b64=base64.b64encode(gzip.compress(x,mtime=0)).decode()),sort_keys=True,separators=(',',':')))
