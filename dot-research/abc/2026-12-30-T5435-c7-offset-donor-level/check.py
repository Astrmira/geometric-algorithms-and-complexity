from fractions import Fraction as Q
from math import comb
import json
def add(p,q):return [(p[i] if i<len(p) else 0)+(q[i] if i<len(q) else 0) for i in range(max(len(p),len(q)))]
def scale(p,s):return [s*x for x in p]
def sub(p,q):return add(p,scale(q,-1))
def mul(p,q):
 z=[Q(0)]*(len(p)+len(q)-1)
 for i,x in enumerate(p):
  for j,y in enumerate(q):z[i+j]+=x*y
 return z
def ev(p,t):
 z=Q(0)
 for x in p[::-1]:z=z*t+x
 return z
def der(p):return [j*p[j] for j in range(1,len(p))]
def shift(p,x):return [sum(p[k]*comb(k,j)*x**(k-j) for k in range(j,len(p))) for j in range(len(p))]
def bern(p,a,b):
 P=[x*(b-a)**j for j,x in enumerate(shift(p,a))]
 P=P+[Q(0)]*(4-len(P))
 return [sum(P[j]*Q(comb(i,j),comb(3,j)) for j in range(i+1)) for i in range(4)]
def lo(p,a,b):return min(bern(p,a,b))
def hi(p,a,b):return max(bern(p,a,b))
r=Q(1,10);h=Q(1,100);P=[-r*r,0,Q(1)];S=shift(P,-h)
for m in (1,2,4,8,16,32,64):
 T=Q(-100*(m+1));Tm=T+m
 e=(ev(P,T)/ev(S,T)-Q(1,2))/(-T)
 assert 0<e<Q(1,2)/(-T)
 q=sub(P,mul([Q(1,2),-e],S))
 assert q[3]==e and ev(q,T)==0 and ev(der(q),T)>0
 assert ev(q,-2*r)>0 and ev(q,-r+h)<0 and ev(q,r)>0
 PP=[shift(P,-j) for j in range(1,m+1)]
 QQ=[shift(q,-j) for j in range(1,m+1)]
 C=2+max([Q(0)]+[-lo(v,Tm-1,Q(m+1)) for v in QQ])
 O=[[Q(0)]]+PP+[add(v,[C]) for v in QQ]
 N=[[Q(1)]]+PP+QQ
 tests=ends=lev=0
 for j in range(1,m+1):
  for bank,a,b,k in ((O,j-r,j+r,0),(N,j+h-r,j+h+r,m+j)):
   for i,p in enumerate(bank):
    if i==j:continue
    B=bern(sub(p,bank[j]),a,b)
    assert min(B)>=0 and max(B)>0,(m,j,i,B)
    tests+=4
   for t,sgn in ((a,1),(b,-1)):
    assert ev(bank[k],t)==ev(bank[j],t)
    assert sgn*ev(der(sub(bank[k],bank[j])),t)>0
    for i,p in enumerate(bank):
     if i not in (j,k):assert ev(p,t)>ev(bank[j],t);ends+=1
  c=j+h-r;b=j+r
  assert min(ev(v,c) for v in QQ)<0<min(ev(v,b) for v in QQ);lev+=2
 tau=Q(1,10**12*(m+1)**3)
 W=shift(q,T) # tail variable w=t-Tm
 f=add(W,scale(der(der(W)),tau*tau/2))
 f=sub(f,scale(add(der(W),[e*tau*tau]),tau/2))
 assert ev(f,0)<0<ev(f,tau)
 assert lo(der(f),0,tau)>0
 kaplo=(lo(der(W),0,tau)+e*tau*tau)/(2*tau)
 kaphi=(hi(der(W),0,tau)+e*tau*tau)/(2*tau)
 assert 0<kaplo<=kaphi and 2*kaplo>hi(der(der(W)),-2*tau,2*tau)
 M=3*kaphi*tau*tau
 assert M<1
 a=Tm-2*tau;b=Tm+2*tau
 tails=0
 for p in PP:
  assert lo(p,a,b)>M;tails+=4
 for p in QQ[:-1]:
  assert lo(p,a,b)>M;tails+=4
 for p in O[m+1:]:
  assert lo(p,a,b)>1;tails+=4
 for j in range(1,m+1):
  distance=j-r-Tm
  assert distance>tau and kaplo*(distance**2-tau**2)>1
  tails+=1
 assert b<1-r
 print(json.dumps(dict(low_donors=m,high_donors=1,owners=m+1,labels=2*m+2,
  actual_equal_width_marks=m+1,regular_bernstein=tests,regular_endpoint_outsiders=ends,
  hybrid_level_signs=lev,tail_IVT_signs=2,tail_outsider_and_noninterference=tails,
  tau=str(tau),tail_root=str(Tm)),sort_keys=True))
