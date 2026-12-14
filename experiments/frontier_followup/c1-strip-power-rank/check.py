from fractions import Fraction as F
from itertools import product

P=((0,0),(1,0),(-1,0),(0,1),(0,-1),(1,1))

def V(x,y):return [x*x, x*y, y*y, x, y, 1]
def C(u,v,w):return [u*u,-2*u,1,2*u*v,-2*v,v*v-w*w]
v=[list(map(F,V(*p))) for p in P]
inv=[[F(-1),F(1,2),F(1,2),F(0),F(0),F(0)],
     [F(1),F(-1),F(0),F(-1),F(0),F(1)],
     [F(-1),F(0),F(0),F(1,2),F(1,2),F(0)],
     [F(0),F(1,2),F(-1,2),F(0),F(0),F(0)],
     [F(0),F(0),F(0),F(1,2),F(-1,2),F(0)],
     [F(1),F(0),F(0),F(0),F(0),F(0)]]
for i,j in product(range(6),repeat=2):assert sum(inv[i][k]*v[k][j] for k in range(6))==(i==j)
assert max(sum(abs(x) for x in z) for z in zip(*inv))==4

n=0
for width in [F(1,4),F(1,2),F(1),F(1,100)]:
  for z in product([-2,-1,0,1,2],repeat=6):
    vals={(u,t):sum(a*b for a,b in zip(C(u,t,width),z)) for u,t in product((-1,0,1),repeat=2)}
    U=max(map(abs,vals.values()))
    assert max(map(abs,z))<=3*U
    assert (vals[(1,0)]+vals[(-1,0)])/2-vals[(0,0)]==z[0]
    assert (vals[(-1,0)]-vals[(1,0)])/4==z[1]
    assert (vals[(1,1)]-vals[(1,0)]-vals[(0,1)]+vals[(0,0)])/2==z[3]
    assert (vals[(0,-1)]-vals[(0,1)])/4==z[4]
    assert (vals[(0,1)]+vals[(0,-1)])/2-vals[(0,0)]==z[5]
    assert vals[(0,0)]+width**2*z[5]==z[2]
    n+=1
print('36 inverse coefficients; 6×6 inverse transpose norm 4;',n,'exact query recovery controls')
