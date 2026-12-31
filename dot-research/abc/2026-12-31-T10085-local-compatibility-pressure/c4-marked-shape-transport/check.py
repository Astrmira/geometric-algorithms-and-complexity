from fractions import Fraction as F
from itertools import product,combinations
def add(a,b):return a[0]+b[0],a[1]+b[1]
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def scale(s,a):return s*a[0],s*a[1]
def vec(t):return (1-t*t)/(1+t*t),2*t/(1+t*t)
def matvec(a,b):
    return a[0]*b[0],(a[0]*b[1]+a[1]*b[0])/2,a[1]*b[1]
def qval(Q,z):return Q[0]*z[0]**2+2*Q[1]*z[0]*z[1]+Q[2]*z[1]**2
def evalf(Q,b,c,z):return qval(Q,z)+dot(b,z)+c
A=[(F(-3,2),F(-1),F(1)),(F(-1),F(0),F(1,2)),(F(0),F(2,3),F(3,2)),(F(2,3),F(2),F(1,4))]
D={(0,0),(0,2),(2,0),(1,3),(3,1),(3,3)}
allD=set(product(range(len(A)),repeat=2))
def integ(D,s):
    return sum((A[i][2]*A[j][2])**3*max(F(0),min(A[i][1],s-A[j][0])-max(A[i][0],s-A[j][1])) for i,j in D)
knots=sorted({x+y for i,j in allD for x in A[i][:2] for y in A[j][:2]})
mass=0;sumcheck=0
for J in (D,allD-D,allD,set()):
    I=sum((b-a)*(integ(J,a)+integ(J,b))/2 for a,b in zip(knots,knots[1:]))
    V=sum((A[i][2]*A[j][2])**3*(A[i][1]-A[i][0])*(A[j][1]-A[j][0]) for i,j in J)
    assert I==V;mass+=1
for s in [F(i,60) for i in range(-220,260)]:
    assert integ(D,s)+integ(allD-D,s)==integ(allD,s);sumcheck+=1
circle=0;parabola=0;hyperbola=0;wrong=0
T=[F(i,7) for i in range(-8,9)]
for a,b in combinations(T,2):
    p,q=vec(a),vec(b);S=matvec(p,q)
    # S's eigenvalues are (dot(p,q) +/-1)/2. Choose lambda to set anisotropy gap 1.
    for lam in (F(0),F(1,4),F(2)):
        Delta=F(0) if lam==0 else F(1)
        L=lam-Delta*(dot(p,q)-1)/2
        Q=Delta*S[0]+L,Delta*S[1],Delta*S[2]+L
        B=scale(-Delta,add(p,q));C=Delta-L
        for t in T:
            z=vec(t)
            assert evalf(Q,B,C,z)==Delta*(1-dot(p,z))*(1-dot(q,z))>=0;circle+=1
# parabola
for p,q in combinations(T,2):
    for d in (F(0),F(1,5),F(1)):
        b=-d*(p+q);a=F(3)+d*(p+q)**2
        Q=(a,b,d);B=(-2*d*p*q*(p+q),d*((p+q)**2+2*p*q)-a);C=d*p*p*q*q
        assert a*d>=b*b
        for t in T:
            assert evalf(Q,B,C,(t,t*t))==d*(t-p)**2*(t-q)**2>=0;parabola+=1
# canonical hyperbola; exact diagonal ratio and arbitrary compatible offdiagonal
U=[F(i,5) for i in range(2,15)]
for p,q in combinations(U,2):
    for beta in (F(-1),F(-1,4),F(0),F(3,4),F(1)):
        a=1/(1+p*p*q*q);d=1-a;b=beta*a*p*q
        Q=(a,b,d);B=(-2*a*(p+q),-2*a*p*q*(p+q));C=a*((p+q)**2+2*p*q)-2*b
        assert a*d>=b*b
        for t in U:
            assert evalf(Q,B,C,(t,1/t))*t*t==a*(t-p)**2*(t-q)**2>=0;hyperbola+=1
# same index opposite atom at two anchor points; guide midpoint outside sign cut
for B in (F(-2,5),F(-1,5),F(0)):
    for eta in (F(0),F(1,100),F(1,200)):
        t,y=F(3,2),F(3,4)-eta
        f=(t+2*y-3)**2/5+2*(B-F(2,5))*(t*y-1)
        assert f<0;wrong+=1
print("MATCH",mass,sumcheck,circle,parabola,hyperbola,wrong)
