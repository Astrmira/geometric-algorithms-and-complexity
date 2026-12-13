from fractions import Fraction as F
from math import comb,factorial
p=F(13,25);q=1-p
T=50;lam=F(12)
tail=lam**(T+1)/factorial(T+1)/(1-lam/(T+2))
def evaluate(r):
 z=[-F(1),q/p]
 V=[[F(comb(2,k))*p**k*q**(2-k)*(1+z[u]*r*r*(q/p)**k*(-1)**(2-k)) for k in range(3)] for u in (0,1)]
 assert all(sum(x)==1 for x in V)
 ps=[[[v**k for k in range(T+1)] for v in vs] for vs in V]
 W={}
 for n in range(T+1):
  f=lam**n/factorial(n)
  for j in range(n+1):
   jf=f*comb(n,j)
   aj=q*jf*ps[0][0][j];bj=p*jf*ps[1][0][j]
   for k in range(n-j+1):
    l=n-j-k;w=comb(n-j,k)
    a=aj*w*ps[0][1][k]*ps[0][2][l]; b=bj*w*ps[1][1][k]*ps[1][2][l]
    if a+b:
     x=(b/(a+b)-p)/p
     W[x]=W.get(x,F(0))+a+b
 order=sorted(W.items());S=sum(W.values());assert sum(x*w for x,w in order)==0
 # In the sorted Gini sum, w*x is formed first to preserve cancellations.
 cum=cumx=gini=U=F(0)
 for x,w in order:
  y=w*x;gini+=2*(y*cum-w*cumx);cum+=w;cumx+=y
  if x>0:U+=y
 gini/=S*S;U/=S
 lim=p*S;M=F(0)
 for x,w in reversed(order):
  piece=min(lim,w);M+=x*piece;lim-=piece
  if not lim:break
 return M*(1-tail)/(q*S),F(1,3)+U*gini*gini/2-10*tail
for i,r,lower,next_r in ((1,F('.954'),F('.55415073'),F('.9983')),
                          (2,F('.9983'),F('.55446410'),F('.99975')),
                          (3,F('.99975'),F('.55447220'),None)):
 rho,val=evaluate(r)
 assert val>lower,(i,float(val))
 if next_r:assert rho>next_r,(i,float(rho))
 print('R',i,'input',r,'kappa >',int(val*10**9)/10**9,'rounded balanced correlation',int(rho*10**9)/10**9, flush=True)
