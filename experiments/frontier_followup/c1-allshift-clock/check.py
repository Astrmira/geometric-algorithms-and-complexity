from fractions import Fraction as F
from itertools import product
from collections import defaultdict
from math import ceil,log2
def words(n):return [''.join(x) for x in product('01',repeat=n)]
count=direct=marks=trunc=clip=0
for d,M in [(4,2),(5,3)]:
 D=d+1;J=ceil(D/M)
 labels=[(y,x+'0'*i) for i in range(D) for y in words(i) for x in words(d-i) if not (i==2 and y=='11')]
 C=2**M
 for a in range(D):
  P=defaultdict(lambda:defaultdict(list)); ls=[max(0,d-i-a) for i in range(D)]
  def key(y,x):
   f=(len(y)//M)*M;e=min(f+M-1,d)
   return f,y[:f],x[:ls[e]]
  for y,x in labels:P[key(y,x)][y].append(x)
  C0=1;stats={}
  for z,rows in P.items():
   f=z[0];allx=sum(rows.values(),[])
   for i in range(f,min(f+M,D)):
    probs=[F(sum(x[:ls[i]]==v for x in allx),len(allx)) for v in set(x[:ls[i]] for x in allx)]
    C0=max(C0,max(probs)*len(probs),1/(2**M*min(probs)))
  C=int(ceil(C0));eta=F(1,2*C*2**M)
  for z,rows in P.items():
   f=z[0];allx=sum(rows.values(),[])
   for y,xs in rows.items():
    bi=ls[len(y)]
    tv=sum(abs(F(sum(x[:ls[f]]==v for x in allx),len(allx))-F(sum(x[:ls[f]]==v for x in xs),len(xs))) for v in set(x[:ls[f]] for x in allx))/2
    stats[z,y]=None if tv>eta else F(2*C*len(xs),len(set(x[:bi] for x in allx)))
  for h in range(0,9):
   r=2**h; B=F(r,4*J)
   taken=set()
   for z,rows in P.items():
    offset=B*F(2,5)
    end=defaultdict(int)
    for y in sorted(rows,key=len):
     xs=rows[y];v=stats[z,y];bi=ls[len(y)]
     if v is None:
      for t in set(x[:bi] for x in xs):
       cell=[x for x in xs if x[:bi]==t]
       if len(cell)*2*D>=r: taken.add((y,cell[0]));direct+=1
      end[y]=end[y[:-1]]
     else:
      u=min(v,B) if v>=B/M else 0
      trunc+=int(u==0);clip+=int(v>=B)
      left=end[y[:-1]];end[y]=left+u
      if offset+B*ceil((left-offset)/B)<left+u:
       for t in set(x[:bi] for x in xs):
        taken.add((y,next(x for x in xs if x[:bi]==t)));marks+=1
   for s,t in product(words(d),repeat=2):
    run=0
    for i in range(D):
     y=t[:i];p=s[:ls[i]];items=[(y,x) for x in P[key(y,s)].get(y,()) if x[:ls[i]]==p]
     run=0 if any(item in taken for item in items) else run+len(items)
     assert run<r
     count+=1
tot=0
for M in range(2,22):
 for v in [F(1,100),F(1),F(3,8),F(10000)]:
  for J in range(1,10):
   z=0
   for h in range(-32,33):
    r=F(2)**h;B=r/(4*J)
    if v>=B/M:z+=r*min(v/B,1)
   assert z<=J*v*(8+4*(1+ceil(log2(M))))
   tot+=1
assert min(direct,marks,trunc,clip)>0
print('prefix endpoint checks',count,'defective purchases',direct,'lattice purchases',marks,'truncations',trunc,'clips',clip,'integration controls',tot)
