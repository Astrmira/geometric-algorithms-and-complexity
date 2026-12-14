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
def project(U,L):
 vl=[F(0)]+L;Mf=[]
 for j,l in enumerate(L,1):
  l0=vl[j-1];h=l-l0
  cols=[h.denominator*l0.denominator,h.numerator*l0.denominator,l0.numerator*h.denominator]
  if j<len(L):
   l1=L[j];h1=l1-l
   cols+=[h1.denominator*l1.denominator,h1.numerator*l1.denominator,l1.numerator*h1.denominator]
  Mf.append(cols)
 M=[0]*len(L);n=0
 for a,b in cells(U):
  n+=1
  for j,c in enumerate(Mf):
   z=(c[0]*b-c[2]*(a+4))//c[1]
   if z<=0:continue
   z=min(z,(c[5]*a-c[3]*(b+4))//c[4]) if len(c)==6 else min(z,a)
   if z>0:M[j]+=z
 A=[m//l.denominator*l.denominator for m,l in zip(M,L)]
 B=[m*l.numerator//l.denominator for m,l in zip(A,L)]
 assert sum(A)<=Q and sum(B)<=Q
 print('mixed',[(str(l),a,b) for l,a,b in zip(L,A,B)],'profiles',n,flush=True)
 return [[Q-sum(A),0,*A],[0,Q-sum(B),*B]]
def kbound(U):
 G=10**14;S0=S1=0;M={};n=0
 def reg(a,b):
  nonlocal S0,S1,n
  S0+=a;S1+=b;n+=1;w=12*a+13*b
  if w:
   v=12*(b-a)*G//w
   M[v]=M.get(v,0)+w
 for a,b in cells(U):reg(a,b)
 assert S0<=Q and S1<=Q
 reg(Q-S0,0);reg(0,Q-S1)
 assert S0==S1==Q
 S=R=D=H=0
 for v,w in sorted(M.items()):
  t=v*w;D+=2*(t*S-w*R);S+=w;R+=t;H+=max(0,t)
 return F(1,3)+F(H,G*S)*F(D,G*S*S)**2/2+F(10,G),n
U=project([[Q,0],[0,Q]],[F(3,500),F(1)])
U=project(U,[F(1,250),F(1,10),F(1)])
k,n=kbound(U)
assert k<F('.5544752524'),float(k)
print('profiles',n,'upper ceil',-int(-k*10**10//1)/10**10,flush=True)
