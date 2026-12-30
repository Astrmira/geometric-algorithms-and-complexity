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
    v=clr(v);ids=set(ids)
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
def run(k,m,A,seed,fullgp):
    M=k+m;levels=sorted(combinations(range(1,k+1),2),key=lambda a:(-a[1],a[1]-a[0]));H=len(levels)
    Q={b:M**(12*(k-b)) for b in range(1,k+1)}
    T=[F(Q[h]*(h-a)**2,16*k*k) for a,h in levels]
    T0=T[0]/M**20
    B={b:(F(16*k*k,Q[b]),F(1,Q[b]**2)) for b in range(1,k+1)}
    sigma=F(1,(A*M)**80)
    lam=F(1,M**500)
    eps=F(1,M**3500)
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
    P=[(x,lam*lam*z[0],lam*lam*z[1]) for x,z in R];n=len(P)
    assert len(set(P))==n
    rows=mkrows(P);prows=mkphirows(P)
    # Perturb actual 3D coordinates, with scaling kept in transverse axes for precision control.
    rng=random.Random(seed)
    P1=[(x+eps*rng.randint(-100,100),y+lam*lam*eps*rng.randint(-100,100),z+lam*lam*eps*rng.randint(-100,100)) for x,y,z in P]
    rows1=mkrows(P1);prows1=mkphirows(P1)
    # All macro pair systems solved directly, including every third-leaf strict support.
    mac=0;rootscores=0;edges=[];tetra=[];a0=b0=a1=b1=0
    def bracket(w,v):return w[0]*v[0]-w[1]*v[1]
    for i,j in combinations(range(l),2):
        di,xi,Yi,Vi=leaves[i];dj,xj,Yj,Vj=leaves[j];assert xi<xj
        Cij=sc(1/(xj-xi)**2,sub(sub(Yj,Yi),sc(xj-xi,Vi)))
        Cji=sc(1/(xj-xi)**2,sub(sub(Yi,Yj),sc(xi-xj,Vj)))
        w=solve([(Cij[0],-Cij[1]),(Cji[0],-Cji[1])],[F(1),F(1)])
        ell=2*xi-bracket(w,Vi);c=xi*xi-bracket(w,Yi)-ell*xi
        for h,(d,x,Y,V) in enumerate(leaves):
            v=x*x-bracket(w,Y)-ell*x-c;assert v==0 if h in (i,j) else v>0;mac+=1
        if di[0]!=dj[0]:
            for b in range(1,k+1):
              for r in range(1,k+1):
                if r!=b:assert (r-b)**2-bracket(w,sub(B[r],B[b]))>0;rootscores+=1
            for b,c0 in product(range(1,k+1),repeat=2):
                ids=(i*k+b-1,j*k+c0-1)
                A0=[];rhs=[]
                for h in ids:
                    x,z=R[h];A0.append([z[0],-z[1],x,F(1)]);rhs.append(x*x+lam**4*norm2(z))
                A0+=[[Vi[0],-Vi[1],F(1),F(0)],[Vj[0],-Vj[1],F(1),F(0)]]
                rhs+=[2*xi+2*lam*b,2*xj+2*lam*c0]
                p,q,e,c=solve(A0,rhs)
                z=(e/2,p/(2*lam*lam),-q/(2*lam*lam))
                ac,bc=sphere_test(rows,prows,z,-c,ids);a0+=ac;b0+=bc
                u,v=(P1[h] for h in ids);d=sub(u,v)
                z1=add(z,sc((norm2(u)-norm2(v)-2*dot(z,d))/(2*norm2(d)),d))
                w1=2*dot(z1,u)-norm2(u)
                ac,bc=sphere_test(rows1,prows1,z1,w1,ids);a1+=ac;b1+=bc
                edges.append(ids)
        else:
            a,h=levels[next(t-1 for t,(u,v) in enumerate(zip(di,dj)) if u!=v)]
            ids=(i*k+a-1,i*k+h-1,j*k+a-1,j*k+h-1)
            for X,Rr,Pr,before in [(P,rows,prows,True),(P1,rows1,prows1,False)]:
                v=solve([[-2*x for x in X[t]]+[F(1)] for t in ids],[-norm2(X[t]) for t in ids])
                ac,bc=sphere_test(Rr,Pr,v[:3],v[3],ids)
                if before:a0+=ac;b0+=bc
                else:a1+=ac;b1+=bc
            tetra.append(ids)
    assert len(edges)==A*(A-1)//2 *(m**H*k)**2
    assert len(tetra)==A*(m**H)*(m**H-1)//2
    degree=[0]*n
    for a,b in edges:degree[a]+=1;degree[b]+=1
    assert min(degree)==n-k*m**H
    # Independent combinatorial block bound replay: enumerate all subsets for k=2 or k=3 on each child
    # using exact branch on leaf masks with first-divergence pair constraints.
    def blockmax():
        c=m**H;stock=[tuple(x) for x in product(range(m),repeat=H)]
        pair=[[None]*c for _ in range(c)]
        for i,j in combinations(range(c),2):
            a,h=levels[next(t for t,(u,v) in enumerate(zip(stock[i],stock[j])) if u!=v)]
            pair[i][j]=pair[j][i]=(1<<(a-1))|(1<<(h-1))
        chosen=[];best=0;visits=0
        def tr(cur,total):
            nonlocal best,visits
            visits+=1
            if total+(c-cur)*k<=best:return
            if cur==c:best=max(best,total);return
            for x in sorted(range(1<<k),key=int.bit_count,reverse=True):
                if any((x&pair[i][cur])==pair[i][cur] and (y&pair[i][cur])==pair[i][cur] for i,y in enumerate(chosen)):continue
                chosen.append(x);tr(cur+1,total+x.bit_count());chosen.pop()
        tr(0,0);return best,visits
    best,vis=blockmax()
    # The combinatorial bound is exact for the formula's finite m up to its rounding.
    assert best<=m**H+H*m**(H-1)
    L=[[mod(x) for x in p]+[1] for p in P1];L2=[[mod(x) for x in p]+[mod(norm2(p)),1] for p in P1]
    gp4=gp5=0
    if fullgp:
      for a in combinations(range(n),4):assert detmod([L[i] for i in a]);gp4+=1
      for a in combinations(range(n),5):assert detmod([L2[i] for i in a]);gp5+=1
    else:
      for _ in range(10000):
        a=rng.sample(range(n),4);assert detmod([L[i] for i in a]);gp4+=1
        a=rng.sample(range(n),5);assert detmod([L2[i] for i in a]);gp5+=1
    assert all(norm2(phi(p))==1 for p in P1)
    return dict(k=k,m=m,root_children=A,sites=n,leaves=l,macro_signed_values=mac,root_micro_comparisons=rootscores,cert_cross_edges=len(edges),cert_internal_tetrahedra=len(tetra),cert_min_degree=min(degree),max_missing_degree_bound=k*m**H-1,physical_power_checks_unperturbed=a0,lifted_affine_checks_unperturbed=b0,physical_power_checks_perturbed=a1,lifted_affine_checks_perturbed=b1,gp_full=fullgp,gp_four_minors=gp4,gp_five_minors=gp5,designated_block_alpha_exact=best,block_branch_states=vis,block_alpha_upper=m**H+H*m**(H-1))
ans=[run(2,2,5,1201,True),run(3,2,2,1202,False)]
print(json.dumps(dict(banks=ans,mod_prime=str(P61)),separators=(',',':')))
