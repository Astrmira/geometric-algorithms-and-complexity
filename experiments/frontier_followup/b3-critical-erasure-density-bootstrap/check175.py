from pathlib import Path
import sys
from fractions import Fraction as F
from math import comb,factorial,lcm,isqrt
exec(Path(sys.argv[1]).read_text().split('c=F(149,125)')[0])
Dfit=lambda r:sum(P[j]*lg(w[j]/(1+r**3*(w[j]-1)))[0] for j in (1,2,3))
Hfit=-p*lg(p)[0]-q*lg(q)[0]
c=F(7,4);r0=F(741,1000)
assert c*Dfit(F(0))>Hfit
print('fit',certify(F(0),r0,lambda u,v:c*Dfit(v)+I(u)-Hfit)[:2])
T=36;la=3*c;fact=[factorial(i) for i in range(T+2)]
tail=la**(T+1)/(fact[T+1]*(1-la/(T+2)))
def V(a,b):
 w=[1-q*a-p*b,q*a+p*b];x=[(1-b)/w[0]-1,b/w[1]-1]
 return [[comb(2,j)*w[0]**(2-j)*w[1]**j*(1+z*x[0]**(2-j)*x[1]**j) for j in range(3)] for z in [-1,q/p]]
def H(a,b):
 A,B=V(a,b);Q=10**9
 return sum(F(1+isqrt(Q*Q*(x*y).numerator//(x*y).denominator),Q) for x,y in zip(A,B))
def cut(a,b,th):
 VV=V(a,b);D=lcm(*(v.denominator for row in VV for v in row))*la.denominator
 P=[[[int(v*la*D)**k for k in range(T+1)] for v in row] for row in VV]
 S0=S1=S=0
 for n in range(T+1):
  C=D**(T-n)*fact[T]
  for i in range(n+1):
   for j in range(n-i+1):
    k=n-i-j;den=fact[i]*fact[j]*fact[k];assert C%den==0;Z=C//den
    A,B=[Z*r[0][i]*r[1][j]*r[2][k] for r in P];S+=A
    if 13*B*th.denominator >= (12*A+13*B)*th.numerator:S0+=A;S1+=B
 return F(S0,S),F(S1,S)*(1-tail)
a,b=p*(1-r0),p+q*r0
rows=[(1041,2000,13183,87593),(11,25,16667,91247),(97,200,12233,88317),(47,100,15238,92090),(99,200,10596,89658),(91,200,12824,93518),(1,2,8046,91776),(17,40,9351,95476),(93,200,5251,94617),(41,100,5824,97364),(83,200,4044,97605),(37,100,3857,98519),(73,200,3244,98681),(3,8,2931,98817),(19,50,2755,98893),(73,200,2727,98972),(67,200,2997,99163)]
for i,(u,v,A,B) in enumerate(rows):
 th,A,B=F(u,v),F(A,10**5),F(B,10**5);aa,bb=cut(a,b,th);assert aa<A<B<bb
 if not i:assert A<a<b<B
 a,b=A,B;print(i+1,th,a,b,'h<=',H(a,b))
assert H(a,b)<F(11,20) and F(961,1000)**2>q/p
assert 2*F(961,1000)*la/sum((la*(1-F(11,20)))**k/fact[k] for k in range(22))<F(24,25)
print('c=7/4 bootstrap contraction <.96')
