from fractions import Fraction as F
from math import factorial
import json
def add(a,b):return (a[0]+b[0],a[1]+b[1])
def neg(a):return(-a[1],-a[0])
def sub(a,b):return add(a,neg(b))
def mul(a,b):
 z=[x*y for x in a for y in b];return min(z),max(z)
def div(a,b):
 assert b[0]*b[1]>0
 return mul(a,(1/b[1],1/b[0]))
def K(x):x=F(x);return (x,x)
def total(xs):
 s=K(0)
 for x in xs:s=add(s,x)
 return s
def atan(x,m=10):
 s=sum((-1)**j*x**(2*j+1)/(2*j+1) for j in range(m))
 e=(-1)**m*x**(2*m+1)/(2*m+1)
 return min(s,s+e),max(s,s+e)
pi=sub(mul(K(16),atan(F(1,5))),mul(K(4),atan(F(1,239))))
def cos_point(x,m=15):
 s=sum((-1)**j*x**(2*j)/factorial(2*j) for j in range(m));err=x**(2*m)/factorial(2*m)
 return s-err,s+err
def cast(a,n=10**30):
 return (F(a[0].numerator*n//a[0].denominator,n),F(-((-a[1].numerator*n)//a[1].denominator),n))
def cos(q):
 # angle range in [0,pi); use cosine monotonicity and endpoint Taylor error
 x=mul(pi,K(q));lo=cos_point(x[1])[0];hi=cos_point(x[0])[1]
 return cast((lo,hi))
N=53;k=20;u=8;v=3
C=[cos(F(2*min(i,N-i),N)) for i in range(N)]
C[0]=K(1)
def ip(j):return add(mul(K(F(9,25)),C[j%N]),mul(K(F(16,25)),C[k*j%N]))
L=[mul(K(2),sub(K(1),ip(i))) for i in (u-v,v,u)]
w=[mul(L[i],sub(add(L[(i+1)%3],L[(i+2)%3]),L[i])) for i in range(3)]
al=[div(x,total(w)) for x in w];assert all(x[0]>0 for x in al)
A,B,Cc=L
area16=sub(mul(K(2),add(add(mul(A,B),mul(B,Cc)),mul(Cc,A))),total(mul(q,q) for q in L))
R2=div(mul(mul(A,B),Cc),area16);rho2=sub(K(1),R2)
assert rho2[0]>0 and rho2[1]<1
assert all(x[0]>0 for x in w)
gap=[]
for j in range(N):
 delta=sub(rho2,total(mul(a,ip(j-t)) for a,t in zip(al,(0,u,v))))
 if j in (0,u,v):assert delta[0]<=0<=delta[1]
 else:assert delta[0]>F(1,8);gap.append((j,delta))
p=(F(5851561,5854142),F(142721,5854142),F(99179,5854142),F(2581,5854142));assert sum(x*x for x in p)==1
bound=F(3,5)*(abs(p[0])+abs(p[1]))+F(4,5)*(abs(p[2])+abs(p[3]));assert bound>0 and bound*bound<rho2[0]
def pr(v):return list(map(str,cast(v,10**12)))
print(json.dumps({"pi":pr(pi),"alpha":list(map(pr,al)),"rho2":pr(rho2),"min_gap":pr(min(gap,key=lambda x:x[1][0])[1]),"gap_lower_gt_1_8":len(gap),"pole_bound":str(bound),"pole_squared_lt_rho2":True},sort_keys=True))
