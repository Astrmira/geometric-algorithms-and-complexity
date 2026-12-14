from itertools import product
from random import Random
rng=Random(443)
counts=[0]*4
for d in range(1,11):
 D=d+1
 for B in range(1,D+1):
  for g in range(1,B+1):
   for mask in range(1<<D):
    exc=[a for a in range(D) if mask>>a&1 and not any(mask>>(a+h)&1 for h in range(g,B+1))]
    assert len(exc)<=((D+B-1)//B)*g
    counts[0]+=1
   for a in range(D):
    for b in range(a+g,min(D,a+B+1)):
     l=lambda j,u:max(0,d-j-u)
     for f in range(B,D):
      e=min(d,f+g-1)
      assert l(f-B,b)>=l(f,a) and l(f,b)<=l(e,a)
      counts[1]+=1
for d in range(2,25):
 D=d+1
 word=lambda:format(rng.randrange(1<<d),'0%db'%d)
 for _ in range(250):
  a=rng.randrange(d);b=rng.randrange(a+1,D)
  S,T=[[word() for _ in range(15)] for h in range(2)]
  s,t=word(),word()
  L,R=sorted(rng.choices(range(D),k=2))
  run=[]
  for i in range(D):
   h=max(0,d-i-b)
   admitted=L<=i<=R and any(x[:h]==s[:h] for x in S) and any(y[:i]==t[:i] for y in T)
   h0=max(0,d-i-a)
   X=s[:h0]+word()[h0:d-i]
   assert admitted==(L<=i<=R and any(x[:h]==X[:h] for x in S) and any(y[:i]==t[:i] for y in T))
   if admitted:run.append(i)
   counts[2]+=1
  assert not run or run==list(range(min(run),max(run)+1))
from math import log,ceil
for l in range(3,80):
 D=1<<l;H=log(2*D)
 for p in range(l):
  K=1<<p
  if K*H**2>D:continue
  z=(K*H**2/D)**.2;g=ceil(H/z);B=min(D,ceil(g/z))
  assert 1<=g<=B<=D and g/B+K*B**2/D+H/g<=12*z
  counts[3]+=1
print('PASS admission masks, gap inequalities, projected statuses, parameters:',*counts)
