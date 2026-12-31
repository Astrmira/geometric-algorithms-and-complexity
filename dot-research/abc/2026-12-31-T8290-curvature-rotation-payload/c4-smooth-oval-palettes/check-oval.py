# Standard-library exact control for smooth oval line-incidence geometry.
from fractions import Fraction as F
from itertools import product

# Taylor jets with coefficients through quadratic order.
def J(a,b=0,c=0): return (F(a),F(b),F(c))
def add(a,b): return tuple(x+y for x,y in zip(a,b))
def neg(a): return tuple(-x for x in a)
def sub(a,b): return add(a,neg(b))
def mul(a,b): return tuple(sum(a[i]*b[k-i] for i in range(k+1)) for k in range(3))
def div(a,b):
    assert b[0]
    c=[]
    for k in range(3):
        c.append((a[k]-sum(c[i]*b[k-i] for i in range(k)))/b[0])
    return tuple(c)
def scl(c,a): return tuple(F(c)*x for x in a)
def sq(a): return mul(a,a)
def dot(a,b): return add(mul(a[0],b[0]),mul(a[1],b[1]))
def rot(a): return (neg(a[1]),a[0])
def vecsub(a,b): return tuple(sub(x,y) for x,y in zip(a,b))

# Support h(theta)=1+epsilon*cos(3 theta).
# h+h''=1-8epsilon cos(3theta)>0 for epsilon=1/16.
def body(t,eps):
    r=add(J(1),sq(t))
    co=div(sub(J(1),sq(t)),r)
    si=div(scl(2,t),r)
    cos3=sub(scl(4,mul(sq(co),co)),scl(3,co))
    sin3=sub(scl(3,si),scl(4,mul(sq(si),si)))
    h=add(J(1),scl(eps,cos3))
    hp=scl(-3*eps,sin3)
    p=(sub(mul(h,co),mul(hp,si)),add(mul(h,si),mul(hp,co)))
    return p,(neg(si),co)

# Functional divided by a positive chord-square factor is equivalent.
def line(t,s,eps):
    p,tp=body(t,eps); q,tq=body(s,eps)
    w=vecsub(q,p); rw=rot(w)
    m=div(dot(tp,w),dot(tp,rw))
    nn=neg(div(dot(tq,w),dot(tq,rw)))
    u=scl(F(1,2),sub(nn,m))
    x,y=w
    xx,xy,yy=sq(x),mul(x,y),sq(y)
    l=(sub(neg(xy),mul(u,xx)),
       sub(sub(xx,yy),scl(2,mul(u,xy))),
       sub(xy,mul(u,yy)))
    return l,u
def d3(a,b,c):
    return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def determinants(t,s,eps):
    L1,u=line(J(t,1),J(s),eps)
    L2,v=line(J(t),J(s,1),eps)
    assert u[0]==v[0]
    la=tuple(x[0] for x in L1)
    assert la==tuple(x[0] for x in L2)
    lt=tuple(x[1] for x in L1)
    ltt=tuple(2*x[2] for x in L1)
    ls=tuple(x[1] for x in L2)
    lss=tuple(2*x[2] for x in L2)
    d=(d3(la,lt,ls),d3(la,lt,ltt),d3(la,ls,lss))
    Lswap,uswap=line(J(s),J(t),eps)
    assert la==tuple(x[0] for x in Lswap) and u[0]==uswap[0]
    return d

grid=list(map(F,[-2,-1,F(-1,2),0,F(1,2),1,2]))
all3=0
for t,s in product(grid,repeat=2):
    if t==s: continue
    assert determinants(t,s,F(0))==(0,0,0)
    d=determinants(t,s,F(1,16))
    if all(d): all3+=1
print("Ordered pairs with all three exact transverse determinants nonzero:",all3)
assert all3>0
t,s=F(0),F(1)
print("Exact example t=0, s=1:",tuple(map(str,determinants(t,s,F(1,16)))))
assert all(determinants(t,s,F(1,16)))
