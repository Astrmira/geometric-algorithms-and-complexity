from fractions import Fraction as F
from itertools import product
def D(x,y):return x[0]*y[1]-x[1]*y[0]
def add(x,y):return (x[0]+y[0],x[1]+y[1])
def sub(x,y):return (x[0]-y[0],x[1]-y[1])
def mul(x,t):return (x[0]*t,x[1]*t)
def mv(M,x):return (M[0][0]*x[0]+M[0][1]*x[1],M[1][0]*x[0]+M[1][1]*x[1])
def adj(M):return ((M[1][1],-M[0][1]),(-M[1][0],M[0][0]))
def dot(x,y):return sum(a*b for a,b in zip(x,y))
# Exact raw compatibility factor c.Q.w, swap directions, midpoint tangent.
tests=0
P=[(F(1,3),F(2,5)),(F(-4,7),F(3,2)),(F(7,5),F(-1,2)),(F(-2,3),F(-4,9))]
for c,u,v in product(P,repeat=3):
  if not D(c,u) or not D(c,v):continue
  alpha=D(v,u)/D(c,u);beta=D(c,v)/D(c,u)
  assert add(mul(c,alpha),mul(u,beta))==v
  w=sub(mul(v,2),mul(c,alpha))
  w2=add(mul(u,D(c,v)),mul(v,D(c,u)))
  assert D(w,w2)==0 and D(c,w)!=0
  # swap p,q: chord -c, tangent u'=v, v'=u
  aa=D(u,v)/D(mul(c,-1),v);ws=sub(mul(u,2),mul(c,-aa))
  assert D(w,ws)==0
  for qx,qy,qz in [(F(2),F(1,3),F(3)),(F(7,4),F(-1,7),F(1)),(F(1),F(0),F(1))]:
    Q=((qx,qy),(qy,qz));val=dot(v,mv(Q,c))*2-alpha*dot(c,mv(Q,c))
    assert val==dot(c,mv(Q,w))
    tests+=1
# Parallel redrawing determinant separation identity.
redraw=0
for a,b,c,d in product(range(-2,3),repeat=4):
  M=((F(a),F(b)),(F(c),F(d)));N=adj(M)
  u0=(F(2,3),F(1,7));v0=(F(-1,5),F(4,11));t=sub(u0,v0)
  def Pol(x):return D(mv(M,x),x)+D(t,x)
  for x,y in product(P,repeat=2):
    Y=add(mv(M,y),u0);Z=add(mv(N,x),v0)
    assert D(sub(Y,Z),sub(y,x))==Pol(y)-Pol(x)
    assert D(mv(M,x),y)==D(x,mv(N,y))
    redraw+=1
print("MATCH",tests,redraw)
