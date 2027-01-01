from fractions import Fraction as Q
A=(Q(-12,37),Q(-35,37))
B=(Q(12,13),Q(-5,13))
C=(Q(-12,37),Q(35,37))
P=(A,B,C)
w=(Q(3,4),Q(1,8),Q(1,8))
dot=lambda p,q:sum(x*y for x,y in zip(p,q))
assert all(dot(p,p)==1 for p in P)
assert A[0]*B[1]-A[1]*B[0]>0
assert B[0]*C[1]-B[1]*C[0]>0
assert C[0]*A[1]-C[1]*A[0]>0
assert dot(C,A)==Q(-1081,1369)<dot(B,C)==Q(-319,481)<dot(A,B)==Q(31,481)
a=sum(v*x for v,(x,y) in zip(w,P))
b=sum(v*y for v,(x,y) in zip(w,P))
c=sum(v*(x*x-y*y) for v,(x,y) in zip(w,P))
d=sum(v*2*x*y for v,(x,y) in zip(w,P))
assert (a,b,c,d)==(Q(-81,481),Q(-615,962),Q(-139489,231361),Q(68190,231361))
s=Q(29,20); x,y,u,v=[s*t for t in (a,b,c,d)]
minor=1-x*x-y*y
det=1-2*(x*x+y*y)-u*u-v*v+2*((x*x-y*y)*u+2*x*y*v)
assert minor==Q(2309167,28475200)>0
assert det==Q(1906441749,5067731344000)>0
coef=a+Q(12,37)*b+d/2
assert coef==Q(-1428,6253)<0
assert Q(12,37)+s*coef==Q(-213,31265)<0
print('PASS exact Bush intended same-scale counterexample')
