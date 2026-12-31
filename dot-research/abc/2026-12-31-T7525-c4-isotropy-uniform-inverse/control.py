from fractions import Fraction as F
from itertools import combinations
# Use rational r so q=(r+r^-1)/2, k=(r-r^-1)/2 are exactly rational.
# Set epsilon=d(2k+d), so sqrt(k²+epsilon)=k+d exactly without numerical roots.
def cot(x,y):return (1+x*y)/(x-y)
banks=0;tests=0;at_iso=0;minreg=0;maxreg=0
for r in [F(1),F(10**9+1,10**9),F(1001,1000),F(17,16),F(2),F(19),F(10**5)]:
 q=(r+1/r)/2;k=(r-1/r)/2;T=2*q
 assert q*q-k*k==1
 for d in [F(0),F(1,10**15),F(1,10**9),F(1,10**4),F(1,3),F(3),F(10**3)]:
  eps=d*(2*k+d);assert (k+d)**2==k*k+eps
  for m in [4,6,9,18]:
   x=[F(i-m//2,7) for i in range(m)]; y=[q*j-(k+d) for j in x];z=[T*j-Y for j,Y in zip(x,y)]
   assert 0 in x and all(all(V[i]<V[i+1] for i in range(m-1)) for V in (x,y,z))
   for i,j in combinations(range(m),2):
    w=x[i]-x[j];c=(y[i]-y[j])/w;b=c*x[i]-y[i]
    assert (c-q)**2+b*b-k*k==eps
    assert cot(y[i],y[j])+cot(z[i],z[j])-T*cot(x[i],x[j])==T*eps/(c*(T-c)*w)
    tests+=1
   assert max(abs(Y-(q*j-k)) for j,Y in zip(x,y))==d
   assert abs(y[x.index(0)])-k==d
   if k:
    Y=[(v-q*h)/k for v,h in zip(y,x)]
    for i,j in combinations(range(m),2):
     C=(Y[i]-Y[j])/(x[i]-x[j]);B=C*x[i]-Y[i]
     assert C*C+B*B-1==eps/(k*k)
   banks+=1;at_iso+=k==0;minreg+=bool(k and 0<eps<k*k/1000);maxreg+=bool(k and eps>1000*k*k)
print('true ordered ray banks',banks,'literal rational pair identities',tests,'exact isotropic banks',at_iso,'deep linear regime',minreg,'deep square-root regime',maxreg)
