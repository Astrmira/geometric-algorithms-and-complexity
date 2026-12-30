from fractions import Fraction as F
from random import Random
from itertools import combinations
from math import atan,pi
from parameter_box import impossible,thresholds,choose,angle_bounds
rng=Random(20261230);RL=F(15811,5000);RH=F(8101,2500)

def stock(A,B,C,m):
    return [m,[C*x+B for x in m],[A*x-B for x in m]]
def aa(S):return [[.5+atan(float(x))/pi for x in f] for f in S]
def boxes(S,i,j,h=F(1,100)):
    return [[[str(S[f][e]-h),str(S[f][e]+h)] for f in range(3)] for e in (i,j)]

m=[F(-1),F(2)];S=stock(F(7,4),F(1,4),F(7,4),m);B=boxes(S,0,1)
assert impossible(RL,RH,B);T=thresholds(RL,RH,B);assert F(7,4)**2-F(1,4)**2==3
print('literal nonreciprocal determinant=3 at valid trace7/2 exact box PASS',flush=True)

bank=[];count=0
for _ in range(40):
    A=F(rng.randrange(150,201),100);C=F(7,2)-A;B=F(rng.randrange(-60,61),100);assert A*C-B*B>1
    m=[F(x,50) for x in rng.sample(range(-110,111),6)]
    S=stock(A,B,C,m);assert all(S[1][i]+S[2][i]==F(7,2)*x for i,x in enumerate(m))
    z=choose(aa(S),-1,RL,RH);assert z
    score,i,j,B,T=z
    for k,f,L,U in T:
        lo,hi=angle_bounds(S[f][(i,j)[k]]);assert L<lo<=hi<U
    bank.append((i,j,B,T));count+=1
print('actual affine but nonreciprocal banks passing trace identity',count,'exact exclusions PASS',flush=True)

physical=probes=checks=0
for r in (RL,F(16,5),RH):
    for _ in range(12):
        t=F(rng.randrange(-8,9),10);co=(1-t*t)/(1+t*t);si=2*t/(1+t*t)
        A=r*co*co+si*si/r;C=r*si*si+co*co/r;B=(r-1/r)*co*si;assert A*C-B*B==1
        m=[F(x,50) for x in rng.sample(range(-110,111),6)];S=stock(A,B,C,m)
        for i,j in combinations(range(6),2):
            for h in (F(1,100),F(1,1000)):
                assert not impossible(RL,RH,boxes(S,i,j,h));probes+=1
        assert choose(aa(S),-1,RL,RH,margins=(.01,.002,.0005)) is None
        for i,j,BX,T in bank:
            assert any((angle_bounds(S[f][(i,j)[k]])[1]<=L or angle_bounds(S[f][(i,j)[k]])[0]>=U) for k,f,L,U in T)
            checks+=1
        physical+=1
print('actual reciprocal rational banks',physical,'all true slope box negative controls',probes,'exact physical branch covers',checks,'PASS',flush=True)
