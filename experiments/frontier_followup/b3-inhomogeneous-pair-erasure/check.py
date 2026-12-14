from fractions import Fraction as R
from itertools import product
P=((0,1,2,3),(0,2,1,3),(0,3,1,2))
for r in range(1,7):
 w=lambda x,y:int(x==y)
 S=V=0
 for z in product(range(r),repeat=4):
  a=[w(z[i],z[j])*w(z[k],z[l]) for i,j,k,l in P];S+=sum(a);V+=max(a)
 assert R(S,3*r**4)==R(1,r*r)
 assert R(V,S)==1-R(2,3*r)
p=R(13,25);q=1-p
f=lambda a,b,c:1+R(a-p,p)*R(b-p,p)*R(c-p,p)
W=[[R(1),R(1,4),0],[R(1,4),R(1,2),R(3,4)],[0,R(3,4),R(2)]]
mu=sum(map(sum,W))/9
G=sum(sum(w)**2 for w in W)/27
assert sum(W[a][b]*W[a][c] for a,b,c in product(range(3),repeat=3))/27==G and G>=mu*mu
ret=tar=known=opt=0
for z in product(range(3),repeat=4):
 v=[W[z[i]][z[j]]*W[z[k]][z[l]] for i,j,k,l in P]
 jstar=max(range(3),key=lambda j:v[j]);opt+=v[jstar]/81
 for s in product((0,1),repeat=5):
  mass=p**sum(s)*q**(5-sum(s))/81
  r=[v[n]*f(s[0],s[i+1],s[j+1])*f(s[0],s[k+1],s[l+1]) for n,(i,j,k,l) in enumerate(P)]
  ret+=mass*sum(r)/3
  tar+=mass*r[jstar]
  known+=mass*max(r)
assert ret==mu*mu and tar==opt and known>=tar
print('six block star profiles; exact three-type intensity and plant weighted-star identities',mu,G,tar,known)
