from fractions import Fraction as F
from math import factorial
from itertools import combinations_with_replacement
Q=10**24
p,q=F(13,25),F(12,25)
S=sum(F(12)**k/factorial(k) for k in range(81))
I=1/(S+F(12)**81/factorial(81)/(1-F(12,82)))
assert 1/(S*I)-1 < F(1,Q)

def probs(U):
 U=[[F(x,Q) for x in row] for row in U]
 w=[q*a+p*b for a,b in zip(*U)];x=[b/a-1 for a,b in zip(w,U[1])]
 pairs=[(0,0),(0,1),(1,1)]+[(i,j) for j in range(2,len(w)) for i in range(j+1)]
 P=[[(2-(i==j))*w[i]*w[j]*(1+z*x[i]*x[j]) for i,j in pairs] for z in [-1,q/p]]
 assert all(sum(row)==1 and min(row)>=0 for row in P)
 return P
def tuples(N,d):
 for i in range(N+1):
  for t in combinations_with_replacement(range(d),i):
   yield tuple(t.count(j) for j in range(d))
def make(P,T,E):
 B=[[[ (12*v)**k/factorial(k) for k in range(T+1)] for v in row] for row in P];R=[]
 for tup in tuples(T,len(P[0])):
  ab=[]
  for u in range(2):
   z=E
   for j,k in enumerate(tup):z*=B[u][j][k]
   ab.append((Q*z.numerator)//z.denominator)
  if any(ab):R.append(tuple(ab))
 return R
def cells(U):
 P=probs(U);A=make([r[:3] for r in P],42,I)
 if len(P[0])==3:
  yield from A;return
 assert all(max(r[3:])<=F(1,12) for r in P)
 B=make([r[3:] for r in P],4,F(1))
 for a,b in A:
  for c,d in B:
   x=a*c//Q;y=b*d//Q
   if x or y:yield x,y
from math import lcm,comb
T=42;fac=[factorial(k) for k in range(T+2)]
a,b=F('.00021651'),F('.99994281')
U0=[[1-a,a],[1-b,b]];w=[q*x+p*y for x,y in zip(*U0)];x=[y/a0-1 for a0,y in zip(w,U0[1])]
V=[[(2-(i==j))*w[i]*w[j]*(1+z*x[i]*x[j]) for i,j in [(0,0),(0,1),(1,1)]] for z in [-1,q/p]]
D=lcm(*(v.denominator for r in V for v in r))
P=[[[int(v*D)**k for k in range(T+1)] for v in r] for r in V]
U=[[0]*4 for _ in range(2)]
cuts=[F(1,200),F(3,20),F(19,20)]
for n in range(T+1):
 for i in range(n+1):
  for j in range(n-i+1):
   l=n-i-j; C=12**n*D**(T-n)*(fac[T]//(fac[i]*fac[j]*fac[l]))
   A,B=[C*r[0][i]*r[1][j]*r[2][l] for r in P]
   C=12*A+13*B
   if not C:continue
   bi=[0,2,3,1][sum(13*B*c.denominator>=C*c.numerator for c in cuts)]
   U[0][bi]+=A;U[1][bi]+=B
assert sum(U[0])==sum(U[1]);U=[[Q*r[j]//sum(r) for j in range(3)] for r in U]
for r in U:r.append(Q-sum(r))
print('stage channel low, high, weak, gray (units 10^-24):',U)
G=10**14;S0=S1=0;M={};n=0
def reg(a,b):
 global S0,S1,n
 S0+=a;S1+=b;n+=1;w=12*a+13*b
 if w:
  v=12*(b-a)*G//w
  M[v]=M.get(v,0)+w
for a,b in cells(U):reg(a,b)
assert S0<=Q and S1<=Q
reg(Q-S0,Q-S1)
assert S0==S1==Q
Y=R=D=H=0
for v,w in sorted(M.items()):
 t=v*w;D+=2*(t*Y-w*R);Y+=w;R+=t;H+=max(0,t)
k=F(1,3)+F(H,G*Y)*F(D,G*Y*Y)**2/2-F(10,G)
tau=F(12)**43/(fac[43]*(1-F(12,44))*160000)
assert S>160000
error=10*(24*(tau+F(3,Q))+F(4*comb(45,3)*comb(11,7),Q))
k-=error
assert k>F('.5544749503')
print('root retained',n,'kappa certified floor:',int(k*10**10)/10**10)
