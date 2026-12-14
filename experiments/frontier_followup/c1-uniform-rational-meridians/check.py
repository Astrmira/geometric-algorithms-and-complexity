"""Exact integer checks for derivative resonances and denominator factors."""
from fractions import Fraction as Q
from itertools import product
import sympy as S
eps=Q(1,50)
assert (3*eps+eps**2)/(1-eps)**2<Q(1,2)
def lead(c,s):
    m=[abs(v)*s**i for i,v in enumerate(c)]
    if max(m)==0:return None
    j=m.index(max(m))
    return j if all(i==j or max(m)>=400*a for i,a in enumerate(m)) else None
pairs=dominant=0
for p in product((-1,0,1),repeat=4):
    for q in product((-1,0,1),repeat=4):
        if not any(q):continue
        T=[0]*6
        for i,a in enumerate(p):
            for j,b in enumerate(q):
                if i!=j:T[i+j-1]+=(i-j)*a*b
        if not any(T):continue
        pairs+=1
        for s in [Q(1,8192),Q(1,2),Q(1),Q(2),Q(8192)]:
            i=lead(T,s)
            j=lead(q,s)
            if i is None or j is None:continue
            assert i-2*j!=-1
            dominant+=1
print('nonconstant cubic pairs',pairs,'double dominance controls',dominant)
A,B,E,D,a,c,e=S.symbols('A B E D a c e')
R=A/B
Z=E/D
num=S.cancel((a+c*Z+e*(R**2+Z**2))/R*A*B*D**2)
assert num==S.expand(a*B**2*D**2+c*B**2*D*E+e*(A**2*D**2+B**2*E**2))
print('shared rational meridian denominator checked')
