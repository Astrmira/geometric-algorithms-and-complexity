#!/usr/bin/env python3
"""Exact polynomial ideal and Euclidean Jordan chart metric controls."""
from fractions import Fraction as F
from itertools import combinations_with_replacement
import random,math
Z=(0,)*8;ONE=(1,)+(0,)*7
def add(x,y):return tuple(a+b for a,b in zip(x,y))
def sub(x,y):return tuple(a-b for a,b in zip(x,y))
def sc(x,c):return tuple(a*c for a in x)
def cj4(x):return (x[0],-x[1],-x[2],-x[3])
def qm(x,y):
 a,b,c,d=x;e,f,g,h=y
 return (a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e)
def conj(x):return (x[0],)+tuple(-a for a in x[1:])
def mul(x,y):
 a,b=x[:4],x[4:];c,d=y[:4],y[4:]
 return sub(qm(a,c),qm(cj4(d),b))+add(qm(d,a),qm(b,cj4(c)))
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def norm(x):return dot(x,x)
def basis(a):return [tuple(int(i==j) for i in range(8)) for j in range(a)]
def padd(A,B,c=1):
 R=A.copy()
 for k,v in B.items():
  R[k]=R.get(k,0)+c*v
  if not R[k]:del R[k]
 return R
def pmul(A,B):
 R={}
 for k,v in A.items():
  for l,w in B.items():
   t=tuple(sorted(k+l));R[t]=R.get(t,0)+v*w
 return {k:v for k,v in R.items() if v}
def polynomial_features(a):
 x=[{(i,):1} for i in range(a)]
 y=[{(a+i,):1} for i in range(a)]
 s={};t={}
 for X,Y in zip(x,y):
  s=padd(s,pmul(X,X));t=padd(t,pmul(Y,Y))
 z=[{} for _ in range(a)]
 E=basis(a)
 for i in range(a):
  for j in range(a):
   q=mul(E[i],conj(E[j]))
   for k in range(a):
    if q[k]:z[k]=padd(z[k],pmul(x[i],y[j]),q[k])
 return [{():1},*x,*y,s,t,*z]
def rankmodcols(C,p):
 B={}
 for col in C:
  v={k:x%p for k,x in col.items() if x%p}
  while v:
   k=min(v);c=v[k]
   if k not in B:
    inv=pow(c,-1,p);B[k]={j:w*inv%p for j,w in v.items()}
    break
   for j,w in B[k].items():
    x=(v.get(j,0)-c*w)%p
    if x:v[j]=x
    elif j in v:del v[j]
 return len(B)
def ideal_control(a):
 f=polynomial_features(a)
 C=[pmul(f[i],f[j]) for i,j in combinations_with_replacement(range(len(f)),2)]
 r=len(C)-(3+3*a)
 assert rankmodcols(C,1000000007)==r
 assert rankmodcols(C,1000000009)==r
 return len(C),r,len(C)-r
def bareiss(A):
 A=[row[:] for row in A];n=len(A);prev=1;sgn=1
 for k in range(n-1):
  if not A[k][k]:
   j=next((j for j in range(k+1,n) if A[j][k]),None)
   if j is None:return 0
   A[j],A[k]=A[k],A[j];sgn=-sgn
  p=A[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    z=A[i][j]*p-A[i][k]*A[k][j]
    assert z%prev==0;A[i][j]=z//prev
   A[i][k]=0
  prev=p
 return sgn*A[-1][-1]
def metric_control(a):
 R=random.Random(19199+a);E=basis(a);count=0
 cases=[(Z,Z),(ONE,Z),(Z,ONE),(ONE,ONE)]
 cases += [(tuple(R.randint(-4,4) if i<a else 0 for i in range(8)),tuple(R.randint(-4,4) if i<a else 0 for i in range(8))) for _ in range(50)]
 for x,y in cases:
  D=1+norm(x)+norm(y)
  # Direct metric numerator from derivatives of trace-one M/D.
  V=[(e,Z) for e in E]+[(Z,e) for e in E]
  G=[]
  for u,v in V:
   row=[]
   for uu,vv in V:
    d1,d2=2*dot(x,u),2*dot(y,v)
    e1,e2=2*dot(x,uu),2*dot(y,vv)
    duv=add(mul(u,conj(y)),mul(x,conj(v)))
    euv=add(mul(uu,conj(y)),mul(x,conj(vv)))
    val=d1*e1+d2*e2+2*(dot(u,uu)+dot(v,vv)+dot(duv,euv))-(d1+d2)*(e1+e2)
    row.append(val)
   G.append(row)
  # Independent block formula.
  T=[[dot(e,mul(mul(x,conj(f)),y))-2*dot(e,x)*dot(f,y) for f in E] for e in E]
  for i in range(a):
   for j in range(a):
    assert sum(T[k][i]*T[k][j] for k in range(a))==(norm(x)*norm(y) if i==j else 0)
    assert G[i][j]==(2*(1+norm(y)) if i==j else 0)
    assert G[a+i][a+j]==(2*(1+norm(x)) if i==j else 0)
    assert G[i][a+j]==G[a+j][i]==2*T[i][j]
    count+=5
  assert bareiss(G)==2**(2*a)*D**a
  count+=1
 return len(cases),count
def beta_min(p):
 # Integral of Beta(p,2p) density from 0 to 2/3, p integer.
 z=F(2,3);I=sum(F((-1)**j*math.comb(2*p-1,j),p+j)*z**(p+j) for j in range(2*p))
 beta=F(math.factorial(p-1)*math.factorial(2*p-1),math.factorial(3*p-1))
 return I/beta
def moment_control():
 # polynomials in t=1/Q, coefficients ascending.
 def add(A,B):
  return [sum(k) for k in __import__('itertools').zip_longest(A,B,fillvalue=F(0))]
 def scale(A,c):return [x*c for x in A]
 def mul(A,B):
  C=[F(0)]*(len(A)+len(B)-1)
  for i,a in enumerate(A):
   for j,b in enumerate(B):C[i+j]+=a*b
  return C
 S=[F(1,2),F(3,2)];P=[F(0),F(1)]
 E1=scale(S,F(4,9))
 E2=scale(add(scale(mul(S,S),20),scale(P,-8)),F(1,90))
 E3=scale(add(mul(mul(S,S),S),scale(mul(P,S),-1)),F(4,33))
 I=add(add(add([F(1)],scale(E1,-3)),scale(E2,3)),scale(E3,-1))
 assert I==[F(16,33),-F(443,330),F(14,11),-F(9,22)]
 der=[F(0)]*3+[4*I[0],5*I[1],6*I[2],7*I[3]]
 factor=mul([F(0),F(0),F(0),F(1,66)],[F(128),F(-443),F(504),F(-189)])
 assert der==factor
 assert beta_min(1)==F(8,9)
 assert beta_min(2)==F(232,243)
 assert beta_min(4)==F(58528,59049)
 return list(map(str,[beta_min(1),beta_min(2),beta_min(4)]))
if __name__=='__main__':
 for a in (1,2,4,8):print('CHECK',a,'ideal',ideal_control(a),'metric',metric_control(a))
 print('BETA_MIN',moment_control())
 print('PASS')
