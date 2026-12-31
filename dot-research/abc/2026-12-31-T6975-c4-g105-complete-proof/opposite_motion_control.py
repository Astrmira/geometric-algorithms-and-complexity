
from fractions import Fraction as F
from itertools import combinations as C
def cmul(a,b):return a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]
def conj(a):return a[0],-a[1]
def scale(a,x):return a[0]*x,a[1]*x
def norm(a):return sum(x*x for x in a)
def det(a,b):return a[0]*b[1]-a[1]*b[0]
P=[(0,0),(1,0),(2,1),(3,-2),(5,8),(7,4),(9,1),(10,-3)]
V=[(P[j][0]-P[i][0],P[j][1]-P[i][1]) for i,j in C(range(8),2)]
count=ties=0
for cut in V:
 for v0 in V:
   v=scale(v0,-1) if det(cut,v0)<0 else v0
   for r in [F(3,2),F(2),F(5),F(13,3)]:
     U=[]
     for t in [1/r,r]:
       W=lambda a:(a[0],t*a[1]);a,b=W(cut),W(v)
       delta=cmul(b,conj(v));assert delta[0]>0
       # Corrected chart relative angular difference + physical cut motion.
       lhs=cmul(cmul(cmul(b,conj(a)),conj(cmul(v,conj(cut)))),cmul(a,conj(cut)))
       rhs=scale(delta,norm(a)*norm(cut));assert lhs==rhs
       assert delta[1]==(t-1)*v[0]*v[1]
       U.append(delta[1]);count+=1
     assert U[0]*U[1]<=0
     ties+=U[0]==0
print('literal angle-phase composition identities',count,'zero rotation pairs',ties,'opposite sign pairs',count//2)
