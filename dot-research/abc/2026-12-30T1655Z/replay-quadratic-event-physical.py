"""Exact 3+1 contact event and 2+2 threshold replay in genuine guarded S3 banks."""
from fractions import Fraction as F
from itertools import combinations
from functools import reduce
from math import lcm
from collections import Counter
import json
C=Counter()
def det(a):
    a=[list(r) for r in a];n=len(a);prev=1;sg=1
    for k in range(n-1):
        i=next((i for i in range(k,n) if a[i][k]),None)
        if i is None:return 0
        if i!=k:a[k],a[i]=a[i],a[k];sg=-sg
        piv=a[k][k]
        for i in range(k+1,n):
            for j in range(k+1,n):
                v=a[i][j]*piv-a[i][k]*a[k][j]
                assert v%prev==0
                a[i][j]=v//prev
        for i in range(k+1,n):a[i][k]=0
        prev=piv
    return sg*a[-1][-1]
def normal(A):
    return tuple((-1)**j*det([[a[k] for k in range(5) if k!=j] for a in A]) for j in range(5))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def ff(t):return F(2,3)*t**3,t**4/6
def fp(t):return 2*t*t,F(2,3)*t**3
def pars(u,v):
    D=u*u+4*u*v+v*v
    return 3*(u+v)/D,6/D,D

from math import isqrt
def dd(x,A,T):
 a,b,c=T
 return ((A[c]-A[b])/(x[c]-x[b])-(A[b]-A[a])/(x[b]-x[a]))/(x[c]-x[a])
def brackets(x,I,s,pw):
 a,b,c=(x[i] for i in I)
 D=(a+c)*b+a*c
 z=isqrt((D.numerator<<(2*pw))//D.denominator)
 lo=F(z,1<<pw);hi=lo+F(1,1<<pw)
 return (a+b+c+lo,a+b+c+hi) if s==1 else (a+b+c-hi,a+b+c-lo)
for k in [5,6,7]:
 x=[F(16**i,16**(k-1)) for i in range(k)]
 shift=F(2);u=F(1)
 A0=[-2*b**3 for b in x];C0=[b**4 for b in x]
 beta=[a-2*b*b*shift for a,b in zip(A0,x)]
 gam=[c-a*shift+b*b*shift*shift for a,b,c in zip(A0,x,C0)]
 Bu={b:((4*u*b*b-a)/3,(c-u*u*b*b+u*(4*u*b*b-a))/6) for b,a,c in zip(x,beta,gam)}
 ev=[((i,i+1,j),s) for i in range(k-2) for j in range(i+2,k) for s in [-1,1]]
 assert len(ev)==(k-1)*(k-2)
 success=False
 for pw in range(20,101,8):
    delta=F(1,2**pw);lam=delta**4
    prec=16*pw+100
    bs=[brackets(x,I,s,prec) for I,s in ev]
    order=sorted(range(len(ev)),key=lambda j:bs[j][0])
    assert all(bs[a][1]<bs[b][0] for a,b in zip(order,order[1:]))
    if any(bs[a][1]+4*delta>=bs[b][0] for a,b in zip(order,order[1:])):continue
    banks={u:Bu};pred=[]
    for t,(I,s) in enumerate(ev):
        l,m,r=I;a,b,c=[x[i] for i in I]
        v=shift+(bs[t][0]+bs[t][1])/2
        p,q,D=pars(u,v)
        du=2*u+4*v;dv=4*u+2*v
        pu=3/D-3*(u+v)*du/D**2;pv=3/D-3*(u+v)*dv/D**2
        qu=-6*du/D**2;qv=-6*dv/D**2
        X=Bu[b][0]-(Bu[a][0]*(c-b)+Bu[c][0]*(b-a))/(c-a)
        Y=Bu[b][1]-(Bu[a][1]*(c-b)+Bu[c][1]*(b-a))/(c-a)
        ru=-pu*X+qu*Y;rv=-pv*X+qv*Y
        assert rv
        h=lambda z:z*z-p*Bu[z][0]+q*Bu[z][1]
        slope=(h(c)-h(a))/(c-a)
        ss=-slope*ru/rv
        d=F(2)
        Hv={F(z):F((z-2)**2)+ss*z for z in range(1,4)}
        Bv={z:(z**3,(Hv[z]-z*z+p*z**3)/q) for z in Hv}
        assert v not in banks
        banks[v]=Bv
        pred.append([(u,a),(u,b),(u,c),(v,d)])
    rows=[];tags=[]
    for z,B in banks.items():
        f=ff(z);fpz=fp(z)
        for h in B:
            X=z+lam*h;Z=tuple(x+lam*h*y+lam*lam*w for x,y,w in zip(f,fpz,B[h]))
            rows.append((F(1),X,Z[0],Z[1],X*X+lam**4*dot(Z,Z)));tags.append((z,h))
        for i in [-1,1]:
            t=z+i*delta;Z=ff(t)
            rows.append((F(1),t,Z[0],Z[1],t*t+lam**4*dot(Z,Z)));tags.append((z,'guard'+str(i)))
    A=[]
    for row in rows:
        den=lcm(*(v.denominator for v in row))
        A.append(tuple(int(v*den) for v in row))
    lookup={tag:j for j,tag in enumerate(tags)}
    checks=0;good=True
    for f in pred:
        I=[lookup[z] for z in f]
        n=normal([A[i] for i in I])
        if n[4]<0:n=tuple(-z for z in n)
        if not n[4]:good=False;break
        vals=[dot(n,z) for z in A];checks+=len(vals)
        if any(v<=0 for j,v in enumerate(vals) if j not in I) or any(vals[j] for j in I):good=False;break
    if good:
        success=True
        C['literal_rational_physical_banks']+=1
        C['true_simultaneous_three_plus_one_facets']+=len(pred)
        C['exact_support_comparisons']+=checks
        C['rational_sites_total']+=len(rows)
        C['max_guard_dyadic_exponent']=max(C['max_guard_dyadic_exponent'],pw)
        C['max_root_bisection_bits']=max(C['max_root_bisection_bits'],prec)
        C['distinct_exact_algebraic_root_brackets']+=len(bs)
        print(k,len(pred),pw,prec,flush=True)
        break
 assert success,k
print(json.dumps(dict(C),sort_keys=True))
