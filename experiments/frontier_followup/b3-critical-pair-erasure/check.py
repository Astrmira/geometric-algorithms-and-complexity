from itertools import product,permutations
from fractions import Fraction as F
from math import prod,comb
def edge(a,b):return tuple(sorted((a,b)))
def pairs(E):
 a,b,c,d=E
 return [(a,b,c,d),(a,c,b,d),(a,d,b,c)]
def wedges(E):
 n=0
 for a,b,c,d in pairs(E):
  if len(set(a)&set(b))==1 and len(set(c)&set(d))==1:n+=1
 return n
assert wedges([(0,1),(0,2),(3,4),(3,5)])==1
assert wedges([(0,1),(0,2),(0,3),(3,4)])==1
assert wedges([(0,1),(1,2),(2,3),(3,4)])==1
assert wedges([(0,1),(0,2),(0,3),(0,4)])==3
p=F(13,25);f=[F(0),1/p,F(25,169),F(3925,2197)]
Z=F(0);kap=F(0);counters={}
for x in product(range(2),repeat=5):
 c,*z=x
 prior=prod(p if b else 1-p for b in x)
 ws=[f[c+z[a]+z[b]]*f[c+z[d]+z[e]] for a,b,d,e in pairs(list(range(4)))]
 Z+=prior*sum(ws)/3
 kap+=prior*max(ws)/3
 for perm in permutations(range(4)):
  w=f[c+z[perm[0]]+z[perm[1]]]*f[c+z[perm[2]]+z[perm[3]]]
  counters[w]=counters.get(w,0)+1
 assert sum(f[c+z[perm[0]]+z[perm[1]]]*f[c+z[perm[2]]+z[perm[3]]]
            for perm in permutations(range(4)))==8*sum(ws)
assert Z==1 and F(1,3)<kap<1
for h in [F(0),F(1,2),F(3,4),F(1)]:
 assert sum(comb(3,r)*h**r*(1-h)**(3-r) for r in range(4))==1
print('4 exact overlap-type controls, 32 label states, 768 leaf orders')
print('known-label critical four-star correctness='+str(kap)+' ('+str(round(float(kap),12))+')')
