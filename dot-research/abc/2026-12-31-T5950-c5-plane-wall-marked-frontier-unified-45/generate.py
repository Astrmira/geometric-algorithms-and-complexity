import random,json
from fractions import Fraction as F
from pathlib import Path
D=Path(__file__).resolve().parent
def make(t,m):
 R=random.Random(447122+100*t+m);eps=F(1,1000)
 def jig(p):return [F(a)+F(R.randrange(-100000,100001),10**15)for a in p]
 if t==3:
  P=[[-2,0,0],[2,0,0],[0,-1,0],[0,1,0]]
  P.append(jig([eps,0,1]))
  P.append(jig([0,0,-1]))
  for j in range(m-1):P.append(jig([-eps,0,-2]))
 else:
  P=[[1,0,0],[F(-3,5),F(4,5),0],[F(-3,5),F(-4,5),0],[0,0,0]]
  P.append(jig([0,3,-1]))
  if m>=2:
   P.append(jig([0,-3,-1]))
   for j in range(m-2):P.append(jig([5,0,-5]))
 return {'type':t,'count':m,'P':[[str(a)for a in p]for p in P]}
(D/'input.json').write_text(json.dumps([make(3,m)for m in (1,6,11)]+[make(4,m)for m in (1,2,7,12)],indent=2)+'\n')
