"""Stronger local GP completion propagation on abstract pair graphs (still no global linking test)."""
from model import *
ALLP={m(x)for x in C(range(16),2)};TT=[(m(x),pairs(x),x)for x in C(range(16),3)];FF=[tuple(m(q)for q in C(x,3))for x in C(range(16),5)]
def strong(H):
 G=ALLP-H;n=16
 HN=[m(j for j in range(n)if i!=j and m((i,j))in H)for i in range(n)]
 assert all(15-x.bit_count()>=5 for x in HN)
 for i,j in C(range(n),2):
  z=HN[i]&HN[j];a=z.bit_count();assert a<=5
  assert all((HN[v]&z).bit_count()<=1 for v in labels(z))
  if a==5:assert sum(t in H for t in pairs(labels(z)))<=1
 forced={t for t,e,J in TT if (HN[J[0]]&HN[J[1]]&HN[J[2]]).bit_count()>=2}
 allT={t:next((v for v in e if v in H),None)for t,e,J in TT if sum(v in G for v in e)>=2}
 assert forced<=allT.keys()
 by={e:[]for e in H}
 for t,e in allT.items():
  if e is not None:by[e].append(t)
 while True:
  R={e:[t^e for t in by[e]if t in forced]for e in H};sat={}
  for e,W in R.items():
   assert len(W)<=3 and all(a|b in G for a,b in C(W,2))
   if len(W)==3:assert sum(W)not in sat;sat[sum(W)]=e
  valid=set()
  for t,e in allT.items():
   if e is None:valid.add(t);continue
   r=t^e;W=R[e]
   if r in W:valid.add(t);continue
   if len(W)>=3 or any(r|w not in G for w in W):continue
   if len(W)==2 and sum(W)+r in sat and sat[sum(W)+r]!=e:continue
   valid.add(t)
  old=len(forced)
  for f in FF:
   q=[t for t in f if t in valid];assert q
   if len(q)==1:forced.add(q[0])
  if len(forced)==old:break
 return G,forced,valid,R
def main():
 z=json.load(open(D/'isolation-control.json'));H=set(z['H']);G,F,T,R=strong(H);assert set(R[m((0,1))])=={4,8,16} and set(R[m((4,5))])=={4,8};print('basic strong control pass',len(H),len(F),len(T))
if __name__=='__main__':main()
