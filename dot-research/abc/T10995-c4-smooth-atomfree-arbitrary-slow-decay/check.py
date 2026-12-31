from fractions import Fraction as F
import random, math
rng=random.Random(50129)
def vecdot(a,b):return a[0]*b[0]+a[1]*b[1]
def rot(a):return (-a[1],a[0])
def add(a,b):return (a[0]+b[0],a[1]+b[1])
def sub(a,b):return (a[0]-b[0],a[1]-b[1])
def sc(a,s):return (a[0]*s,a[1]*s)
def ipp(q,a,b):return q[0]*a[0]*b[0]+q[1]*(a[0]*b[1]+a[1]*b[0])+q[2]*a[1]*b[1]
def L(p,q,Tp,Tq):
    d=sub(q,p);n=rot(d);ell=vecdot(d,d)
    s=vecdot(Tp,d)/vecdot(Tp,n)+vecdot(Tq,d)/vecdot(Tq,n)
    return ((s*d[0]*d[0]+2*d[0]*n[0])/ell,(s*d[0]*d[1]+d[0]*n[1]+n[0]*d[1])/ell,(s*d[1]*d[1]+2*d[1]*n[1])/ell)
def g(t,eta):return (t,1/t+eta*(t-1)**3)
def gp(t,eta):return (F(1),-1/t**2+3*eta*(t-1)**2)
def necessary(q,p,w,other):
    d=sub(w,p);n=rot(d);center=sc(add(p,w),F(1,2))
    chord=(ipp(q,d,d),ipp(q,d,n),ipp(q,n,n))
    L2=vecdot(d,d)
    upper=[];lower=[]
    for z in other:
        z0=sub(z,center)
        x=vecdot(z0,d);y=vecdot(z0,n)
        assert y!=0
        val=-chord[2]*y-2*chord[1]*x-chord[0]*(x*x-L2*L2/4)/y
        (upper if y>0 else lower).append(val)
    assert upper and lower
    return max(upper)<min(lower)
H=P=S=T=C=0
for j in range(1,10):
    ell=F(1,10*2**j)
    for it in range(90):
        t=1+ell*F(rng.randint(10,24),100)
        u=1+ell*F(rng.randint(75,90),100)
        assert u-t>ell/2
        A=t*u
        LH=L(g(t,0),g(u,0),gp(t,0),gp(u,0))
        assert LH==(A,0,-1/A)
        H+=1
        h=ell**4/1000
        eta=h*h
        actual=L(g(t,eta),g(u,eta),gp(t,eta),gp(u,eta))
        assert all(abs(a-b)<=100*eta/ell**3 for a,b in zip(actual,LH))
        P+=1
        p=g(t,eta);w=g(u,eta)
        guard=[g(t-h,eta),g(t+h,eta),g(u-h,eta),g(u+h,eta)]
        q11=1/(1+A*A);q22=1-q11
        # Exact feasible canonical-ratio SPD shapes, varying near rank-one
        # and with arbitrary off-diagonal signs. Test true four outsider
        # comparator on perturbed points and actual coarse strip inequality.
        for rho in [F(-999,1000),F(-1,2),F(0),F(1,3),F(999,1000)]:
            q=(q11,rho*A*q11,q22)
            assert q[0]*q[2]-q[1]*q[1]>0
            assert necessary(q,p,w,guard)
            assert abs(ipp(q,(F(1),F(0)),(F(1),F(0)))-q11)<=100*(h+eta)/ell**3
            S+=1
        # General SPD controls (including close-to-round and deliberately
        # out-of-range scalar indices); if actual guard test accepts, true
        # finite norm bound must hold.
        for z in [F(rng.randint(1,999),1000),F(1,2),q11+h,q11-h,q11,q11+h/1000,q11-h/1000, F(1,1000),F(999,1000)]:
            q=(z,F(0),1-z)
            assert q[0]>0 and q[2]>0
            if necessary(q,p,w,guard):
                assert abs(z-q11)<=100*(h+eta)/ell**3
                C+=1
            T+=1
# Restrict arbitrary quadratic to (t,1/t) and clear denominator.
# Its identically-zero coefficient kernel is exactly mixed term minus constant.
K=0
for _ in range(1000):
    A,B,C0,D,E,F0=[F(rng.randint(-3,3),7) for i in range(6)]
    coeffs=[C0,E,2*B+F0,D,A]
    vanishes=all(z==0 for z in coeffs)
    assert vanishes==(A==C0==D==E==0 and F0==-2*B)
    for t in [F(3,4),F(1),F(5,4)]:
        lhs=t*t*(A*t*t+2*B+C0/t**2+D*t+E/t+F0)
        assert lhs==sum(v*t**j for j,v in enumerate(coeffs))
        K+=1
# Exact deterministic selected occupied sums, one actual pair each,
# and a necessary-interval packing for arbitrary integer cell banks.
O=0;Q=0;I=0
for n in range(2,35):
    for gap in [1,2,3,6,11]:
        A=[i for i in range(n) if rng.randrange(3)==0]
        B=[n+2+i for i in range(n) if rng.randrange(3)==0]
        hit={}
        for a in A:
            for b in B:hit.setdefault(a+b,(a,b))
        chosen=[]
        for s in sorted(hit):
            if not chosen or s-chosen[-1]>gap:chosen.append(s)
        assert len(chosen)*(2*gap+1)>=len(hit)
        for s in chosen:assert sum(hit[s])==s
        for a,b in zip(chosen,chosen[1:]):
            assert a+F(gap,2)<b-F(gap,2)
            I+=1
        O+=len(hit);Q+=len(chosen)
print("MATCH",H,P,S,T,C,K,O,Q,I)
