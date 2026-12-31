from fractions import Fraction as F
from itertools import combinations,product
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
def Q(tau,beta):
    A=1/(1+tau*tau)
    return A,beta*tau*A,1-A
anchors=0;stocks=0;bottoms=0;wrong=0;flex=0;outsiders=0
for p,q,expected in [(F(1),F(1),F(-3,32)),(F(1),F(2),F(-1,10)),(F(2),F(2),F(-3,68))]:
    A,B,D=Q(p*q,F(1));t,y=F(3,2),F(3,4)
    f=A*(t+p*q*y-p-q)**2-2*B*(t*y-1)
    assert f==expected;anchors+=1
for h in (F(1,2000),F(1,5000),F(1,10000)):
  for lam in (F(1,10**8),F(1,10**10)):
    for beta in (1-F(1,10**7),1-F(1,10**8)):
        U=[1+i*h for i in range(-3,4)];V=[2+i*h for i in range(-3,4)]
        T=U+V;L=[left(t) for t in T];R=[mirror(w) for w in L]
        bottom=sorted(L+R+[(F(-3,2),F(3,4)-F(1,100)),(F(3,2),F(3,4)-F(1,100)),(F(0),F(3,10))])
        def top(d):return F(1)-lam*d,F(3)+lam/2-lam/(2*(1+d))
        W=[i*h+h/11 for i in range(-3,4)];C=[top(d) for d in W]
        def top_bump(d):
            x,y=top(d);return x,y+lam*h**6
        P=bottom+[(F(23,10),F(2)),top_bump(W[0]-h)]+C+[top_bump(W[-1]+h),(F(-23,10),F(2))]
        assert convex(P),(h,lam);stocks+=1
        I=list(combinations(range(1,6),2));I=[(a,b) for a,b in I if b-a>1]
        IJ=I+[(a+7,b+7) for a,b in I]+[(a,b+7) for a,b in product(range(1,6),repeat=2)]
        for a,b in IJ:
            tau=T[a]*T[b]
            assert serves(Q(tau,beta),L[a],L[b],P),(h,lam,beta,a,b,'L')
            assert serves(Q(tau,-beta),R[a],R[b],P),(h,lam,beta,a,b,'R')
            bottoms+=2
            for z in (F(0),-beta):
                assert not serves(Q(tau,z),L[a],L[b],P)
                assert not serves(Q(tau,-z),R[a],R[b],P)
                wrong+=2
            outsiders+=6*(len(P)-2)
        for a,b in I:
            tau=2*(1+W[a])*(1+W[b])
            for z in (beta,-beta):
                assert serves(Q(tau,z),C[a],C[b],P),(h,lam,beta,a,b,'C')
                flex+=1;outsiders+=len(P)-2
print("MATCH",anchors,stocks,bottoms,wrong,flex,outsiders)
