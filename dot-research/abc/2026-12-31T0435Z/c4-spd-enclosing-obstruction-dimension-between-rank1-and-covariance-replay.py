from fractions import Fraction as F

def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mv(Q,x):return tuple(dot(row,x) for row in Q)
def norm(Q,x):return dot(x,mv(Q,x))
def solve(a,b,c,d,e,f):
    v=a*d-b*c;assert v
    return ((e*d-b*f)/v,(a*f-e*c)/v)
I=((F(1),F(0)),(F(0),F(1)))
V=[(F(1),F(0)),(F(-3,5),F(4,5)),(F(-3,5),F(-4,5))]
A=[((a,b),(b,-a)) for a,b in V]
def metrics(alpha,beta):
    return [I]+[tuple(tuple((1-beta)*I[i][j]+alpha*M[i][j] for j in range(2)) for i in range(2)) for M in A]
E=[(F(1),F(0)),(F(1),F(2)),(F(1),F(-2))]
P=[(F(101,100),F(0)),(F(-101,200),F(7,8)),(F(-101,200),F(-7,8))]
def circum(T,Q):
    a,b,c=T;D=sub(b,a);E=sub(c,a);R=mv(Q,D);S=mv(Q,E)
    o=solve(*R,*S,(norm(Q,b)-norm(Q,a))/2,(norm(Q,c)-norm(Q,a))/2)
    wb,wc=solve(D[0],E[0],D[1],E[1],*sub(o,a))
    bary=(1-wb-wc,wb,wc)
    r=norm(Q,sub(a,o))
    assert min(bary)>0 and all(norm(Q,sub(p,o))==r for p in T)
    assert sum(bary)==1 and all(sum(w*p[j] for w,p in zip(bary,T))==o[j] for j in range(2))
    return o,r,bary
Q=metrics(F(1,2),F(1,8))
# General positive PSD strict exposures: trace of Q0's I/2 and rank-one eigendirections.
assert all(sum(q[i][i] for i in range(2))/2<1 for q in Q[1:])
for k,e in enumerate(E,1):
    assert all(norm(q,e)<norm(Q[k],e) for j,q in enumerate(Q) if j!=k)
    # Pair isolated at exact rational scale; choose rational t s.t. own pair fails,
    # all other norms <1. Pair has midpoint 0; choose dyadic t by bounded search.
    for den in (16,64,256,1024,4096):
        win=False
        for numer in range(1,den+1):
            t=F(numer,den)
            if t*t*norm(Q[k],e)>1 and all(t*t*norm(q,e)<1 for j,q in enumerate(Q) if j!=k):
                win=True;break
        if win:break
    assert win
    print("isolating pair metric",k,"t",t)
# Rational inradius guarantee prevents any rank-one exposure at Q0.
for n,b in [((1,2),F(1)),((1,-2),F(1)),((-1,0),F(3,5))]:
    assert all(dot(n,v)<=b for v in V)
    assert F(4,9)**2*dot(n,n)<b*b
assert F(7,8)+F(1,2)*F(4,9)==F(79,72)>1
# All circumcenters exact, positive barycentric weights certificate.
for j,q in enumerate(Q):
    c,r,w=circum(P,q)
    assert r>1 if j==0 else r<1
    print("metric",j,"center",c,"R2",r)
# The stronger anisotropy bank separates κ_E from κ_PSD.
S=metrics(F(9,10),F(1,20))
assert F(19,20)+F(9,10)*F(4,9)==F(27,20)>F(4,3)
assert F(4)/(3*F(27,20))==F(80,81)<1
assert all(sum(q[i][i] for i in range(2))/2<1 for q in S[1:])
for k,e in enumerate(E,1):
    assert all(norm(q,e)<norm(S[k],e) for j,q in enumerate(S) if j!=k)
print("PASS: actual obstructions give κ_rank1=3<κ_E=4=κ_PSD; strong bank gives κ_rank1=κ_E=3<κ_PSD=4")
