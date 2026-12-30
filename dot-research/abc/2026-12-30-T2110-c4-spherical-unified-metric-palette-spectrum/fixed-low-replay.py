from fractions import Fraction as F
from itertools import combinations
from pathlib import Path
from math import lcm,gcd,ceil
from functools import reduce
from sympy.polys.matrices import DomainMatrix
from sympy import ZZ
ns={};exec(Path(__file__).with_name('replay.py').read_text().split('\nfor d,N,b,ks in ')[0],ns)
basis=ns['basis'];mul=ns['mul'];add=ns['add'];smul=ns['smul'];primitive=ns['primitive'];null=ns['null']

def echelon(P):
    n=len(P);R=[(p,[int(i==j) for j in range(n)]) for i,p in enumerate(P)];out=[]
    while R:
        R.sort(key=lambda z:min(z[0]));p,c=R.pop(0);e=min(p);u=p[e];out.append((p,c));new=[]
        for q,k in R:
            if e in q:
                v=q[e];q=add(smul(q,u),smul(p,-v));k=[u*a-v*b for a,b in zip(k,c)];assert q;q,k=primitive(q,k)
            new.append((q,k))
        R=new
    return out
def ev(p,t,der=False):
    if der:return sum(F(c)*i*t**(i-1) for i,c in p.items() if i)
    return sum(F(c)*t**i for i,c in p.items())
def tointeger(rows):
    out=[]
    for r in rows:
        den=lcm(*(x.denominator for x in r));out.append([int(x*den) for x in r])
    return out
def solve(rows):
    M=tointeger(rows);A=DomainMatrix.from_list([r[:-1] for r in M],ZZ);B=DomainMatrix.from_list([[r[-1]] for r in M],ZZ)
    X,den=A.solve_den(B);assert den
    v=[F(int(r[0]),int(den)) for r in X.to_Matrix().tolist()]
    assert all(sum(a*x for a,x in zip(r[:-1],v))==r[-1] for r in M)
    return v
def run(d,params,tag):
    H,X,B,R=basis(d);L=[mul(H,H)]+[mul(x,H) for x in X];q=mul(X[0],X[0]);E=echelon(L)
    N=len(params);k0=(d+1)//2;points=[]
    for t in params:
        H0=ev(H,t);x=[ev(p,t)/H0 for p in X];assert sum(a*a for a in x)==1;points.append(x)
    PV=[[F(1)]+x for x in points];QV=[x[0]*x[0] for x in points]
    VL=[[ev(p,t) for p in L] for t in params];DL=[[ev(p,t,True) for p in L] for t in params];VQ=[ev(q,t) for t in params];DQ=[ev(q,t,True) for t in params]
    VE=[[ev(p,t) for p,c in E] for t in params];DE=[[ev(p,t,True) for p,c in E] for t in params]
    eps=F(1,1000);sg=0;nb=ns0=tests=0;maxbit=0
    if d%2:
        for T in combinations(range(N),k0):
            rows=[r+[y] for i in T for r,y in ((VL[i],-VQ[i]),(DL[i],-DQ[i]))]
            l=solve(rows);v=[p0+sum(a*b for a,b in zip(l,r)) for p0,r in zip(QV,PV)];assert all(v[i]==0 for i in T)
            O=[i for i in range(N) if i not in T];assert O
            s=1 if v[O[0]]>0 else -1;assert all(s*v[i]>0 for i in O)
            if not sg:sg=s
            assert s==sg
            delta=min(s*v[i] for i in O)/2
            for i,p0 in enumerate(v):
                power=eps*(sg*p0-delta)
                assert power<0 if i in T else power>0
                maxbit=max(maxbit,abs(power.numerator).bit_length(),power.denominator.bit_length());tests+=1
            nb+=1
    # Smaller targets: genuine affine-only strict classifier, then optional
    # fixed-q domination while never changing the chosen shape.
    for k in range(1,d//2+1):
        for T in combinations(range(N),k):
            J=2*k+1;A=tointeger([r[:J] for i in T for r in (VE[i],DE[i])]);v=null(A);c=[sum(v[j]*E[j][1][i] for j in range(J)) for i in range(d+1)]
            p=[sum(a*b for a,b in zip(c,r)) for r in PV];assert all(p[i]==0 for i in T)
            O=[i for i in range(N) if i not in T];s=1 if p[O[0]]>0 else -1;assert all(s*p[i]>0 for i in O)
            delta=min(s*p[i] for i in O)/2;g=[s*x-delta for x in p]
            M=1+ceil(max(map(abs,QV))/min(map(abs,g))) if sg else 1
            for i,x in enumerate(g):
                power=eps*(sg*QV[i]+M*x)
                assert power<0 if i in T else power>0
                maxbit=max(maxbit,abs(power.numerator).bit_length(),power.denominator.bit_length());tests+=1
            ns0+=1
    assert nb+ns0==sum(__import__('math').comb(N,k) for k in range(1,k0+1))
    assert abs(sg)*eps<F(1,100)
    print(f'{tag} d={d} N={N} same_fixed_Q=I+({sg}/1000)e1e1T borderline={nb} lower={ns0} strict_actual_powers={tests} max_rational_power_bits={maxbit} PASS',flush=True)

run(3,[F(i,100) for i in range(1,11)],'ordinary-sphere')
e=F(1,62043096780454743744076930920515408000)
run(3,[F(i,100)+sg*e for i in range(1,7) for sg in (-1,0,1)],'same-explicit-maximal-guarded-stock')
run(4,[F(i,1000) for i in range(1,10)],'even-dimension')
run(5,[F(i,1000) for i in range(1,10)],'odd-dimension')
