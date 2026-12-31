# Exact parameter and spatial PL affine pieces, parity plateaus.
from fractions import Fraction as F
from math import gcd
from random import Random
rng=Random(9721)
def T(x):
    a=x//1;u=x-a
    return a+(2*u if u<=F(1,3) else (1+u)/2)
def f(c,x):return T(x)+c
def iterate(c,x,h):
    for i in range(h):x=f(c,x)
    return x
def cuts_between(x,y):
    for k in range(x//1-1,y//1+2):
        for z in (F(k),F(k)+F(1,3)):
            if x<z<y:yield z
def branch(v):
    i=v//1
    return (F(2),F(-i)) if v-i<F(1,3) else (F(1,2),F(i+1,2))

def next_parameter(P):
    Q=[]
    for l,r,A,B in P:
        x=A*l+B;y=A*r+B;cuts=[l,r]
        if A:cuts.extend((z-B)/A for z in cuts_between(x,y))
        cuts=sorted(set(cuts))
        for a,b in zip(cuts,cuts[1:]):
            S,D=branch(A*(a+b)/2+B)
            Q.append((a,b,S*A+1,S*B+D))
    return Q

def root(P,target):
    sols=set()
    for l,r,A,B in P:
        if A*l+B<=target<=A*r+B:
            assert A>0
            sols.add((target-B)/A)
    assert len(sols)==1
    return sols.pop()

def spatial(c,n):
    # Independent affine composition on x, rather than the parameter c.
    P=[(F(0),F(1),F(1),F(0))]
    for k in range(n):
        Q=[]
        for l,r,A,B in P:
            cuts=sorted([l,r]+[(z-B)/A for z in cuts_between(A*l+B,A*r+B)])
            for a,b in zip(cuts,cuts[1:]):
                S,D=branch(A*(a+b)/2+B)
                Q.append((a,b,S*A,S*B+D+c))
        P=Q
    return P
def extrema(P,p):
    out=[(A-1)*x+B-p for l,r,A,B in P for x in (l,r)]
    return min(out),max(out)

# Reversibility independently checked at exact rational points.
checks=0
for den in [3,5,7,11,29]:
    for i in range(den+1):
        c=F(i,den)
        for k in range(-17,19):
            x=F(k,37);S=lambda z:c-z
            assert f(c,S(f(c,S(x))))==x
            checks+=1

P0={0:[(F(0),F(1),F(0),F(0))]}
P1={0:[(F(0),F(1),F(0),F(1,3))]}
maxq=51
for q in range(1,maxq+1):
    P0[q]=next_parameter(P0[q-1]);P1[q]=next_parameter(P1[q-1])
    assert len(P0[q])<=3*q*q+1 and len(P1[q])<=3*q*q+1
    for P,z in [(P0[q],F(0)),(P1[q],F(1,3))]:
        for l,r,A,B in P:
            assert A>0 and A<=2**q-1
            assert A.denominator<=2**(q-1) and B.denominator<=3*2**q
        for c in [F(0),F(1),F(rng.randrange(1001),1000)]:
            l,r,A,B=next(row for row in P if row[0]<=c<=row[1])
            assert A*c+B==iterate(c,z,q)

levels=[];odd=even=spieces=outside=branchchecks=0
psum=F(1,3)
for q in range(2,maxq+1):
    for p in range(1,q):
        if gcd(p,q)!=1:continue
        if q%2==0:
            a=q//2;c=root(P0[a],F(p-1,2)+F(1,3))
            assert iterate(c,F(0),a)==F(p-1,2)+F(1,3)
            assert iterate(c,F(0),q)==p
            assert len({iterate(c,F(0),j)%1 for j in range(q)})==q
            Q=spatial(c,q);spieces+=len(Q)
            assert all(A==1 and B==p for l,r,A,B in Q)
            # Rational probes on each side: no hidden plateau at exact cancellation.
            e=min(c,1-c,F(1,1000))/3
            assert extrema(spatial(c-e,q),p)[1]<0
            assert extrema(spatial(c+e,q),p)[0]>0
            outside+=2;even+=1;levels.append((F(p,q),c,c))
            if p==1:assert c==F(1,3*(2**a-1))
        else:
            c0=root(P0[q],F(p));c1=root(P1[q],F(p)+F(1,3))
            assert iterate(c0,F(0),q)==p
            assert iterate(c1,F(1,3),q)==F(p)+F(1,3)
            lo,hi=sorted([c0,c1]);assert lo<hi
            Qlo=spatial(lo,q);Qhi=spatial(hi,q);Qm=spatial((lo+hi)/2,q)
            for Q in (Qlo,Qhi,Qm):
                assert all(A!=1 for l,r,A,B in Q)
                spieces+=len(Q);branchchecks+=len(Q)
            m0,M0=extrema(Qlo,p);m1,M1=extrema(Qhi,p);mm,Mm=extrema(Qm,p)
            assert m0<0==M0 and m1==0<M1 and mm<0<Mm
            e=min(lo,1-hi,F(1,1000))/3
            assert extrema(spatial(lo-e,q),p)[1]<0
            assert extrema(spatial(hi+e,q),p)[0]>0
            outside+=2;odd+=1;levels.append((F(p,q),lo,hi));psum+=hi-lo
            if p==1:
                a=(q-1)//2
                assert lo==F(2,3*(3*2**a-2))
                assert hi==F(1,4*2**a-3)
                assert hi-lo==F(2**a,3*(4*2**a-3)*(3*2**a-2))
    if q in [2,3,5,11,21,33,51]:
        print("through denominator",q,"odd plateau",odd,"even singleton",even,
              "plateau measure floor-millionths including c>=2/3",int(psum*10**6))
levels.sort()
assert all(r<s and b<c for (r,a,b),(s,c,d) in zip(levels,levels[1:]))
assert psum<1
print("Exact totals:",dict(reflection_checks=checks,odd_plateaus=odd,even_singletons=even,
      spatial_pieces=spieces,nonunit_odd_branches=branchchecks,strict_outside_checks=outside,
      max_parameter_pieces=max(len(P) for P in list(P0.values())+list(P1.values()))))
print("MATCH")
