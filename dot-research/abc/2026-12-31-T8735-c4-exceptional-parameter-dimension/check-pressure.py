# Exact outward-rounded transfer operator certificate; standard library only.

from fractions import Fraction as F
from math import floor
S=10**8
def floor_scaled(seed,rhs,factor,power):
 c=max(0,int(seed))
 while c**power*factor>rhs:c-=1
 while (c+1)**power*factor<=rhs:c+=1
 assert c**power*factor<=rhs<(c+1)**power*factor
 return c
def certify(a,b,G,N,upper,limit):
 rows=[];rhs=S**b*(2*G*G)**a
 for i in range(G+1):
  z=2*i-G;row=[]
  for j in range(1,N+1):
   den=3*j*G+z
   w=floor_scaled(S*(2*G*G/den**2)**(a/b),rhs,den**(2*a),b)
   Tden=2*den;plus=G*den+2*G*G;minus=G*den-2*G*G
   if upper:
    row.append((w+1,plus//Tden,minus//Tden))
   else:
    row.append((w,(plus+Tden-1)//Tden,(minus+Tden-1)//Tden))
  rows.append(row)
 tail=0
 if upper:
  rhs=S**b*(2*b)**b*2**a
  fac=(3*(2*a-b))**b*(3*N-1)**(2*a-b)
  seed=S*2*2**(a/b)/(3*(2*a/b-1))*(3*N-1)**(1-2*a/b)
  tail=floor_scaled(seed,rhs,fac,b)+1
 g=[S]*(G+1)
 for k in range(1,limit+1):
  if upper:
   extra=(tail*g[0]+S-1)//S
   g=[sum((w*(g[p]+g[m])+S-1)//S for w,p,m in row)+extra for row in rows]
   good=g[0]<S
  else:
   g=[sum(w*(g[p]+g[m])//S for w,p,m in row) for row in rows]
   good=g[-1]>S
  if k%10==0 or good:print(F(a,b),"upper",upper,"depth",k,"lo",g[-1],"hi",g[0],"tail",tail,flush=True)
  if good:break
 print("DONE",F(a,b),G,N,upper,k,good,g[0],g[-1],tail,flush=True)
 return good
assert certify(9,10,256,512,False,100)
assert certify(23,25,256,512,True,160)
