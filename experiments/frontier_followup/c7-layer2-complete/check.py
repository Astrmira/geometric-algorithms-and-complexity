from fractions import Fraction as F
from itertools import product
U=list(product(range(3),repeat=3))
def order(mid):return [k for k in range(3) if k!=mid][:1]+[mid]+[k for k in range(3) if k!=mid][1:]
def left(x,b,c): return 3*b+9*c+order(c).index(x)
def right(a,b,d):return 9*a+3*b+order((a+1)%3).index(d)
def mid(a,b,c):
    if a!=c:return (F(sum(left(x,b,c) for x in range(3) if x!=a),2),0,0)
    return (0,F(sum(right(a,b,d) for d in range(3) if d!=c),2),1)
V={}
for a,b,c in U:
    V[0,(a,b,c)]=(left(a,b,c),0,0)
    V[4,(a,b,c)]=(0,right(a,b,c),1)
    V[2,(a,b,c)]=mid(a,b,c)
    for k in (1,3):V[k,(a,b,c)]=(0,0,10**6+27*k+a+3*b+9*c)
assert len(V)==len(set(V.values()))==135
ML=[mid(a,b,c)[0] for a,b,c in U if a!=c]
MR=[mid(a,b,c)[1] for a,b,c in U if a==c]
def toward(x,v):return x+F(2,5)*(1 if v>x else -1)
def away(x,others):
    v=[m for m in others if abs(x-m)==F(1,2)]
    assert len(v)<=1
    return 2*x-toward(x,v[0]) if v else x
def sd(p,q):return sum((a-b)**2 for a,b in zip(p,q))
used=set(); slack=None
for a,b,c,d,x in product(range(3),repeat=5):
    if x==a or d==c:continue
    A=(0,a,b,d,0);B=(0,x,b,c,0)
    T=tuple((k,tuple(A[i] if i<=k else B[i] for i in range(1,4))) for k in range(5) if A[k]==B[k])
    assert T==((0,(x,b,c)),(2,(a,b,c)),(4,(a,b,d))) and T not in used
    used.add(T)
    lx,ry=left(x,b,c),right(a,b,d)
    if a!=c:X,Y=toward(lx,mid(a,b,c)[0]),away(ry,MR)
    else:X,Y=away(lx,ML),toward(ry,mid(a,b,c)[1])
    Z=F(1+2*lx*X-lx*lx-2*ry*Y+ry*ry,2)
    center=(X,Y,Z)
    rr=sd(V[T[0]],center)+F(1,20)
    assert sd(V[T[-1]],center)==rr-F(1,20)
    for v,p in V.items():
        h=(rr-sd(p,center))*(1 if v in T else -1)
        assert h>0
        slack=h if slack is None else min(slack,h)
assert len(used)==108 and slack==F(1,20)
print('135 distinct 3D sites; 108/108 actual layer-2 endpoint triples; 14580 strict exact signs; minimum squared slack',slack)
