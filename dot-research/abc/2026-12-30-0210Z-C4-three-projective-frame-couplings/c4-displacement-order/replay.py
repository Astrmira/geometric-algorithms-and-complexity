
from fractions import Fraction as F
from itertools import combinations as Cmb
import random
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def sub(a,b):return (a[0]-b[0],a[1]-b[1])
def sg(z):return (z>0)-(z<0)
def directions(P):return [sub(P[j],P[i]) for i,j in Cmb(range(len(P)),2)]
def slopes(D):return [F(y,x) for x,y in D]
def order(D):
 m=slopes(D);assert len(set(m))==len(m)
 return sorted(range(len(D)),key=lambda i:m[i])
def check_actual(D,E):
 # Directed angle differences h_i=arg(E_i)-arg(D_i) are in (-pi,pi).
 # Common strict projection order and the common vertical cut imply
 # |h_i-h_j|<pi. Hence exact determinant signs of the following rotation
 # vectors compare h_i,h_j, with no transcendental evaluations.
 assert all(a[0]>0 and b[0]>0 for a,b in zip(D,E))
 o=order(D);assert o==order(E)
 Z=[(dot(a,b),det(a,b)) for a,b in zip(D,E)]
 H=[sg(Z[i][1]) for i in o]
 C={(i,j):sg(det(Z[j],Z[i])) for i in range(len(D)) for j in range(len(D))}
 return o,H,C
P=[(6,90),(117,155),(207,148),(305,198),(414,81)]
Q=[(3,95),(109,178),(210,170),(310,209),(414,102)]
D,E=directions(P),directions(Q);o,H,C=check_actual(D,E)
assert o==[9,8,6,4,3,5,1,2,7,0]
for i,j,k in Cmb(range(5),3):
 assert det(sub(P[j],P[i]),sub(P[k],P[i]))*det(sub(Q[j],Q[i]),sub(Q[k],Q[i]))>0
a,b,c=9,8,3
assert o.index(a)<o.index(b)<o.index(c)
assert [H[o.index(i)] for i in (a,b,c)]==[1,-1,1]
x,y=slopes(D),slopes(E);assert [y[i]-x[i] for i in (a,b,c)]==[F(505,11336),F(-2,207),F(2185,55896)]
print('independent real 5-site stocks: same complete direction order but h signs + - +',a,b,c)
rng=random.Random(20261230);tr=qu=eq=zero=0;maps=0;scalars=0
for b in range(80):
 while True:
    D=[(rng.randint(1,22),rng.randint(-100,100)) for _ in range(18)]
    if len(set(slopes(D)))==len(D):break
 for flag in range(4):
    if flag==0:a,c,h=rng.randint(1,12),rng.randint(1,12),rng.randint(-12,12)
    elif flag==1:a=c=rng.randint(1,12);h=rng.randint(-12,12)
    elif flag==2:a=c=rng.randint(1,12);h=0;scalars+=1
    else:a=2;c=1;h=1 # map fixes slope=1; inject exact zero cases
    if flag==3:
       D=[p for p in D if F(p[1],p[0])!=1]+[(1,1)]
       assert len(set(slopes(D)))==len(D)
    E=[(a*x,h*x+c*y) for x,y in D]
    o,H,C=check_actual(D,E);m=len(D);maps+=1
    zero+=H.count(0)
    eq+=sum(C[i,j]==0 for i,j in Cmb(range(m),2))
    for i,j,k in Cmb(range(m),3):
       assert not (H[i]*H[j]<0 and H[i]==H[k])
       tr+=1
    for i,j,k,l in Cmb(o,4):
       # h_i and h_k cannot both dominate h_j and h_l, or vice versa.
       S=[C[i,j],C[i,l],C[k,j],C[k,l]]
       assert S!=[1]*4 and S!=[-1]*4
       qu+=1
print('exact actual frame controls',maps,'scalar conformal',scalars,'strict/weak sign triples',tr,'cyclic quadruples',qu,'zero h',zero,'equal h pair',eq)

