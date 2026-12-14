from itertools import product
from fractions import Fraction as F
from math import ceil
count=0
for l in range(1,7):
 for weights in product((1,2,4,9),repeat=l):
  for B in (2,3,5):
   for shift in range(B):
    a=0;V=[]
    for i,w in enumerate(weights):
     left=a;a+=w
     if (a-shift)//B>(left-shift)//B and a>=B:
      j=i
      while sum(weights[j:i+1])<B:j-=1
      V.append((j,i))
    for i in range(l):
     for j in range(i,l):
      if sum(weights[i:j+1])>=3*B:
       assert any(i<=x<=y<=j for x,y in V);count+=1
forests=[[None,0,1,2,3,4],[None,0,0,1,2,3],[None,0,1,2,1,3]]
labels=[[0,1,2,3,4,5],[3,1,0,2,5,4],[5,2,0,4,3,1]]
# B=1, every vertex is a landmark, every singleton suffix repaired.
repairs=0
for selected in product(range(2),repeat=6):
 original={i for i,x in enumerate(selected) if x};covered=original.copy()
 for P,L in zip(forests,labels):
  for i in range(len(P)):
   if L[i] not in original:covered.add(L[i]);repairs+=1
 assert covered==set(range(6))
print('segment containment checks',count,'overlapping-forest repair charges',repairs)
