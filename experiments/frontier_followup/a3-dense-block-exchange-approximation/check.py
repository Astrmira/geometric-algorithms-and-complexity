from fractions import Fraction as F
from itertools import combinations
old=F(311,196)
def ratio(a,h):
 z=(h+1)/(5*h+a); return 6*(2-z)/(7-z)
assert ratio(F(9,2),F(6))==F(744,469)<old
assert ratio(F(17,4),F(5))==F(84,53)<old
assert ratio(F(17,4),F(100,21))==F(5076,3203)<old
assert ratio(F(4),F(100,21))==F(6282,3967)
a=F(17,4)
assert [2*k+1 for k in range(2,100) if 4*k+2>a*k]==[5,7,9,11,13,15]
for k in range(2,100):
 assert F(2*k,2*k+1)>=F(4,5) and a*F(4,5)>2
l=F(8,21)
assert 20-F(5,2)*l==F(56,3)+l==F(400,21)
n=15
U=set(combinations(range(n),2)); E={(u,v) for u,v in U if min(v-u,n-(v-u))<=2}
assert len(E)==2*n and all(tuple(sorted((i,i+1))) in E for i in range(0,n-1,2))
for h in (5,7):
 assert max(sum(edge in E for edge in combinations(S,2)) for S in combinations(range(n),h))==2*h-3
print('block ladder, two local exchanges, and odd cycle-square control verified')
