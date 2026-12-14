from fractions import Fraction as F
from math import comb,factorial
p=F(13,25);q=1-p;T=42
assert sum(F(1199,100)**k/factorial(k) for k in range(31))>160000
def evaluate(a,b,lam,want):
 m=q*a+p*b;wm=[1-m,m];xs=[(1-b)/(1-m)-1,b/m-1];zs=[-F(1),q/p]
 V=[[F(comb(2,k))*wm[1]**k*wm[0]**(2-k)*(1+z*xs[1]**k*xs[0]**(2-k)) for k in range(3)] for z in zs]
 assert all(sum(x)==1 for x in V) and F('11.99')<=lam<=12
 P=[[[v**k for k in range(T+1)] for v in row] for row in V]
 S=F(0);x0=x1=F(0); TV=F(0); M={}
 for n in range(T+1):
  base=lam**n/factorial(n);S+=base
  for j in range(n+1):
   B=base*comb(n,j);aa=B*P[0][0][j];bb=B*P[1][0][j]
   for k in range(n-j+1):
    l=n-j-k;f=comb(n-j,k)
    A=f*aa*P[0][1][k]*P[0][2][l];B=f*bb*P[1][1][k]*P[1][2][l]
    if want=='cut' and 3*p*B>=q*A:x0+=A;x1+=B
    if want=='tv':TV+=abs(B-A)
    if want=='k':
     A*=q;B*=p;C=A+B
     if C:
      x=(B/C-p)/p;M[x]=M.get(x,F(0))+C
 tail=lam**(T+1)/(factorial(T+1)*(1-lam/(T+2))*160000)
 if want=='cut':return x0/S,(x1/S)*(1-tail)
 if want=='tv':return TV/(2*S)+2*tail
 assert sum(M.values())==S and sum(x*w for x,w in M.items())==0
 G=SA=SB=U=F(0)
 for x,w in sorted(M.items()):
  v=x*w;G+=2*(v*SA-w*SB);SA+=w;SB+=v
  if x>0:U+=v
 G/=S*S;U/=S
 V0=F(1,3)+U*G*G/2
 return V0-10*tail,V0+10*tail
a,b=F('.02392'),F('.97792')
for a1,b1 in [(F('.00122705'),F('.99945914')),(F('.00021651'),F('.99994281')),(F('.00016252'),F('.99994578'))]:
 x,y=evaluate(a,b,F(12),'cut')
 assert x<a1<b1<y,(float(x),float(y))
 a,b=a1,b1
 print('verified asymmetric child',a,b,flush=True)
l,u=evaluate(a,b,F(12),'k')
assert l>F('.55447357'),float(l)
print('depth4 lower',int(l*10**10)/10**10,flush=True)
s=F(1)
for S in [F('.99981125'),F('.99981069')]:
 x=evaluate(F(0),F(1),12*s*s,'tv')
 assert x<S,(float(x),S)
 s=S;print('verified erasure domination retain ≤',s,flush=True)
l,u=evaluate(F(0),F(1),12*s*s,'k')
assert u<F('.55447540'),float(u)
print('depth3 upper',(int(u*10**10)+1)/10**10,flush=True)
