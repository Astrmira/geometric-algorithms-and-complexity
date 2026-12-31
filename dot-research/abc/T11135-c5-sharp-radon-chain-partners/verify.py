
from fractions import Fraction as F
from itertools import combinations as C
from random import Random
from math import gcd
import json,sys
D=10**8
A=[(D,0,0),(-3*D//5,4*D//5,0),(-3*D//5,-4*D//5,0)]
CASES=[(5,'P4'),(6,'P4'),(6,'C4'),(7,'P4'),(8,'P4'),(9,'P4'),(13,'P4'),(17,'P4')]
def det(M):
 M=[list(r)for r in M];n=len(M);s=1;d=1
 for i in range(n-1):
  j=next((j for j in range(i,n)if M[j][i]),None)
  if j is None:return 0
  if i!=j:M[i],M[j]=M[j],M[i];s=-s
  a=M[i][i]
  for j in range(i+1,n):
   for k in range(i+1,n):
    v=M[j][k]*a-M[j][i]*M[i][k];assert v%d==0;M[j][k]=v//d
  d=a
 return s*M[-1][-1]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det2(a,b):return a[0]*b[1]-a[1]*b[0]
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def base_lift(P):
 H=[dot(p,p)for p in P];n=len(P)
 d4={J:det([(1,*P[i])for i in J])for J in C(range(n),4)}
 d5={J:sum((-1)**k*d4[J[:k]+J[k+1:]]*H[i]for k,i in enumerate(J))for J in C(range(n),5)}
 return d4,d5
def gen(m,kind):
 # Actual physical points P_i/D. The fixed A stereographically lifts to a
 # triangle on the first coordinate circle of S^3. Outside sites are small
 # rational perturbations of (0,0,t), with specified quotient circle direction.
 t=[F(1),F(3),F(-3),F(-2,3),F(0)if kind=='P4'else F(-1,2)]
 for j in range(m-5):
  u=F(1,100+2*j);t.append((1+u)/(1-u))
 R=Random(20261231+100*m+(kind=='C4'))
 for attempts in range(100):
  P=A+[(R.randint(-3000,3000),R.randint(-3000,3000),round(s*D)+R.randint(-3000,3000))for s in t]
  d4,d5=base_lift(P)
  if all(d4.values())and all(d5.values()):return P,d4,d5,attempts+1
 raise AssertionError("GP generation")
def unit(P):
 return [tuple(F(x,d)for x in (*[2*D*z for z in p],dot(p,p)-D*D))for p in P for d in [dot(p,p)+D*D]]
def pair_ball(P,U,a,b):
 x,y=U[a][:2],U[b][:2];z=U[3-a-b][:2] # A labels 0,1,2
 w=sub(y,x);normal=(-w[1],w[0]);constant=-dot(normal,x)
 if dot(normal,z)+constant<0:normal=tuple(-v for v in normal);constant=-constant
 pw=[dot(normal,u[:2])+constant for u in U]
 q=min([constant]+[v for i,v in enumerate(pw)if i not in (a,b)])/2
 assert q>0 and pw[a]==pw[b]==0
 c0=constant-q;assert c0>0
 center=(-normal[0]/c0,-normal[1]/c0,F(0));r2=dot(center,center)-1
 assert r2>0
 vals=[sum((F(z,D)-c)**2 for z,c in zip(p,center))-r2 for p in P]
 assert all(v and (v<0)==(i in (a,b))for i,v in enumerate(vals))
 return dict(pair=[a,b],center=list(map(str,center)),radius_squared=str(r2),min_abs_power=str(min(map(abs,vals))))
def verify(P,d4,d5,m,kind):
 n=m+3;U=unit(P);assert len(P)==n and len(set(map(tuple,P)))==n
 assert all(dot(u,u)==1 for u in U)
 assert U[0]==(F(1),F(0),F(0),F(0)) and U[1]==(F(-3,5),F(4,5),F(0),F(0))and U[2]==(F(-3,5),F(-4,5),F(0),F(0))
 # Strict first-plane triangle enclosure proves all three A edges exposed.
 slack=[]
 for x,y,z,w in U[3:]:
  l0=(5*x+3)/8;l1=(1-l0+F(5,4)*y)/2;l2=1-l0-l1
  assert min(l0,l1,l2)>0;slack.extend([l0,l1,l2])
 q=[u[2:]for u in U]
 assert all(det2(q[i],q[j]) for i,j in C(range(3,n),2))
 partners=[]
 for B in C(range(3,n),3):
  x,y,z=[q[i]for i in B];c=[det2(y,z),det2(z,x),det2(x,y)];assert all(c)
  inside=all(v>0 for v in c)or all(v<0 for v in c)
  # Independent original physical norm-lift Radon sign comparison.
  X=(0,1,2)+B;l=[(-1)**k*d5[X[:k]+X[k+1:]]for k in range(6)]
  radon=(all(v>0 for v in l[:3])and all(v<0 for v in l[3:]))or(all(v<0 for v in l[:3])and all(v>0 for v in l[3:]))
  assert inside==radon
  if inside:partners.append(B)
 assert len(partners)==3*m-10 and not set.intersection(*(set(B)for B in partners))
 par=set(partners);deg={i:sum(i in B for B in partners)for i in range(3,n)}
 # The actual complete row has 0 or 2 on each four-set.
 assert all(sum(B in par for B in C(Q,3))in (0,2)for Q in C(range(3,n),4))
 E=[(i,j)for i,j in C(range(4,n),2)if (3,i,j)in par]
 want=[(4,6),(5,6),(5,7)]if kind=='P4'else [(4,6),(4,7),(5,6),(5,7)]
 assert E==want
 if kind=='P4':assert min(deg.values())==3
 else:assert set(deg.values())=={4}
 balls=[pair_ball(P,U,a,b)for a,b in C(range(3),2)]
 return dict(m=m,kind=kind,P=P,GP4=len(d4),GP5=len(d5),projection_pair_checks=m*(m-1)//2,radon_checks=m*(m-1)*(m-2)//6,parity_checks=m*(m-1)*(m-2)*(m-3)//24,partners=partners,weight=len(partners),base_edges=E,partner_degrees=deg,min_triangle_barycentric=str(min(slack)),ordinary_pair_balls=balls)
results=[]
for m,kind in CASES:
 P,d4,d5,attempts=gen(m,kind);r=verify(P,d4,d5,m,kind);r['attempts']=attempts;results.append(r)
 print('SHARP',m,kind,r['weight'],'degree',min(r['partner_degrees'].values()),'GP',r['GP4'],r['GP5'],'attempts',attempts,flush=True)
print('RAW',json.dumps(dict(D=D,cases=results),separators=(',',':')))
