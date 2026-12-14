# All ordered triples of marked digit positions in a small chart.
from itertools import combinations,product
L=8
v=[0,2,4,6,8]
gaps=[([L-r,L-r+1],[L+l,L+l+1]) for l,r in zip(v,v[1:])]
# Digit coordinates in concatenated horizontal/vertical words.
cnt=0
for j,marks in enumerate(product(range(2*L),repeat=3)):
 goods=[(min(set(a)-set(marks)),min(set(b)-set(marks)),r) for (a,b),r in zip(gaps,v[1:]) if set(a)-set(marks) and set(b)-set(marks)]
 assert len(goods)>=3
 free={x for a,b,_ in goods for x in (a,b)}
 assert free.isdisjoint(marks)
 for i,k in enumerate([0]+[r for a,b,r in goods]):
  assert len(set(range(L-k))&free)==len(goods)-i
  assert len(set(range(L,L+k))&free)==i
  cnt+=1
print('marked-digit masks',j+1,'enlarged-gap levels',cnt)
