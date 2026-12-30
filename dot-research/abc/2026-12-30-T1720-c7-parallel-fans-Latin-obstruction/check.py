#!/usr/bin/env python3
import itertools,json
S=range(7)
rows=[(0,1)+x for x in itertools.permutations([2,3,4,5,6],3)]
cols=[(0,)+x for x in itertools.permutations([1,2,3,4,5,6],4)]
hist={};cellchecks=0;independentchecks=0;globalmin=21;minimumexamples=[]
for A in rows:
 for B in cols:
  pos=[[]for _ in S]
  grid=[[(a+b)%7 for b in B]for a in A]
  for i in range(5):
   for j in range(5):pos[grid[i][j]].append((i,j))
  M={}
  for k,l in itertools.combinations(S,2):
   mask=0
   for i,j in pos[k]:
    for x,y in pos[l]:
     cellchecks+=1
     if i!=x and j!=y:mask|=1<<(2*(i>x)+(j>y))
   M[k,l]=mask
  # Independent control: scan grid cells once and set all oriented dominance masks.
  N=[[0]*7 for _ in S]
  for i,j,x,y in itertools.product(range(5),repeat=4):
   if i==x or j==y:continue
   k,l=grid[i][j],grid[x][y]
   N[k][l]|=1<<(2*(i>x)+(j>y))
  assert all(M[k,l]==N[k][l]for k,l in M);independentchecks+=21
  n=sum(m==15 for m in M.values())
  assert n>=4
  hist[n]=hist.get(n,0)+1
  if n<globalmin:globalmin=n;minimumexamples=[]
  if n==globalmin:minimumexamples.append([A,B])
assert len(rows)==60 and len(cols)==360 and sum(hist.values())==21600 and globalmin==4
assert len(minimumexamples)==34
print(json.dumps(dict(rowOrders=len(rows),columnOrders=len(cols),instances=sum(hist.values()),minimum_dominating_color_pairs=globalmin,histogram=hist,direct_cell_pair_checks=cellchecks,independent_pair_mask_checks=independentchecks,minimum_examples=minimumexamples[:3]),indent=2,sort_keys=True))
