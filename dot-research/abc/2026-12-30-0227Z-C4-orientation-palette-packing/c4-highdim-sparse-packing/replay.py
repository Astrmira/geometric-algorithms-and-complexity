
from fractions import Fraction as F
from itertools import combinations as Cmb,product
import math
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def scale(v,s):return tuple(F(x)*s for x in v)
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def check(d):
 k=d-1;W=set()
 for i in range(k):
    for s in (-1,1):
       w=[F(0)]*k;w[i]=F(s);W.add(tuple(w))
 for i,j in Cmb(range(k),2):
    for a,b in [(F(3,5),F(4,5)),(F(4,5),F(3,5))]:
       for s,t in product((-1,1),repeat=2):
          w=[F(0)]*k;w[i]=a*s;w[j]=b*t;W.add(tuple(w))
 W=sorted(W);m=len(W);assert m==2*k+8*math.comb(k,2)
 assert all(dot(w,w)==1 for w in W)
 t=F(1,10000);cs=(1-t*t)/(1+t*t);sn=2*t/(1+t*t);eps=F(1,10**6)
 assert cs*cs+sn*sn==1 and 4*t<F(1,1000) and F(1,1000)**2==eps
 U=[(cs,)+scale(w,sn) for w in W];V=[(F(1),)+w for w in W]
 assert all(dot(u,u)==1 for u in U) and all(dot(v,v)==2 for v in V)
 selfM=2+(cs+sn)**2
 otherM=max(2+dot(u,v)**2 for i,u in enumerate(U) for j,v in enumerate(V) if i!=j)
 dotmax=max(dot(v,w) for v,w in Cmb(W,2));assert dotmax==F(24,25)
 assert otherM==2+(cs+sn*dotmax)**2 and otherM<selfM
 lo=(1+eps)**2/selfM;hi=1/otherM;assert lo<hi
 B=10**12;r=F(math.isqrt((lo*B*B)//1)+1,B)
 assert lo<r*r<hi
 P=[scale(v,sg*r) for v in V for sg in (-1,1)];assert len(set(P))==2*m
 # Exact small-stock obstruction at each actual omitted axis.
 def q(u,p):return dot(p,p)+dot(u,p)**2
 chk=0
 for i,u in enumerate(U):
    for j in range(2*m):
       if j//2==i:continue
       assert q(u,P[j])<1;chk+=1
    # Every translate of own pair has mean squared distance at least variance.
    p0,p1=P[2*i:2*i+2];assert q(u,scale(sub(p1,p0),F(1,2)))==r*r*selfM>(1+eps)**2
 print("d",d,"actual axes",m,"rational stock",2*m,"P_S(sqrt eps)=1 by cap bound","checked other sites",chk)
 print("  M",selfM,"M_other",otherM,"gap",selfM-otherM)
 print("  rho² interval",lo,hi,"rho",r,"strict own margin",r*r*selfM-(1+eps)**2,"strict other margin",1-r*r*otherM)
for d in (3,4,5,6):check(d)

