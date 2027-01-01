#!/usr/bin/env python3
"""Physical ordinary spheres from real/complex/quaternion rank-one tensor stocks.
Usage: python3 control.py [verify < raw.json]; default generates exact raw JSON.
All geometry checks are integer, except rational normal solve and independently
checked m=3 standard-coordinate ordinary powers.
"""
from fractions import Fraction as F
from itertools import combinations
from math import lcm
import json,random,sys
ZERO=(0,0,0,0); ONE=(1,0,0,0)
P1=1000000007; P2=1000000009
def add(x,y):return tuple(a+b for a,b in zip(x,y))
def sub(x,y):return tuple(a-b for a,b in zip(x,y))
def mul(x,y):
 a,b,c,d=x;e,f,g,h=y
 return (a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e)
def conj(x):return (x[0],-x[1],-x[2],-x[3])
def sc(x,c):return tuple(a*c for a in x)
def qsum(xs):
 s=ZERO
 for x in xs:s=add(s,x)
 return s
def qnorm(x):return sum(a*a for a in x)
def norm(v):return sum(map(qnorm,v))
def prod(v,w):return qsum(mul(conj(x),y) for x,y in zip(v,w))
def outer(v):return [[mul(x,conj(y)) for y in v] for x in v]
def matnum(v):
 ell=len(v);D=norm(v)
 return [[sub(sc(mul(x,conj(y)),ell),sc(ONE,D if i==j else 0)) for j,y in enumerate(v)] for i,x in enumerate(v)]
def matneg(v):return [[sc(q,-1) for q in row] for row in matnum(v)]
def features(u,a):
 v=u[:-1];z=u[-1];ell=len(v);D=norm(v)
 A=matnum(v);B=[mul(x,conj(z)) for x in v]
 row=[ell*D]+[A[i][i][0] for i in range(ell-1)]
 row += [x for i in range(ell) for j in range(i+1,ell) for x in A[i][j][:a]]
 row += [ell*x for q in B for x in q[:a]]
 return row+[D*(ell-1)+2*ell*qnorm(z)]
def rankmod(A,p):
 A=[[x%p for x in row] for row in A];h=len(A);w=len(A[0]);r=0
 for j in range(w):
  k=next((k for k in range(r,h) if A[k][j]),None)
  if k is None:continue
  A[r],A[k]=A[k],A[r];inv=pow(A[r][j],-1,p)
  A[r]=[x*inv%p for x in A[r]]
  for k in range(r+1,h):
   if A[k][j]:
    z=A[k][j];A[k]=[(x-z*y)%p for x,y in zip(A[k],A[r])]
  r+=1
  if r==h:break
 return r
def solve(A,b):
 M=[list(map(F,row))+[F(t)] for row,t in zip(A,b)];n=len(M)
 for j in range(n):
  k=next((k for k in range(j,n) if M[k][j]),None)
  assert k is not None
  M[j],M[k]=M[k],M[j];v=M[j][j];M[j]=[x/v for x in M[j]]
  for k in range(n):
   if k!=j and M[k][j]:
    v=M[k][j];M[k]=[x-v*y for x,y in zip(M[k],M[j])]
 return [row[-1] for row in M]
def normal(U,T,a):
 ell=len(U[0])-1
 basis=[tuple(int(i==j) for i in range(4)) for j in range(a)]
 A=[];rhs=[]
 for i in T:
  v=U[i][:-1]
  cols=[mul(conj(x),e) for x in v for e in basis]
  A.extend([[q[k] for q in cols] for k in range(a)])
  rhs.extend(sc(conj(U[i][-1]),-1)[:a])
 x=solve(A,rhs);b=lcm(*(y.denominator for y in x));x=[int(y*b) for y in x]
 aa=[tuple(x[i*a:(i+1)*a])+tuple([0]*(4-a)) for i in range(ell)]
 return aa+[sc(ONE,b)]
def powers(U,n):
 # Work in the Euclidean tensor metric ||A||_F²+2||B||².
 aa=n[:-1];b=n[-1][0];ell=len(aa);b2=b*b;an=norm(aa)
 CA=matneg(aa);CB=[sc(x,-b) for x in aa]
 R2=F((ell-1)*(b2+an)**2,ell*b2*b2)
 vals=[]
 for u in U:
  v=u[:-1];z=u[-1];D=norm(v);A=matnum(v);B=[mul(x,conj(z)) for x in v]
  num=sum(qnorm(sub(sc(A[i][j],b2),sc(CA[i][j],D))) for i in range(ell) for j in range(ell))
  num+=2*ell*ell*sum(qnorm(sub(sc(x,b2),sc(y,D))) for x,y in zip(B,CB))
  den=ell*ell*D*D*b2*b2
  actual=F(num,den)-R2
  assert actual==F(2*qnorm(prod(n,u)),b2*D)
  vals.append(actual)
  if ell==2:
   # Independent ordinary rational Euclidean coordinates: A11,
   # A12 components and B components. Their metric is half tensor metric.
   X=[F(A[0][0][0],ell*D)]+[F(x,ell*D) for x in A[0][1]]+[F(x,D) for q in B for x in q]
   C=[F(CA[0][0][0],ell*b2)]+[F(x,ell*b2) for x in CA[0][1]]+[F(x,b2) for q in CB for x in q]
   assert sum((x-y)**2 for x,y in zip(X,C))-R2/2==actual/2
 return vals,R2
def verify_bank(B):
 a,m=B['a'],B['m'];ell=m-1;d=m-2+a*m*(m-1)//2
 U=[[tuple(map(int,q)) for q in u] for u in B['U']]
 n=len(U)
 assert all(len(u)==m and u[0]==ONE and all(not any(q[a:]) for q in u) for u in U)
 assert len(set(map(tuple,U)))==n
 rows=[features(u,a) for u in U]
 assert all(len(r)==d+2 for r in rows)
 counts=[0,0]
 # Full-size affine/lift minors where available; all labels if fewer.
 for k,rr in [(d+1,[r[:-1] for r in rows]),(d+2,rows)]:
  kk=min(k,n)
  for T in combinations(range(n),kk):
   subr=[rr[i] for i in T]
   assert rankmod(subr,P1)==kk and rankmod(subr,P2)==kk
   counts[k-d-1]+=1
 assert len(B['W'])==len(list(combinations(range(n),ell)))
 checks=0;min_margin=None
 for T,item in zip(combinations(range(n),ell),B['W']):
  assert list(T)==item['T']
  nn=[tuple(map(int,q)) for q in item['normal']]
  assert len(nn)==m and nn[-1][0]>0 and not any(nn[-1][1:])
  # At the certified contacts explicitly check divisional v independence
  # over two primes on the real linear matrix.
  bas=[tuple(int(i==j) for i in range(4)) for j in range(a)];matrix=[]
  for i in T:
   cols=[mul(conj(x),e) for x in U[i][:-1] for e in bas]
   matrix.extend([[q[k] for q in cols] for k in range(a)])
  assert rankmod(matrix,P1)==ell*a and rankmod(matrix,P2)==ell*a
  vals,R2=powers(U,nn)
  assert all((x==0 if i in T else x>0) for i,x in enumerate(vals))
  margin=min(x for i,x in enumerate(vals) if i not in T)/2
  assert margin==F(int(item['margin'][0]),int(item['margin'][1]))
  assert R2>0 and all((x-margin<0 if i in T else x-margin>0) for i,x in enumerate(vals))
  checks+=n;min_margin=margin if min_margin is None else min(min_margin,margin)
 return {'a':a,'m':m,'d':d,'support_dim':a*ell,'n':n,'witnesses':len(B['W']),'power_checks':checks,'affine_ranks':counts[0],'lift_ranks':counts[1],'min_margin':str(min_margin)}
def generate(a,m,n,seed):
 R=random.Random(seed)
 U=[[ONE]+[tuple(R.randint(-7,7) if i<a else 0 for i in range(4)) for _ in range(m-1)] for _ in range(n)]
 W=[]
 for T in combinations(range(n),m-1):
  nn=normal(U,T,a)
  pp,R2=powers(U,nn)
  assert all((x==0 if i in T else x>0) for i,x in enumerate(pp))
  margin=min(x for i,x in enumerate(pp) if i not in T)/2
  W.append({'T':list(T),'normal':[[str(x) for x in q] for q in nn],'margin':[str(margin.numerator),str(margin.denominator)]})
 return {'a':a,'m':m,'seed':seed,'U':U,'W':W}
def main():
 spec=[(1,3,6,10201),(2,3,9,10202),(4,3,15,10204),(1,4,10,10301),(2,4,13,10302),(4,4,12,10304),(1,5,12,10401)]
 if len(sys.argv)>1:
  raw=json.load(sys.stdin)
 else:
  raw=[]
  for a,m,n,seed in spec:
   # For genericity try deterministic successive seeds. No geometry from
   # a failing stock is retained.
   for i in range(100):
    try:
     B=generate(a,m,n,seed+i*2027)
     verify_bank(B)
    except AssertionError:
     continue
    raw.append(B);break
   else:raise RuntimeError((a,m,n,seed))
 for B in raw:print("CHECK "+json.dumps(verify_bank(B),separators=(',',':')),file=sys.stderr)
 print("PASS "+str(len(raw)),file=sys.stderr)
 if len(sys.argv)==1:print(json.dumps(raw,separators=(',',':')))
if __name__=='__main__':main()
