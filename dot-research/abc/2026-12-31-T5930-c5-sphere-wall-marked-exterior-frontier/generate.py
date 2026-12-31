from fractions import Fraction as F
from pathlib import Path
import itertools,json,random
D=Path(__file__).resolve().parent
K=[(F(1),F(0),F(0)),(F(-3,5),F(4,5),F(0)),(F(-3,5),F(-4,5),F(0)),(F(0),F(0),F(1)),(F(0),F(0),F(-1))]
def make(m):
 R=random.Random(912234+m);eps=F(1,1000);P=[list(q)for q in K];theta=[]
 for j in range(m):
  r=F(2+j)
  if j==0:w=eps
  else:
   lo=F(3)/(r+1);mid=(1+lo)/2
   theta.append([str((lo+mid)/2),str((mid+1)/2)])
   w=eps*mid*(r*r-1)/3
  P.append([r+F(R.randrange(-100000,100001),10**15),w+F(R.randrange(-100000,100001),10**15),F(R.choice([i for i in range(-100000,100001)if i]),10**15)])
 return {'type':1,'count':m,'P':[[str(x)for x in p]for p in P],'theta':theta}

def make2(m):
 R=random.Random(830443+m);eps=F(1,1000);P=[list(q)for q in K];theta=[]
 def jig(x):return [a+F(R.randrange(-100000,100001),10**15)for a in x]
 P.append(jig([F(0),F(0),eps]))
 for j in range(m):
  r=F(2+j);lo=1/(r+1);mid=(1+lo)/2;theta.append([str((lo+mid)/2),str((mid+1)/2)])
  z=-eps*mid*(r*r-1)
  P.append(jig([r,F(0),z]))
 return {'type':2,'count':m,'P':[[str(x)for x in p]for p in P],'theta':theta}
(D/'input.json').write_text(json.dumps([make(m)for m in (6,11)]+[make2(m)for m in (5,10)],indent=2)+'\n')
