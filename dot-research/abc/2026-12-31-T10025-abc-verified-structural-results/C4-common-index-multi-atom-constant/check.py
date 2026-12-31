from fractions import Fraction as F
from itertools import combinations,product
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def rot(a):return -a[1],a[0]
def bil(Q,a,b):return Q[0]*a[0]*b[0]+Q[1]*(a[0]*b[1]+a[1]*b[0])+Q[2]*a[1]*b[1]
def serve(Q,a,b,P):
    c=sub(b,a);z=rot(c);den=dot(c,c)
    cc,cz,zz=bil(Q,c,c),bil(Q,c,z),bil(Q,z,z)
    hi=[];lo=[]
    for w in P:
        if w==a or w==b:continue
        v=(w[0]-(a[0]+b[0])/2,w[1]-(a[1]+b[1])/2)
        X,Y=dot(v,c),dot(v,z);assert Y
        d=-zz*Y-2*cz*X-cc*(X*X-den*den/4)/Y
        (hi if Y>0 else lo).append(d)
    return not hi or not lo or max(hi)<min(lo)
par=0;hyp=0;yes=0;no=0;actual=0
u=[F(i,11) for i in range(-5,8)]
configs=[(F(1),F(0),F(0)),(F(2),F(3),F(-4)),(F(-3,2),F(-1,3),F(10))]
def parab(a,b,c,u):
    x=(u-b/2)/a;return (x,a*x*x+b*x+c)
PS=[[parab(*cfg,z) for z in u] for cfg in configs]
for i,j in combinations(range(1,len(u)-1),2):
    if j-i<2:continue
    low=(u[i-1]+u[i]+u[j-1]+u[j])/2
    up=(u[i]+u[i+1]+u[j]+u[j+1])/2
    for s in (low-F(1,100), (low+up)/2,low+F(1,100),up+F(1,100)):
        Q=(s*s,-s,F(1));expect=low<s<up
        for P in PS:
            assert serve(Q,P[i],P[j],P)==expect
            par+=1;actual+=len(P)-2
            if expect:yes+=1
            else:no+=1
# Hyperbola common sign and scaled parameter exp(u)=z rational.
zvals=[F(i,10) for i in range(7,20)]
for sign in (-1,1):
    conf=[(F(0),F(0),F(1),1),(F(2),F(3),F(2),-1),(F(-1),F(4),F(3,2),1)]
    HS=[]
    for a,b,r,branch in conf:
        c=sign*r*r
        def pt(z):
            t=branch*r*z;return a+t,b+c/t
        HS.append([pt(z) for z in zvals])
    for i,j in combinations(range(1,len(zvals)-1),2):
        if j-i<2:continue
        low=zvals[i-1]*zvals[i]*zvals[j-1]*zvals[j]
        up=zvals[i]*zvals[i+1]*zvals[j]*zvals[j+1]
        for z in (zvals[i]*zvals[j],zvals[i-1]*zvals[j-1],zvals[i+1]*zvals[j+1]):
            expect=low<z*z<up;Q=(F(1),sign*z,z*z)
            for P in HS:
                assert serve(Q,P[i],P[j],P)==expect
                hyp+=1;actual+=len(P)-2
                if expect:yes+=1
                else:no+=1
print("MATCH",par,hyp,yes,no,actual)
