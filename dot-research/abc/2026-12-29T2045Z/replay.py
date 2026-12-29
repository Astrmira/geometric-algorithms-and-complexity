from fractions import Fraction as F
from itertools import combinations
from random import Random
from collections import Counter
import sympy as sp
import json,math
C=Counter();rng=Random(658195);x=sp.Symbol('x')
def edges(b,h):
 return {(i,j) for i,j in combinations(range(len(b)),2) if all((b[j]-b[i])*h[l]>(b[j]-b[l])*h[i]+(b[l]-b[i])*h[j] for l in range(len(b)) if l not in (i,j))}
def kin(b,beta,gamma,v):return edges(b,[p*p*v*v+q*v+r for p,q,r in zip(b,beta,gamma)])
def supergraph(b,beta,gamma,cut):
 k=len(b);d=[q*cut+r for q,r in zip(beta,gamma)]
 th={}
 for i in range(1,k-1):
    th[i]=max((d[i]-((b[j]-b[i])*d[l]+(b[i]-b[l])*d[j])/(b[j]-b[l]))/((b[i]-b[l])*(b[j]-b[i])) for l in range(i) for j in range(i+1,k))
 y0=cut*cut;T=[y0]+sorted(set(t for t in th.values() if t>y0));Y=[(a+b)/2 for a,b in zip(T,T[1:])]+[T[-1]+1]
 J=set()
 for y in Y:
    got=edges(b,[p*p*y+r for p,r in zip(b,d)])
    active=[0]+[i for i in range(1,k-1) if y>th[i]]+[k-1]
    assert got==set(zip(active,active[1:]));J|=got;C['auxiliary_sweep_controls']+=1
 for y in T:
    assert edges(b,[p*p*y+r for p,r in zip(b,d)])<=J
    C['exact_event_controls']+=1
 assert len(J)<=2*k-3
 for (a,c),(b0,d0) in combinations(J,2):
    assert not (a<b0<c<d0 or b0<a<d0<c);C['noncrossing_checks']+=1
 return J
def full_sides(b,beta,gamma,cut):
 out=[set(),set()];k=len(b)
 for i,j in combinations(range(k),2):
    Q=[]
    for l in range(k):
        if l in (i,j):continue
        v=[(b[j]-b[i])*P[l]-(b[j]-b[l])*P[i]-(b[l]-b[i])*P[j] for P in ([z*z for z in b],beta,gamma)]
        q=sp.Poly.from_list([sp.Rational(z.numerator,z.denominator) for z in v],x,domain='QQ')
        if q.is_zero:Q=[];break
        Q.append(q)
    if not Q:continue
    P=sp.Poly(x-sp.Rational(cut.numerator,cut.denominator),x,domain='QQ')
    for q in Q:P*=q
    eps=sp.Rational(1,2**24)
    while True:
        I=[r for r,m in P.intervals(eps=eps)]
        if all(a[1]<z[0] for a,z in zip(I,I[1:])):break
        eps/=2
    ts=[I[0][0]-1]+[(a[1]+z[0])/2 for a,z in zip(I,I[1:])]+[I[-1][1]+1]
    for t in ts:
        assert P.eval(t)!=0
        if all(q.eval(t)>0 for q in Q):out[1 if t>cut else 0].add((i,j))
        C['full_pair_sector_checks']+=1
 return out
for trial in range(35):
 k=4+trial%5;b=list(map(F,sorted(rng.sample(range(-20,40),k))))
 beta=[F(rng.randrange(-100,101),rng.randrange(1,8)) for _ in b];gamma=[F(rng.randrange(-100,101),rng.randrange(1,8)) for _ in b];cut=F(rng.randrange(-6,7),rng.randrange(1,6))
 J=supergraph(b,beta,gamma,cut);E0,E1=full_sides(b,beta,gamma,cut)
 assert E0&E1<=J
 C['complete_two_sided_banks']+=1;C['two_sided_edges']+=len(E0&E1)
# Controls allow unrelated local banks and all different reciprocal pairs.
def color3(J,k):
 A=[set() for _ in range(k)]
 for i,j in J:A[i].add(j);A[j].add(i)
 todo=set(range(k));order=[]
 while todo:
    i=min(todo,key=lambda x:len(A[x]&todo));assert len(A[i]&todo)<=2;todo.remove(i);order.append(i)
 col={}
 for i in reversed(order):col[i]=next(c for c in range(3) if c not in {col[j] for j in A[i] if j in col})
 sets=[{i for i in range(k) if col[i]==c} for c in range(3)]
 return max(sets,key=len)
for trial in range(16):
 k=7+trial%6;m=5+trial%5;U=list(map(F,sorted(rng.sample(range(-15,25),m))))
 dirs=[];keeps=[];ES={}
 for i,u in enumerate(U):
    b=list(map(F,sorted(rng.sample(range(-30,31),k))));B=[F(rng.randrange(-100,101),rng.randrange(1,6)) for _ in b];G=[F(rng.randrange(-100,101),rng.randrange(1,6)) for _ in b]
    J=supergraph(b,B,G,u);S=color3(J,k);assert len(S)>=(k+2)//3
    for j,v in enumerate(U):
        if i!=j:ES[i,j]=kin(b,B,G,v)
    E0=set().union(*(ES[i,j] for j in range(i)));E1=set().union(*(ES[i,j] for j in range(i+1,m)))
    assert E0&E1<=J
    s=(k+2)//3;r=1+int(math.log(s,4))
    # Search an actual largest homogeneous subset for a stronger control.
    found=[]
    for size in range(len(S),r-1,-1):
        for A in combinations(sorted(S),size):
            pairs=set(combinations(A,2))
            if not pairs&E0:found.append((1,A));break
            if not pairs&E1:found.append((-1,A));break
        if found:break
    assert found
    d,A=found[0];dirs.append(d);keeps.append(set(A))
    C['local_homogeneous_labels']+=len(A)
 d=1 if dirs.count(1)>=dirs.count(-1) else -1;I=[i for i in range(m) if dirs[i]==d]
 assert sum(len(keeps[i]) for i in I)>=((m+1)//2)*r
 for i,j in combinations(I,2):
    a=any(p in set(combinations(sorted(keeps[i]),2)) for p in ES[i,j]);b=any(p in set(combinations(sorted(keeps[j]),2)) for p in ES[j,i])
    assert not(a and b);C['different_pair_reciprocal_checks']+=1
 C['different_banks']+=1
print(json.dumps(C,indent=2))
