from fractions import Fraction as F
from itertools import combinations
from functools import cmp_to_key
def sign(x):return 1 if x>0 else -1 if x<0 else 0
r,t,q=F(-8,21),F(-2),F(-16,15)
d,e=1+t*t,1+q*q
A,D=r*(q+t)-1,q+r*d-t
M,k,w=r*D,r*r+(r*t-1)**2,r*t-1
J,Z,p=M-1,1+k+2*w,r/A
slope=-p/(r*(r-p))
areas={}
for labels,val in [
 ('012',r*(1-A)/(e*A)),('014 015',r*(1-A)/(d*A)),
 ('023 026',r/e),('024 025',-(q-t)*A/(d*e)),
 ('034 035',-r/d),('045',-k),('046 056',r/d),
 ('123 126',r/(e*A)),('124 125',-(q-t)/(e*d*A)),
 ('134 135',-r/(d*A)),('145',-J/A),('146 156',r/(d*A)),
 ('234 235',-(q-t)/(d*e)),('236',F(1,e)),('245',-(q-t)*D/e),
 ('246 256',(q-t)/(d*e)),('345 456',-1),('346 356',-F(1,d)),
 ]:
 for word in labels.split():areas[tuple(map(int,word))]=sign(val)
for word,val in zip(('013','016','036','136'),(-p,-p,r/(r-p),-p*slope)):
 areas[tuple(map(int,word))]=sign(val)
assert len(areas)==35 and all(areas.values())
def ori(a,b,c):
 z=(a,b,c);return areas[tuple(sorted(z))]*(-1)**sum(x>y for x,y in combinations(z,2))
def cyclic(i):
 J=[j for j in range(7) if j!=i]
 a=J[0];J.remove(a)
 def half(j):return ori(i,a,j)<0
 def cmp(j,k):
    if half(j)!=half(k):return 1 if half(j) else -1
    return -1 if ori(i,j,k)>0 else 1
 return [a]+sorted(J,key=cmp_to_key(cmp))
def patterns(nei):
 d=len(nei);out=set()
 for a,b in combinations(range(2*d),2):
  for flip in (0,1):
   P=[]
   for i in range(d):
    x=2*i;v=3 if x in (a,b) else (1 if a<x<b else 2)
    if flip and v!=3:v=3-v
    P.append(v)
   out.add(tuple(P))
 out.add((1,)*d);out.add((2,)*d)
 return out
fixed={'0124','0125','0345','0456','2346','2356','1245','3456'}
allp=set(combinations(range(7),2));orders=[cyclic(i) for i in range(7)]
for ninth in (-1,1):
 low,high=set(allp),set(allp);seen=set();owners={}
 for q in combinations(range(7),4):
    c=[(-1)**i*areas[q[:i]+q[i+1:]] for i in range(4)]
    if sum(c):continue
    s=''.join(map(str,q));seen.add(s)
    assert s in fixed|{'0136'}
    detsign=1 if s in fixed else ninth
    e=tuple(x for x,z in zip(q,c) if z==-detsign)
    f=tuple(x for x,z in zip(q,c) if z==detsign)
    assert len(e)==len(f)==2
    assert owners.setdefault(e,0)==0 and owners.setdefault(f,1)==1
    low.discard(f);high.discard(e)
 assert seen==fixed|{'0136'} and len(low)==len(high)==15 and len(low|high)==21
 totals=[];possibly=[]
 for i in range(7):
    A=[j for j in orders[i] if tuple(sorted((i,j))) in low]
    B=[j for j in orders[i] if tuple(sorted((i,j))) in high]
    n=0
    for p in patterns(A):
      X=dict(zip(A,p))
      for q in patterns(B):
        Y=dict(zip(B,q))
        if all(X.get(j,0)|Y.get(j,0)==3 for j in range(7) if j!=i):
            n+=1
            # Both near-coincident neighbors are exclusive high and their facets
            # both have strict plus and minus signs in every combinatorial candidate.
            assert i in (1,6) and 4 not in A and 5 not in A and Y[4]==Y[5]==3
    totals.append(n)
    if n:possibly.append(i)
 assert totals in ([0,0,0,0,0,0,6],[0,6,0,0,0,0,0])
 print("ninth determinant sign",ninth,"candidate counts by site",totals,"only possible",possibly,"must cut high facets 4 and 5")
print("PASS: both complete source-family ownership choices, all combinatorial candidate patterns enumerated")
