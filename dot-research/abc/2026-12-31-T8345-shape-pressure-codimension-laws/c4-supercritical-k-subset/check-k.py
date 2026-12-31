# Exact flat-grid shape and nonsingular high-dimensional lift controls.
from fractions import Fraction as F
from random import Random
rng=Random(20261231)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def norm2(a):return dot(a,a)
banks=checks=lifts=0
for k in range(2,7):
    for e in [7,8,9,10]:
        h=F(1,2**e)
        for bank in range(12):
            # k affinely independent reference points in the hyperplane y=0.
            z0=tuple(F(rng.randint(-3,3),20) for _ in range(k-1))+(F(0),)
            points=[z0]
            for j in range(k-1):
                z=list(z0);z[j]+=F(1,2);points.append(tuple(z))
            for side in [-1,1]:
                for j in range(3):
                    points.append(tuple(F(rng.randint(-6,6),10) for _ in range(k-1))+
                                  (side*(64+j*8)*h,))
            # Rational stereographic perturbation of unit normal e_k.
            t=tuple(F(rng.randint(-5,5),10*k)*h for _ in range(k-1))
            den=1+dot(t,t)
            N=tuple(2*x/den for x in t)+((1-dot(t,t))/den,)
            assert norm2(N)==1
            eunit=(F(0),)*(k-1)+(F(1),)
            assert norm2(sub(N,eunit))<=h*h
            c=tuple(sum(p[j] for p in points[:k])/k for j in range(k))
            def power(p):
                v=sub(p,c)
                return h*h*norm2(v)+(1-h*h)*dot(v,N)**2
            psel=[power(p) for p in points[:k]];pout=[power(p) for p in points[k:]]
            assert max(psel)<min(pout)
            rr=(max(psel)+min(pout))/2
            eta=(rr-max(psel))/10
            for i,p in enumerate(points):
                extra=tuple(F(rng.randint(-5,5),10) for _ in range(2))
                assert (power(p)<rr)==(i<k)
                assert (power(p)+eta*norm2(extra)<rr)==(i<k)
                checks+=1
            banks+=1;lifts+=1
print("Rational k-subset flat shape banks:",banks,"strict projected and lifted signs each:",checks)
print("Positive SPD extra-coordinate lifts:",lifts)
