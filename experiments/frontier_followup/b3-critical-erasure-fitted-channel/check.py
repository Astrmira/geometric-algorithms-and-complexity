from fractions import Fraction as F
from itertools import product
p=F(13,25);q=1-p;r=F(477,500)
X={0:-r,1:r*q/p}
Xhard={0:F(-1),1:q/p}
M=[(0,1,2,3),(0,2,1,3),(0,3,1,2)]
E=F(0)
for z in product([0,1],repeat=5):
 c,*u=z
 def weights(X):return [X[c]*(X[u[a]]*X[u[b]]+X[u[d]]*X[u[e]]) for a,b,d,e in M]
 w=weights(X);v=weights(Xhard)
 assert {i for i,x in enumerate(w) if x==max(w)}=={i for i,x in enumerate(v) if x==max(v)}
 E+=p**sum(z)*q**(5-sum(z))*max(w)
K=(1+E)/3
assert K==F(1,3)+2*q**3*r**3
assert F('0.525')<K<F('0.526') and K>F(20611,46875)
print('32 exact fitted-code configurations; kappa_fit='+str(K)+' = '+str(float(K)))
