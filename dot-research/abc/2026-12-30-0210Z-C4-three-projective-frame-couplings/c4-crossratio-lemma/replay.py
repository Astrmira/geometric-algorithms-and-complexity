
from fractions import Fraction as F
from itertools import combinations as Cmb,permutations
import random,json,math
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def norm2(a):return sum(x*x for x in a)
def directions(P):return [sub(P[j],P[i]) for i,j in Cmb(range(len(P)),2)]
def order(D):
 vals=[F(y,x) for x,y in D];assert all(x>0 for x,y in D)
 assert len(set(vals))==len(vals)
 return sorted(range(len(D)),key=lambda j:vals[j])
def sin2(D,i,j):return F(det(D[i],D[j])**2,norm2(D[i])*norm2(D[j]))
P=[(16,40),(117,52),(207,-65),(319,-68),(418,-131)]
Q=[(17,35),(120,68),(213,-90),(333,-84),(404,-137)]
X,Y=directions(P),directions(Q);assert order(X)==order(Y)==[4,9,6,5,1,3,2,8,7,0]
assert len(set(P))==len(set(Q))==5
for i,j,k in Cmb(range(5),3):
 assert det(sub(P[j],P[i]),sub(P[k],P[i]))*det(sub(Q[j],Q[i]),sub(Q[k],Q[i]))>0
U=((2,3),(5,6));V=((2,5),(3,6))
A=[sin2(X,*e) for e in U]+[sin2(Y,*e) for e in V]
B=[sin2(X,*e) for e in V]+[sin2(Y,*e) for e in U]
assert all(a>b for a,b in zip(sorted(A),sorted(B)))
print("Independent actual banks same complete direction order, opposite matched cross products:")
print("A",list(map(str,sorted(A))))
print("B",list(map(str,sorted(B))))
print("strict squared-sine dominance differences",list(map(str,[a-b for a,b in zip(sorted(A),sorted(B))])))
assert math.prod(A)>math.prod(B)
# Every individual frame is actual straight-line geometry, so all within-frame
# triangle sine-law cycles hold, not just the finite checked cycles.
rng=random.Random(20261230);checks=0;zeros=0;negative=0
for bank in range(80):
 while True:
    D=[(rng.randint(-40,40),rng.randint(-40,40)) for _ in range(12)]
    if all(any(v) for v in D):break
 # Deliberate parallel pairs, positive/negative image determinants.
 D[1]=tuple(2*x for x in D[0]);D[3]=tuple(-3*x for x in D[2])
 while True:
    a,b,c,d=(rng.randint(-20,20) for _ in range(4))
    if a*d-b*c:break
 if a*d-b*c<0:negative+=1
 E=[(a*x+b*y,c*x+d*y) for x,y in D]
 Z={e:det(D[e[0]],D[e[1]])**2 for e in Cmb(range(12),2)}
 W={e:det(E[e[0]],E[e[1]])**2 for e in Z}
 for i,j,k,l in Cmb(range(12),4):
    M=[((i,j),(k,l)),((i,k),(j,l)),((i,l),(j,k))]
    for U,V in Cmb(M,2):
       A=math.prod(Z[e] for e in U)*math.prod(W[e] for e in V)
       B=math.prod(Z[e] for e in V)*math.prod(W[e] for e in U)
       assert A==B
       checks+=1;zeros+=A==0
print("actual linear banks",80,"negative-determinant maps",negative,"exact cross-match identities",checks,"zero-product cases",zeros)

