"""Rational conditional true-type large deviation certificate."""
from fractions import Fraction as F
from pathlib import Path
import sys
exec(Path(sys.argv[1]).read_text().split('c=F(149,125)')[0])
P1=P[1:]
H=-p*lg(p)[0]-q*lg(q)[0]
def kernel(r):
 t0=p*(1-r); t1=p+q*r
 S=[]
 for j in (1,2,3):
  a=[F(1)]
  for m in range(3):
   x=t1 if m<j else t0
   b=[F(0)]*(1+len(a))
   for k,v in enumerate(a):
    b[k]+=v*(1-x); b[k+1]+=v*x
   a=b
  S.append(a[1:])
 return S
def tile(u,v,c):
 K=kernel((u+v)/2)
 s=[P1[k]/sum(P1[j]*K[j][k] for j in range(3)) for k in range(3)]
 KR=[kernel(u+(v-u)*i/3) for i in range(4)]
 def dot(K,j):return sum(x*y for x,y in zip(s,K[j]))
 arg=[]
 for j in range(3):
  b0,x,y,b3=(dot(K,j) for K in KR)
  xx=27*x-8*b0-b3;yy=27*y-b0-8*b3
  arg.append(max(b0,b3,(2*xx-yy)/18,(2*yy-xx)/18))
 D=sum(w*(lg(x)[0]-lg(y)[1]) for w,x,y in zip(P1,s,arg))
 return c*D+I(u)-H
for c,r in [(F(151,100),F(629,1000)), (F(38,25),F(638,1000))]:
 n,d,margin=certify(F(0),r,lambda u,v:tile(u,v,c))
 assert c*sum(P[j]*lg(w[j])[0] for j in (1,2,3))>H
 print(c,r,n,d,int(10**9*margin))
