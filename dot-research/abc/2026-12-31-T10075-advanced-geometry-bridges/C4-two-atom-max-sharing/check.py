from fractions import Fraction as F
from itertools import combinations,product
def add(a,b):return a[0]+b[0],a[1]+b[1]
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def scale(s,a):return s*a[0],s*a[1]
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def rot(a):return -a[1],a[0]
def bil(Q,a,b):return Q[0]*a[0]*b[0]+Q[1]*(a[0]*b[1]+a[1]*b[0])+Q[2]*a[1]*b[1]
def E(t):return 2*(1-t*t)/(1+t*t),2*t/(1+t*t)
def neg(a):return -a[0],-a[1]
def matrixrot(a,c,s):return c*a[0]-s*a[1],s*a[0]+c*a[1]
def serves(Q,p,q,P):
    c=sub(q,p);z=rot(c);den=dot(c,c)
    cc,cz,zz=bil(Q,c,c),bil(Q,c,z),bil(Q,z,z)
    hi=[];lo=[]
    for w in P:
        if w in (p,q):continue
        v=(w[0]-(p[0]+q[0])/2,w[1]-(p[1]+q[1])/2)
        X,Y=dot(v,c),dot(v,z);assert Y
        D=-zz*Y-2*cz*X-cc*(X*X-den*den/4)/Y
        (hi if Y>0 else lo).append(D)
    return not lo or not hi or max(hi)<min(lo)
def convex(P):
    return all(det(sub(P[(i+1)%len(P)],P[i]),sub(w,P[i]))>0 for i in range(len(P)) for j,w in enumerate(P) if j not in (i,(i+1)%len(P)))
def pencil(m,c,s):
    u=matrixrot((F(2),m),c,s)
    v=matrixrot((-2*m,F(1)),c,s)
    # trace-normalized Q=(a,b,1-a)
    return u[0]*v[0]-u[1]*v[1],u[0]*v[1]+u[1]*v[0],-u[1]*v[1]
def solve(x,y):
    a,b,z=x;d,e,w=y;D=a*e-b*d;assert D
    A=(z*e-b*w)/D;B=(a*w-z*d)/D
    return A,B,1-A
def slope(u,v):return (u+v)/(1-u*v)
def axis_ok(Q,m,c,s):
    u=matrixrot((F(2),m),c,s);v=matrixrot((-2*m,F(1)),c,s)
    return bil(Q,u,v)==0 and bil(Q,u,u)>bil(Q,v,v)
checks=0;stocks=0;pairs=0;banks=0;outside=0
for t in (F(1,50),F(1,75),F(1,100)):
    c=(1-t*t)/(1+t*t);s=2*t/(1+t*t)
    center=(F(3,2),F(0));C2=sub(center,matrixrot(center,c,s))
    def right(u):return add(C2,matrixrot(E(u),c,s))
    def left(u):return neg(E(u))
    for h in (F(1,2000),F(1,2500),F(1,10000)):
        U=[i*h for i in range(-3,4)];V=[i*h+h/7 for i in range(-3,4)]
        L=[left(u) for u in U];R=[right(v) for v in V]
        def bumped_left(u):return scale(1+h**6,left(u))
        def bumped_right(u):return add(C2,scale(1+h**6,sub(right(u),C2)))
        P=[bumped_right(V[0]-h)]+R+[bumped_right(V[-1]+h)]+[E(k) for k in (F(1,5),F(1,2),F(1),F(2),F(5))]+[bumped_left(U[0]-h)]+L+[bumped_left(U[-1]+h)]+[E(k) for k in (F(-5),F(-2),F(-1),F(-1,2),F(-1,5))]
        assert convex(P),(t,h);stocks+=1
        I=[(a,b) for a,b in combinations(range(1,6),2) if b-a>1]
        for (a,b),(j,k) in product(I,repeat=2):
            m=slope(U[a],U[b]);n=slope(V[j],V[k])
            Q=solve(pencil(m,F(1),F(0)),pencil(n,c,s))
            A,B,D=Q
            assert A>0 and A*D>B*B,(t,h,a,b,j,k,Q)
            assert axis_ok(Q,m,F(1),F(0)) and axis_ok(Q,n,c,s)
            assert serves(Q,L[a],L[b],P),(t,h,a,b,j,k,'L')
            assert serves(Q,R[j],R[k],P),(t,h,a,b,j,k,'R')
            banks+=1;checks+=2;outside+=2*(len(P)-2)
        pairs+=2*len(I)
print("MATCH",stocks,pairs,banks,checks,outside)
