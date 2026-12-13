from fractions import Fraction as F
from itertools import product
from math import isqrt
U=list(product(range(3),repeat=3))
A=(78,149,369)
def isR(a,b,c):return (A[b]>>(3*a+c))&1
L={(b,c):{a for a in range(3) if not isR(a,b,c)} for b,c in product(range(3),repeat=2)}
R={(a,b):{c for c in range(3) if isR(a,b,c)} for a,b in product(range(3),repeat=2)}
assert all(len(w)<=2 for w in [*L.values(),*R.values()])
def order(mid):return [k for k in range(3) if k!=mid][:1]+[mid]+[k for k in range(3) if k!=mid][1:]
def left(a,b,c):return 3*b+9*c+order(min(set(range(3))-L[b,c])).index(a)
def right(a,b,c):return 9*a+3*b+order(min(set(range(3))-R[a,b])).index(c)
def mid(a,b,c):
    if not isR(a,b,c):return (F(sum(left(x,b,c) for x in range(3) if x!=a),2),0,0)
    return (0,F(sum(right(a,b,d) for d in range(3) if d!=c),2),1)
e=F(1,2**60)
def bump(x,y):
    B=e*(1+x*x+y*y)-e*e*(1+x*x)
    q=(B-e/24)*2**180
    d=F(isqrt(q.numerator//q.denominator),2**90)
    assert e/32<=B-d*d<=e/16
    return d
V={};extra1={};extra3={}
for a,b,c in U:
    u=a,b,c
    V[0,u]=(left(*u),0,0)
    V[4,u]=(0,right(*u),1)
    V[2,u]=mid(*u)
    r1=[(a,b0,d) for b0 in range(3) for d in range(3) if b0!=b and d!=c and R[a,b0] in (set(),{d})]
    if r1:
        w=r1[0];extra1[u]=(u,w);x,y=left(*u),right(*w)
        V[1,u]=(e*x,y+bump(x,y),1-e)
    else:V[1,u]=(0,0,10**6+27+a+3*b+9*c)
    l3=[(x,b0,c) for x in range(3) for b0 in range(3) if b0!=b and x!=a and L[b0,c] in (set(),{x})]
    if l3:
        w=l3[0];extra3[u]=(w,u);x,y=left(*w),right(*u)
        V[3,u]=(x+bump(y,x),e*y,e)
    else:V[3,u]=(0,0,10**6+81+a+3*b+9*c)
assert len(V)==len(set(V.values()))==135
ML=[mid(a,b,c)[0] for a,b,c in U if not isR(a,b,c)]
MR=[mid(a,b,c)[1] for a,b,c in U if isR(a,b,c)]
def toward(x,v):
    assert abs(x-v)==F(1,2)
    return x+F(2,5)*(1 if v>x else -1)
def away(x,others):
    v=[m for m in others if abs(x-m)==F(1,2)]
    assert len(v)<=1
    return 2*x-toward(x,v[0]) if v else x
def sd(p,q):return sum((a-b)**2 for a,b in zip(p,q))
def literal(A,B):return tuple((k,tuple(A[i] if i<=k else B[i] for i in range(1,4))) for k in range(5) if A[k]==B[k])
used=set(); minimum=None
def test(T,lx,ry,X,Y):
 global minimum
 assert T not in used
 used.add(T)
 Z=F(1+2*lx*X-lx*lx-2*ry*Y+ry*ry,2)
 ctr=(X,Y,Z)
 d0=sd(V[T[0]],ctr); assert sd(V[T[-1]],ctr)==d0
 for v,p in V.items():
    z=(d0+e/100-sd(p,ctr))*(1 if v in T else -1)
    assert z>0
    minimum=z if minimum is None else min(z,minimum)
for a,b,c,d,x in product(range(3),repeat=5):
 if x==a or d==c:continue
 T=literal((0,a,b,d,0),(0,x,b,c,0))
 assert T==((0,(x,b,c)),(2,(a,b,c)),(4,(a,b,d)))
 lx,ry=left(x,b,c),right(a,b,d)
 X,Y=(away(lx,ML),toward(ry,mid(a,b,c)[1])) if isR(a,b,c) else (toward(lx,mid(a,b,c)[0]),away(ry,MR))
 test(T,lx,ry,X,Y)
assert len(used)==108
for k,extra in [(1,extra1),(3,extra3)]:
 for u,(l,r) in extra.items():
    T=literal((0,*r,0),(0,*l,0))
    assert T==((0,l),(k,u),(4,r))
    lx,ry=left(*l),right(*r)
    test(T,lx,ry,lx,ry)
assert (len(ML),len(MR),len(extra1),len(extra3),len(used),minimum)==(14,13,18,15,141,e/100)
print('135 sites; 108 layer-2, 18 layer-1, 15 layer-3 traces; 19035 exact signs; min slack',minimum)
