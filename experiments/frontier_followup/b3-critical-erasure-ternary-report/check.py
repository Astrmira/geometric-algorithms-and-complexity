from fractions import Fraction as F
from math import lcm, factorial
p,q=F(13,25),F(12,25);T=42
fac=[factorial(k) for k in range(T+2)]
assert sum(F(12)**k/fac[k] for k in range(31))>160000
tail=F(12)**43/(fac[43]*(1-F(12,44))*160000)
def typev(U,pairs):
 w=[q*a+p*b for a,b in zip(*U)]
 x=[b/wj-1 for b,wj in zip(U[1],w)]
 return [[(2-(i==j))*w[i]*w[j]*(1+z*x[i]*x[j]) for i,j in pairs] for z in [-1,q/p]]
def comps(n,d):
 if d==1:yield (n,)
 else:
  for i in range(n+1):
   for t in comps(n-i,d-1): yield (i,)+t
def masses(V,rare):
 D=lcm(*(v.denominator for r in V for v in r))
 P=[[[int(v*D)**k for k in range(T+1)] for v in r] for r in V]
 base=[(12**n)*D**(T-n) for n in range(T+1)]
 for n in range(T+1):
  for er in range(min(n,rare)+1):
   for h1 in comps(n-er,3):
    for h2 in comps(er,3) if len(V[0])==6 else [()]:
     h=h1+h2;d=1
     for k in h:d*=fac[k]
     C=base[n]*(fac[T]//d);z=[C,C]
     for u in range(2):
      for j,k in enumerate(h): z[u]*=P[u][j][k]
     if z[0] or z[1]:yield tuple(z)
def rnear(a):return F((a*10**12+F(1,2))//1,10**12)
a,b=F('.00021651'),F('.99994281')
V=typev([[1-a,a],[1-b,b]],[(0,0),(0,1),(1,1)])
U=[[0]*3 for i in range(2)]
for A,B in masses(V,0):
 C=12*A+13*B;j=0 if 260*B<=C else 1 if 260*B>=19*C else 2
 U[0][j]+=A;U[1][j]+=B
assert sum(U[0])==sum(U[1])
U=[[rnear(F(r[0],sum(r))),rnear(F(r[1],sum(r)))] for r in U]
for r in U:r.append(1-sum(r))
print('third stage lo, hi, gray:',U,flush=True)
V=typev(U,[(0,0),(0,1),(1,1),(0,2),(1,2),(2,2)])
assert max(12*sum(r[3:]) for r in V)<F(14,1000)
Q=10**14;M={};count=0
for A,B in masses(V,3):
 w=12*A+13*B;i=(Q*12*(B-A))//w
 M[i]=M.get(i,0)+w;count+=1
S=R=D=H=0
for i,w in sorted(M.items()):
 v=i*w;D+=2*(v*S-w*R);S+=w;R+=v;H+=max(0,v)
K=F(1,3)+F(H,Q*S)*F(D,Q*S*S)**2/2
error=10*(24*(tail+F(1,10**12))+tail+F(14,1000)**4/24+F(1,Q))
lo=K-error
assert lo>F('.55447434'),float(lo)
assert lo>=F(".5544743522")
print('profiles',count,'lower',int(lo*10**10)/10**10,flush=True)
