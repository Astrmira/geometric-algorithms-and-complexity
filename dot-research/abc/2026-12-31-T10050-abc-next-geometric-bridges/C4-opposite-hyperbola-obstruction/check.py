from fractions import Fraction as F
from itertools import product
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def rot(a):return -a[1],a[0]
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def bil(Q,a,b):return Q[0]*a[0]*b[0]+Q[1]*(a[0]*b[1]+a[1]*b[0])+Q[2]*a[1]*b[1]
def left(t):return t-3,1/t
def mirror(v):return -v[0],v[1]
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
anchor=0;stocks=0;banks=0;retained=0;wrong=0;success=0;outside=0
for B in (F(-2,5),F(-1,5),F(0)):
    for eta in (F(0),F(1,100),F(1,200)):
        t,y=F(3,2),F(3,4)-eta
        f=(t+2*y-3)**2/5+2*(B-F(2,5))*(t*y-1)
        assert f<F(-1,20) if eta!=0 or B<0 else f<=F(-1,10)
        anchor+=1
for h in (F(1,2000),F(1,5000),F(1,10000)):
    T=sorted([1+i*h for i in range(-3,4)]+[2+i*h for i in range(-3,4)])
    L=[left(t) for t in T];R=[mirror(w) for w in L]
    bottom=sorted(L+R+[(F(-3,2),F(3,4)-F(1,100)),(F(3,2),F(3,4)-F(1,100)),(F(0),F(3,10))])
    P=bottom+[(F(23,10),F(2)),(F(0),F(3)),(F(-23,10),F(2))]
    assert convex(P);stocks+=1
    for i,j in product((-1,0,1),repeat=2):
        p=1+i*h;q=2+j*h
        w,z=left(p),left(q);a,b=mirror(w),mirror(z)
        tau=p*q
        Q11=1/(1+tau*tau);Q22=1-Q11
        # Shift normalized index slightly too, staying inside both actual windows.
        for shift in (F(0),h/10):
            zz=tau*(1+shift)
            A=1/(1+zz*zz);D=1-A
            for beta in (-1+h**6,F(-1,2),F(0),F(1,2),1-h**6):
                B=beta*zz*A;Q=(A,B,D)
                assert A*D>B*B
                assert serves(Q,w,z,L) and serves(Q,a,b,R)
                retained+=2
                U=serves(Q,w,z,P);V=serves(Q,a,b,P)
                if B<=0:assert not U;wrong+=1
                if B>=0:assert not V;wrong+=1
                assert not(U and V)
                if abs(beta)>F(99,100):
                    assert U if beta>0 else V
                    success+=1
                outside+=2*(len(P)-2);banks+=1
print("MATCH",anchor,stocks,banks,retained,wrong,success,outside)
