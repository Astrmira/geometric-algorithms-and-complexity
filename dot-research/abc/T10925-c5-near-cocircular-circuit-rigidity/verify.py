
import json
from itertools import combinations as C
from pathlib import Path
D=json.loads(Path('candidate.json').read_text())
F={i:v for i,v,_ in D['families']}
Q=[]
for a,b,c,d in C(range(10),4):
 p=(1<<a)|(1<<c);q=(1<<b)|(1<<d);Q.append((p|q,p,q))
R={}
for i,T in F.items():
 v=[]
 for m,p,q in Q:
  a=any(t&m==p for t in T);b=any(t&m==q for t in T)
  assert not(a and b);v.append(0 if a else 1 if b else -1)
 R[i]=v
from collections import Counter
common=Counter();affected=Counter()
for i,j in D['badpairs']:
 for a,b in ((i,j),(j,i)):
  J=[k for k in range(len(Q))if R[a][k]!=-1 and R[a][k]==R[b][k]]
  X=[t for t in F[b]if any(t&Q[k][0]==Q[k][1+R[b][k]]for k in J)]
  common[len(J)]+=1;affected[len(J),len(X)]+=1
assert common=={5:320,10:170} and affected=={(5,1):320,(10,2):170}
s=Path('actual-signs.txt').read_text().strip();assert len(s)==420
assert sum(a==b for a,b in zip(s[:210],s[210:]))==35
print('VERIFIED',common,affected,35)
