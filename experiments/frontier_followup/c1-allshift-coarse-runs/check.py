from itertools import product
from random import Random
from math import log2
rng=Random(41)
pivots=extensions=colors=flats=0
for L in range(2,14):
 for u in range(1,1<<L):
  T=[i for i in range(L) if u>>i&1]
  for h in range(1,L):
   if T[-1]-T[0]<=4*h or max(y-x for x,y in zip(T,T[1:]))>h: continue
   mid=max(v for v in T if 2*v<=T[0]+T[-1])
   assert T[0]<mid<T[-1]
   assert max(mid-T[0],T[-1]-mid)<=(T[-1]-T[0])//2+h
   pivots+=1
for d in range(2,14):
 word=lambda:format(rng.randrange(1<<d),'0%db'%d)
 for trial in range(500):
  a=rng.randrange(d);b=rng.randint(a+1,d)
  i,k=sorted(rng.sample(range(d+1),2))
  s,t=word(),word()
  cut=lambda i,a:max(0,d-i-a)
  other=s[:cut(i,b)]+word()[cut(i,b):]
  later=t[:k]+word()[k:]
  for j in range(i,k+1):
   assert other[:cut(j,b)]==s[:cut(j,b)]
   assert later[:j]==t[:j]
   extensions+=1
  for j in (i,k):
   h=cut(j,b);g=cut(j,a)
   words={word()[:g] for _ in range(10)}
   assert len(words)==len({(x[:h],x[h:]) for x in words})
   colors+=1
  G=b-a
  xs={word()[:d-i] for _ in range(8)}
  for x in xs:
   C=lambda j:frozenset(y for y in xs if y[:cut(i,j)]==x[:cut(i,j)])
   flatsets={C(v) for v in range(d-G+1) if C(v)==C(v+G)}
   assert len(flatsets)*(G+1)<=d+1
   flats+=1
print('PASS pivots, endpoint interpolation, classes, persistence checks:',pivots,extensions,colors,flats)
