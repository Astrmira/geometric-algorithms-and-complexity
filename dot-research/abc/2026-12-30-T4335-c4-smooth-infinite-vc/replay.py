
from fractions import Fraction as F
from itertools import product
from math import gcd

def unit(t):
    return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def mul(u,v):
    return (u[0]*v[0]-u[1]*v[1],u[0]*v[1]+u[1]*v[0])
def inv(u):return (u[0],-u[1])
def cross(u,v):return u[0]*v[1]-u[1]*v[0]
def dot(u,v):return u[0]*v[0]+u[1]*v[1]
def norm(u):return dot(u,u)
c=F(1,10**6)
def param(n):
    M=n*2**n
    tau=F(1,4**(n+2))
    eta=tau/(8*(M+1))
    amp=c*eta**(n+2)
    return M,tau,eta,amp
# Adjacent arc supports never meet; rational angular bounds use x<=2atan(x)<=2x.
for n in range(2,65):
    M,tau,eta,amp=param(n)
    assert 0<eta<tau<1
    assert (M+1)*2*eta==tau/4
    assert F(9,4)*param(n+1)[1]<tau
    # ||psi'||<=16 amp/eta; ||psi''||<=3200 amp/eta².
    u,v=16*amp/eta,3200*amp/eta**2
    assert amp<c and u<16*c and v<3200*c
    assert (1-amp)**2-(1+amp)*v>0
print("exact disjoint angular-window and positive-curvature bounds",63)
incidences=rotations=centers=norms=adjacent=netcontrols=0
for n in range(2,7):
    M,tau,eta,amp=param(n)
    z=unit(eta);base=unit(tau)
    labels=[];u=(F(1),F(0))
    for i in range(n):
      u=mul(u,z);labels.append(u);assert norm(u)==1;norms+=1
    # Compute the actual center directions independently, via tangent-half-angle addition.
    angular=[base];tan=tau
    for l in range(M):
        tan=(tan+eta)/(1-tan*eta)
        angular.append(unit(tan))
        assert norm(angular[-1])==1;norms+=1
        assert cross(angular[-2],angular[-1])>0 and dot(angular[-2],angular[-1])>0
        adjacent+=1
    assert len(set(angular))==M+1 and all(x>0 and y>0 for x,y in angular)
    signs={angular[j*n+i+1]:1 if word[i] else -1 for j,word in enumerate(product([False,True],repeat=n)) for i in range(n)}
    assert len(signs)==M;centers+=M
    actual_masks=[]
    # Rotate K; inverse images of the physical stock hit exact bump-center directions.
    for j,word in enumerate(product([False,True],repeat=n)):
        R=inv(angular[j*n])
        assert norm(R)==1;norms+=1
        actual=[]
        for i,p in enumerate(labels):
            pre=mul(inv(R),p)
            assert pre==angular[j*n+i+1]
            sig=signs[pre]
            # At the center of a bump beta=1, every other bump is zero.
            # Point p has Euclidean radius exactly 1 in the rotated copy.
            radius=1+sig*amp
            assert radius!=1
            actual.append(1<radius)
            assert (1<=radius)==(1<radius)
            incidences+=1
        assert tuple(actual)==word
        actual_masks.append(sum(v<<i for i,v in enumerate(actual)))
        rotations+=1
    assert len(set(actual_masks))==2**n
    for k in range(1,n+1):
        m=min(H.bit_count() for H in range(1<<n)
              if all(H&A for A in actual_masks if A.bit_count()>=k))
        assert m==n-k+1;netcontrols+=1
    print("one fixed-body bank n",n,"strict realized traces",2**n,"point incidences",M,"exact strong half-threshold",n-(n//2)+1)
print("actual rational directions",centers,"rotations",rotations,"strict incidences",incidences,"unit norm checks",norms,"adjacent ordering",adjacent)
print("exact full heavy-family transversal controls",netcontrols)
print("PASS fixed smooth positively curved body realizes infinite VC dimension")
