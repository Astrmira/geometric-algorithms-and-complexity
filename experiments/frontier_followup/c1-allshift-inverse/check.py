from itertools import combinations
from random import Random
from math import ceil
r=Random(492)
checks=maximal=grids=0
for n in range(1,9):
 I=[set(range(i,j+1)) for i in range(n) for j in range(i+1,n)]
 for _ in range(60):
  r.shuffle(I)
  S=set()
  for u in reversed(sorted({0,len(I),*[r.randrange(len(I)+1) for _ in range(4)]})):
   J=I[:u]+[{i} for i in range(n)]
   def ok(T):return all(len(T&x)<=1 for x in J)
   assert ok(S)
   for i in range(n):
    if ok(S|{i}):S.add(i)
   a=0;k=0
   while a<n:
    a=1+max(max(x) for x in J if a in x)
    k+=1
   assert 2*len(S)>=k
   best=0
   for m in range(1<<n):
    T={i for i in range(n) if m>>i&1}
    if not ok(T):continue
    best=max(best,len(T))
    if all(not ok(T|{i}) for i in set(range(n))-T):
     assert len(T)*2>=k
     maximal+=1
   assert best==k
   checks+=1
for t in [1000,2000,4000,8000,16000]:
 D=1<<t;G=t;delta=ceil(t**.8);H=G
 while True:
  assert H<=D>>(2*delta)
  R=D//(H<<delta)
  L=D//R
  assert H<<delta<=L<=2*(H<<delta)
  grids+=1
  if H>=D>>(3*delta):break
  H<<=delta
print("PASS nested stages, all maximal packs, large grid checks:",checks,maximal,grids)
