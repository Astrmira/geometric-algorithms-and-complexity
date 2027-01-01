from fractions import Fraction as F
def circle(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(a,c):return tuple(x*c for x in a)
def conj(a):return (a[0],-a[1])
def cmul(a,b):return (a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0])
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def ray(p,q):
 r=mul(conj(cmul(p,q)),-1);B=mul(conj(add(add(p,q),r)),-4);K=mul(cmul(p,q),2)
 return r,B,K
P=[circle(t) for t in [F(5,6),F(9,2),F(-2),F(-2,3)]]
print(P)
for (i,j),(k,l) in [[(0,1),(2,3)],[(0,3),(1,2)]]:
 r,B,D=ray(P[i],P[j]);s,C,E=ray(P[k],P[l])
 t=cross(sub(C,B),E)/cross(D,E);u=cross(sub(C,B),D)/cross(D,E)
 print(i,j,k,l,t,u,add(B,mul(D,t)))
 assert add(B,mul(D,t))==add(C,mul(E,u)) and t>0 and u>0
