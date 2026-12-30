from fractions import Fraction as F
from itertools import combinations,product
from math import lcm,gcd
import random,json
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def sc(c,a):return tuple(c*x for x in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm2(a):return dot(a,a)
def solve(A,b):
    n=len(A);A=[list(r)+[t] for r,t in zip(A,b)]
    for j in range(n):
        i=next(i for i in range(j,n) if A[i][j]);A[j],A[i]=A[i],A[j]
        t=A[j][j];A[j]=[x/t for x in A[j]]
        for i in range(n):
            if i!=j:
                t=A[i][j];A[i]=[x-t*y for x,y in zip(A[i],A[j])]
    return tuple(a[-1] for a in A)
def clr(a):
    a=list(map(F,a));D=lcm(*(x.denominator for x in a));z=[x.numerator*(D//x.denominator) for x in a]
    g=gcd(*z);return tuple(x//g for x in z)
def phi(p):
    r=norm2(p);return tuple(2*x/(1+r) for x in p)+((r-1)/(1+r),)
def mkrows(p):return [clr([norm2(x),*x,F(1)]) for x in p]
def mkphirows(p):return [clr([F(1),*phi(x)]) for x in p]
def test(rows,v,ids):
    v=tuple(v) if all(isinstance(x,int) for x in v) else clr(v);ids=set(ids)
    for j,r in enumerate(rows):
        s=dot(r,v);assert s==0 if j in ids else s>0,(j,ids)
    return len(rows)
def sphere_test(rows,prows,z,w,ids):
    assert norm2(z)-w>0
    a=test(rows,[F(1),*sc(-2,z),w],ids)
    b=test(prows,[(1+w)/2,*sc(-1,z),(1-w)/2],ids)
    return (a,b)
P61=2305843009213693951
def mod(x):return x.numerator%P61*pow(x.denominator%P61,-1,P61)%P61
def detmod(A):
    A=[r[:] for r in A];n=len(A);d=1
    for j in range(n):
        i=next((i for i in range(j,n) if A[i][j]),None)
        if i is None:return 0
        if i!=j:A[i],A[j]=A[j],A[i];d=-d
        t=A[j][j];d=d*t%P61;inv=pow(t,-1,P61)
        for i in range(j+1,n):
            a=A[i][j]*inv%P61
            for l in range(j+1,n):A[i][l]=(A[i][l]-a*A[j][l])%P61
    return d%P61
def det_int(M):
    A=[list(r) for r in M];n=len(A);d=1;sg=1
    for i in range(n-1):
        j=next((j for j in range(i,n) if A[j][i]),None)
        if j is None:return 0
        if j!=i:A[i],A[j]=A[j],A[i];sg=-sg
        p=A[i][i]
        for j in range(i+1,n):
            for k in range(i+1,n):
                z=A[j][k]*p-A[j][i]*A[i][k]
                assert z%d==0;A[j][k]=z//d
            A[j][i]=0
        d=p
    return sg*A[-1][-1]
def cofactors(M):
    v=tuple((-1)**j*det_int([list(r[:j]+r[j+1:]) for r in M]) for j in range(5))
    assert v[0];return v if v[0]>0 else sc(-1,v)
def two_adjust(PR,ids,g,c,eta):
    # Initial power has center eta*g and squared radius
    # 1+2eta*c+||eta*g||^2. Correct one axial coefficient and
    # constant by an integer 2x2 Cramer system, with no giant Fraction solve.
    v=clr([F(1),*sc(-2*eta,g),-1-2*eta*c])
    A,B=(PR[i] for i in ids);sa=dot(A,v);sb=dot(B,v)
    j=next(j for j in range(1,4) if A[j]*B[4]!=A[4]*B[j])
    d=A[j]*B[4]-B[j]*A[4]
    z=[d*x for x in v]
    z[j]+= -sa*B[4]+sb*A[4];z[4]+= -A[j]*sb+B[j]*sa
    if d<0:z=sc(-1,z)
    assert z[0]>0
    return z
def verify_int_power(PR,SR,v,ids):
    assert v[0]>0
    a=test(PR,v,ids)
    b=test(SR,[v[0]+v[4],*v[1:4],v[0]-v[4]],ids)
    # Positive leading coefficient and two distinct exact contacts
    # imply strictly positive actual sphere squared radius.
    return a,b
def run(k,m,A,seed,fullgp,full_edges=True):
    M=k+m;levels=sorted(combinations(range(1,k+1),2),key=lambda a:(-a[1],a[1]-a[0]));H=len(levels)
    Q={b:M**(12*(k-b)) for b in range(1,k+1)}
    T=[F(Q[h]*(h-a)**2,16*k*k) for a,h in levels]
    T0=T[0]/M**20
    B={b:(F(16*k*k,Q[b]),F(1,Q[b]**2)) for b in range(1,k+1)}
    sigma=F(1,(A*M)**80)
    lam=F(1,M**500)
    eps=F(1,M**1800)
    def ff(t,u):return (2*u**3/(3*t),u**4/(6*t*t))
    def df(t,u):return (2*u*u/t,2*u**3/(3*t*t))
    leaves=[]
    for root in range(A):
      for digits in product(range(m),repeat=H):
        x=F(0);Y=(F(0),F(0));V=Y
        for lv,d in enumerate((root,*digits)):
            if lv==0:s=F(1);u=1+F(d,A*M**5);t=T0
            else:s=sigma/M**(60*(lv-1));u=1+F(d,m*M**5);t=T[lv-1]
            x+=s*u;Y=add(Y,add(sc(s*u,V),sc(s*s,ff(t,u))));V=add(V,sc(s,df(t,u)))
        leaves.append(((root,*digits),x,Y,V))
    l=len(leaves);R=[]
    for d,x,Y,V in leaves:
      for b in range(1,k+1):
        X=x+lam*b;Z=add(Y,add(sc(lam*b,V),sc(lam*lam,B[b])))
        R.append((X,Z))

    n=len(R);eta=F(1,M**2500)
    rng=random.Random(seed)
    R1=[(x+eps*rng.randint(-100,100),add(z,(eps*rng.randint(-100,100),eps*rng.randint(-100,100)))) for x,z in R]
    def makeRBank(Rs):
        U=[];W=[]
        for x,z in Rs:
            H=x*x+lam**4*z[0]**2;D=1+H
            U.append((2*x/D,2*lam*lam*z[0]/D,(H-1)/D));W.append(z[1]/D)
        rows=[clr([w,*u,F(1)]) for u,w in zip(U,W)]
        return U,W,rows
    U,W,rows=makeRBank(R);U1,W1,rows1=makeRBank(R1)
    assert all(norm2(u)==1 for u in U+U1)
    assert all(abs(eta*w)<F(1,1<<50) for w in W1)
    P=[sc(1+eta*w,u) for u,w in zip(U1,W1)]
    PR=[];SR=[]
    for p,w in zip(P,W1):
        rr=(1+eta*w)**2
        PR.append(clr([rr,*p,F(1)]))
        SR.append(clr([F(1),*(2*x/(1+rr) for x in p),(rr-1)/(1+rr)]))
    # Every physical point stays an exposed hull vertex, with u_i
    # as an explicit strict supporting direction.
    exposed=0
    UU=[clr([*u,F(1)]) for u in U1]
    PP=[clr([*p,F(1)]) for p in P]
    for i,j in product(range(n),repeat=2):
        if i==j:continue
        a,b=PP[i],PP[j]
        assert sum(UU[i][r]*(a[r]*b[3]-b[r]*a[3]) for r in range(3))>0
        exposed+=1
    edges=[];tetra=[];macrochecks=0;regular_before=regular_after=0;physical=actual_s=0
    def bracket(w,v):return w[0]*v[0]-w[1]*v[1]
    def regsol(Rs,ids,slopes=None):
        A0=[];rhs=[]
        for t in ids:
            x,z=Rs[t];A0.append([z[0],-z[1],x,F(1)])
            rhs.append(x*x+lam**4*z[0]**2)
        if slopes is not None:
            Vi,Vj,xi,xj,b,c0=slopes
            A0+=[[Vi[0],-Vi[1],F(1),F(0)],[Vj[0],-Vj[1],F(1),F(0)]]
            rhs+=[2*xi+2*lam*b,2*xj+2*lam*c0]
        p,q,e,c=solve(A0,rhs);assert q>0
        G=(e/(2*q),p/(2*q*lam*lam),-(1+c)/(2*q));C=(c-1)/(2*q)
        return G,C
    def testreg(ids,slopes=None):
        nonlocal regular_before,regular_after,physical,actual_s
        g,c=regsol(R,ids,slopes);regular_before+=test(rows,[F(1),*sc(-1,g),-c],ids)
        g,c=regsol(R1,ids,slopes);regular_after+=test(rows1,[F(1),*sc(-1,g),-c],ids)
        v=cofactors([PR[t] for t in ids]) if len(ids)==4 else two_adjust(PR,ids,g,c,eta)
        ac,bc=verify_int_power(PR,SR,v,ids);physical+=ac;actual_s+=bc
    for i,j in combinations(range(l),2):
        di,xi,Yi,Vi=leaves[i];dj,xj,Yj,Vj=leaves[j]
        Cij=sc(1/(xj-xi)**2,sub(sub(Yj,Yi),sc(xj-xi,Vi)))
        Cji=sc(1/(xi-xj)**2,sub(sub(Yi,Yj),sc(xi-xj,Vj)))
        w=solve([(Cij[0],-Cij[1]),(Cji[0],-Cji[1])],[F(1),F(1)])
        assert w[1]>0
        e=2*xi-bracket(w,Vi);c=xi*xi-bracket(w,Yi)-e*xi
        for h,(d,x,Y,V) in enumerate(leaves):
            v=x*x-bracket(w,Y)-e*x-c
            assert v==0 if h in (i,j) else v>0
            macrochecks+=1
        if di[0]!=dj[0]:
            for b,c0 in (product(range(1,k+1),repeat=2) if full_edges else [(1+(i+j)%k,1+(2*i+j)%k)]):
                ids=(i*k+b-1,j*k+c0-1)
                testreg(ids,(Vi,Vj,xi,xj,b,c0));edges.append(ids)
        else:
            a,h=levels[next(t-1 for t,(u,v) in enumerate(zip(di,dj)) if u!=v)]
            ids=(i*k+a-1,i*k+h-1,j*k+a-1,j*k+h-1)
            testreg(ids);tetra.append(ids)
    # True ordinary physical vertex exposure means every physical label
    # is adjacent to the pole in the inscribed 4D hull.
    # The four/five minors are tested modulo a prime (nonzero gives an
    # exact rational nonzero certificate), exhaustively for 20 labels.
    D4=[[mod(x) for x in u]+[1] for u in U1]
    D5=[[mod(x) for x in u]+[mod(w),1] for u,w in zip(U1,W1)]
    P4=[[mod(x) for x in p]+[1] for p in P]
    P5=[[mod(x) for x in p]+[mod(norm2(p)),1] for p in P]
    gp4=gp5=0
    if fullgp:
        for ids in combinations(range(n),4):
            assert detmod([D4[i] for i in ids]) and detmod([P4[i] for i in ids]);gp4+=1
        for ids in combinations(range(n),5):
            assert detmod([D5[i] for i in ids]) and detmod([P5[i] for i in ids]);gp5+=1
    else:
        for _ in range(1000):
            ids=rng.sample(range(n),4);assert detmod([D4[i] for i in ids]) and detmod([P4[i] for i in ids]);gp4+=1
            ids=rng.sample(range(n),5);assert detmod([D5[i] for i in ids]) and detmod([P5[i] for i in ids]);gp5+=1
    assert len(edges)==A*(A-1)//2*(m**H)**2*(k*k if full_edges else 1)
    assert len(tetra)==A*(m**H)*(m**H-1)//2
    return dict(k=k,m=m,root_children=A,physical_sites=n,actual_vertices=n+1,
        regular_signs_before=regular_before,regular_signs_after=regular_after,
        actual_physical_power_signs=physical,actual_stereographic_support_signs=actual_s,
        all_sphere_directions_exact=len(U)+len(U1),macro_signs=macrochecks,
        actual_universal_pole_vertex_exposure=exposed,actual_cross_root_edges=len(edges),
        actual_internal_tets=len(tetra),gp4=gp4,gp5=gp5,fullgp=fullgp,
        radial_spread_bound_bits=eta.denominator.bit_length()-1,
        near_shell=True,full_cross_edge_inventory=full_edges)
ans=[]
for args in [(2,2,3,1201,True,True),(3,2,1,1202,True,True),(3,2,2,1203,False,False)]:
    ans.append(run(*args))
print(json.dumps(dict(banks=ans,mod_prime=str(P61)),indent=2))
