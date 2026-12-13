from fractions import Fraction as F
from math import factorial,comb
from itertools import product
p=F(13,25);q=1-p
f=[F(0),1/p,F(25,169),F(3925,2197)]
D=[[F(comb(2,k))*p**k*q**(2-k)*f[u+k] for k in range(3)] for u in range(2)]
assert all(sum(z)==1 for z in D)
T=50
W={}
def add(w,x):
 if w:W[x]=W.get(x,F(0))+w
for t in range(T+1):
 z=F(12**t,factorial(t))
 add(z*p*(1-(1-D[1][0])**t),q/p)
 for k in range(t+1):
  a=z*comb(t,k)*q*D[0][1]**k*D[0][2]**(t-k)
  b=z*comb(t,k)*p*D[1][1]**k*D[1][2]**(t-k)
  if a+b:add(a+b,(b/(a+b)-p)/p)
S=sum(W.values());assert sum(x*w for x,w in W.items())==0
U=sum(x*w for x,w in W.items() if x>0)/S
P=F(0);Q=F(0);G=F(0)
for x,w in sorted(W.items()):
 G+=2*w*(x*P-Q)
 P+=w;Q+=x*w
G/=S*S
K=F(1,3)+U*G*G/2
tail=F(12**(T+1),factorial(T+1))/(1-F(12,T+2))
assert U>0 and K+10*tail<F(25993,46875)
def bound(x,scale=10**8):
 a=(x*scale)//1
 return (str(F(a,scale)),str(F(a+1,scale)))
def dec(a):
 z=(a*10**8)//1
 return str(z//10**8)+'.'+str(z%10**8).zfill(8)
lo=K-10*tail;hi=K+10*tail+F(1,10**8)
print('kappa_local(4) in ['+dec(lo)+', '+dec(hi)+']; certified series tail < '+str(float(10*tail)))
print('positive posterior mean ~',dec(U),'Gini ~',dec(G),'state values',len(W))
# Exact order gap identity on three discrete laws; no continuity assumption.
for W0 in [{F(-1):F(1,3),F(0):F(1,3),F(1):F(1,3)},
 {F(-1):F(2,5),F(1,2):F(3,5)},{F(-2):F(1,5),F(0):F(1,5),F(1):F(1,5),F(2):F(2,5)}]:
 d=sum(w*v*abs(x-y) for x,w in W0.items() for y,v in W0.items())
 g=F(0)
 for v in product(W0,repeat=4):
  a,b,c,e=sorted(v);g+=W0[v[0]]*W0[v[1]]*W0[v[2]]*W0[v[3]]*(c-a)*(e-b)
 assert g==F(3,2)*d*d
