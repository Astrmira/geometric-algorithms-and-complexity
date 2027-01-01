#!/usr/bin/env python3
"""Exact real/complex/quaternion/octonion ordinary pair spheres.
Native default emits frozen raw integer data; verify mode reads it.
"""
from fractions import Fraction as F
from itertools import combinations
import random,json,sys
Z=(0,)*8;ONE=(1,)+(0,)*7
PRIMES=(1000000007,1000000009)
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
def pcoords(x,y,a):
 D=1+norm(x)
 return [F(2-D,2*D)]+[F(t,D) for z in (conj(x),conj(y),mul(x,conj(y))) for t in z[:a]]
def feature(x,y,a):
 D=1+norm(x)
 # 4D multiplied homogeneous norm-lift row, entirely integer.
 return [4*D,2*(2-D)]+[4*t for z in (conj(x),conj(y),mul(x,conj(y))) for t in z[:a]]+[D+4*norm(y)]
def rankmod(A,p):
 A=[[x%p for x in row] for row in A];h=len(A);r=0
 for j in range(len(A[0])):
  k=next((k for k in range(r,h) if A[k][j]),None)
  if k is None:continue
  A[r],A[k]=A[k],A[r];A[r]=[x*pow(A[r][j],-1,p)%p for x in A[r]]
  for k in range(r+1,h):
   if A[k][j]:
    z=A[k][j];A[k]=[(x-z*y)%p for x,y in zip(A[k],A[r])]
  r+=1
  if r==h:break
 return r
def slope(p,q):
 x,y=p;u,v=q;dx=sub(u,x);dy=sub(v,y)
 eta=norm(dx);assert eta
 M=mul(dy,conj(dx));B=sub(sc(y,eta),mul(M,x))
 assert mul(M,dx)==sc(dy,eta)
 return eta,M,B
def center(eta,M,B,a):
 e2=eta*eta
 C=[F(norm(M)-norm(B),2*e2)]
 C += [F(-t,e2) for t in mul(conj(B),M)[:a]]
 C += [F(t,eta) for z in (conj(B),conj(M)) for t in z[:a]]
 R2=F((e2+norm(M)+norm(B))**2,4*e2*e2)
 return C,R2
def power(x,y,eta,M,B):
 D=1+norm(x);e2=eta*eta
 residual=sub(sub(sc(y,eta),mul(M,x)),B)
 expected=F(norm(residual),e2*D)
 v0=(2-D)*e2-(norm(M)-norm(B))*D
 v1=sc(add(sc(conj(x),e2),sc(mul(conj(B),M),D)),2)
 v2=sc(sub(sc(conj(y),e2),sc(conj(B),D*eta)),2)
 v3=sc(sub(sc(mul(x,conj(y)),e2),sc(conj(M),D*eta)),2)
 actualNum=v0*v0+norm(v1)+norm(v2)+norm(v3)-D*D*(e2+norm(M)+norm(B))**2
 assert actualNum==4*e2*D*norm(residual)
 return expected
def verify_bank(B):
 a=B['a'];d=1+3*a;P=[(tuple(x),tuple(y)) for x,y in B['P']];n=len(P)
 assert n==len(set(P)) and n==len(set(x for x,y in P))
 assert all(not any(x[a:]) and not any(y[a:]) for x,y in P)
 X=[pcoords(x,y,a) for x,y in P]
 for (x,y),z in zip(P,X):assert sum(t*t for t in z)==F(1,4)+F(norm(y),1+norm(x))
 rows=[feature(x,y,a) for x,y in P]
 count=[]
 for k,rr in [(d+1,[r[:-1] for r in rows]),(d+2,rows)]:
  kk=min(k,n);nr=0
  for T in combinations(range(n),kk):
   M=[rr[i] for i in T]
   assert all(rankmod(M,p)==kk for p in PRIMES)
   nr+=1
  count.append(nr)
 assert len(B['W'])==n*(n-1)//2
 min_margin=None;gram_checks=0
 for (i,j),W in zip(combinations(range(n),2),B['W']):
  assert W['ij']==[i,j]
  eta=int(W['eta']);M=tuple(map(int,W['M']));b=tuple(map(int,W['B']))
  assert (eta,M,b)==slope(P[i],P[j])
  C,R2=center(eta,M,b,a);assert R2>0 and len(C)==d
  basis=[(1,Z)]+[(0,tuple(int(k==h) for k in range(8))) for h in range(a)]
  col=[]
  for u,v in basis:
   col.append([eta*u,*sc(v,eta)[:a],*add(mul(v,conj(M)),sc(conj(b),u))[:a],*sub(mul(conj(v),conj(b)),sc(conj(M),u))[:a]])
  for l in range(a+1):
   for h in range(l,a+1):
    assert sum(x*y for x,y in zip(col[l],col[h]))==(eta*eta+norm(M)+norm(b) if l==h else 0)
    gram_checks+=1
  vals=[]
  for (x,y),z in zip(P,X):
   p=power(x,y,eta,M,b)
   # independent direct standard Euclidean rational geometry.
   assert sum((s-t)**2 for s,t in zip(z,C))-R2==p
   vals.append(p)
  assert all(v==0 if k in (i,j) else v>0 for k,v in enumerate(vals))
  margin=min(v for k,v in enumerate(vals) if k not in (i,j))/2
  assert margin==F(int(W['margin'][0]),int(W['margin'][1]))
  assert all(v-margin<0 if k in (i,j) else v-margin>0 for k,v in enumerate(vals))
  min_margin=margin if min_margin is None else min(min_margin,margin)
 return {'a':a,'d':d,'k':2*a,'n':n,'pairs':n*(n-1)//2,'power_checks':n*n*(n-1)//2,'affine_ranks':count[0],'lift_ranks':count[1],'minimum_squared_inflation':str(min_margin),'round_contact_gram_checks':gram_checks}
def generate(a,n,seed):
 R=random.Random(seed)
 P=[tuple(tuple(R.randint(-7,7) if i<a else 0 for i in range(8)) for j in range(2)) for k in range(n)]
 W=[]
 for i,j in combinations(range(n),2):
  eta,M,B=slope(P[i],P[j]);vals=[power(x,y,eta,M,B) for x,y in P]
  assert all(v==0 if k in (i,j) else v>0 for k,v in enumerate(vals))
  mar=min(v for k,v in enumerate(vals) if k not in (i,j))/2
  W.append({'ij':[i,j],'eta':str(eta),'M':list(map(str,M)),'B':list(map(str,B)),'margin':[str(mar.numerator),str(mar.denominator)]})
 return {'a':a,'seed':seed,'P':P,'W':W}
def algebra_control():
 R=random.Random(301025);total=0
 for a in (1,2,4,8):
  basis=[tuple(int(i==j) for i in range(8)) for j in range(a)]
  xx=basis+[tuple(R.randint(-3,3) if i<a else 0 for i in range(8)) for _ in range(32)]
  for x in xx:
   for y in xx:
    z=mul(x,y)
    assert norm(z)==norm(x)*norm(y)
    assert conj(z)==mul(conj(y),conj(x))
    assert mul(mul(y,conj(x)),x)==sc(y,norm(x))
    assert mul(conj(x),mul(x,y))==sc(y,norm(x))
    t=xx[(total+5)%len(xx)]
    assert dot(z,t)==dot(y,mul(conj(x),t))
    assert dot(z,t)==dot(x,mul(t,conj(y)))
    total+=6
 return total
def tangent_control(a):
 # M=(1,x,y,||x||²,||y||²,x bar y). Cone columns at chart points.
 zero=Z
 def feat(x,y):return [1,*x[:a],*y[:a],norm(x),norm(y),*mul(x,conj(y))[:a]]
 def jet(x,y,u,v):return [0,*u[:a],*v[:a],2*dot(x,u),2*dot(y,v),*add(mul(u,conj(y)),mul(x,conj(v)))[:a]]
 cols=[]
 bas=[tuple(int(i==j) for i in range(8)) for j in range(a)]
 for x,y in [(zero,zero),(ONE,zero),(zero,ONE)]:
  cols.append(feat(x,y))
  cols.extend(jet(x,y,u,zero) for u in bas)
  cols.extend(jet(x,y,zero,v) for v in bas)
 r=3+3*a
 assert all(rankmod(cols,p)==r for p in PRIMES)
 return r
def arbitrary_completion_control():
 R=random.Random(150025);checks=0
 for a in (1,2,4,8):
  def q():return tuple(R.randint(-5,5) if t<a else 0 for t in range(8))
  for _ in range(100):
   x,y,cx,cy,cr=q(),q(),q(),q(),q();c=R.randint(-5,5);rho=R.randint(1,25)
   X=pcoords(x,y,a);C=[c,*cx[:a],*cy[:a],*cr[:a]]
   actual=(1+norm(x))*(sum((u-v)**2 for u,v in zip(X,C))-rho)
   k=F(c*c+norm(cx)+norm(cy)+norm(cr)-rho)+F(1,4)
   m,b=conj(cr),conj(cy);L=add(cx,mul(conj(b),m))
   rhs=norm(sub(sub(y,mul(m,x)),b))+(k+c-norm(m))*norm(x)-2*dot(conj(x),L)+(k-c-norm(b))
   assert actual==rhs
   checks+=1
 return checks
def main():
 spec=[(1,6,30101),(2,9,30102),(4,15,30104),(8,27,30108),(8,18,30118)]
 print('ALGEBRA '+str(algebra_control()),file=sys.stderr)
 print('TANGENT '+str([tangent_control(a) for a in (1,2,4,8)]),file=sys.stderr)
 print('ARBITRARY_COMPLETION '+str(arbitrary_completion_control()),file=sys.stderr)
 if len(sys.argv)>1:raw=json.load(sys.stdin)
 else:
  raw=[]
  for a,n,seed in spec:
   for i in range(100):
    try:
     B=generate(a,n,seed+2027*i);verify_bank(B)
    except AssertionError:continue
    raw.append(B);break
   else:raise RuntimeError((a,n))
 for B in raw:print('CHECK '+json.dumps(verify_bank(B),separators=(',',':')),file=sys.stderr)
 print('PASS '+str(len(raw)),file=sys.stderr)
 if len(sys.argv)==1:print(json.dumps(raw,separators=(',',':')))
if __name__=='__main__':main()
