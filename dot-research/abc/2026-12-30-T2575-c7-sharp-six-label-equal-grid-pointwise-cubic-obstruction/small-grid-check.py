#!/usr/bin/env python3
from collections import Counter
from scipy.optimize import linprog
import numpy as np
import sys,json
def gen(n):
 def rec(w,k,runs,last):
  if k==n:yield tuple(w)
  for x in range(min(n,k+1)):
   if w and x==w[-1]:continue
   R=runs.copy();L=last.copy();ok=True
   for j in range(k):
    if j==x:continue
    p=(min(x,j),max(x,j))
    if x==k:R[p]=2;L[p]=x
    elif L[p]!=x:
     R[p]+=1;L[p]=x
     if R[p]>4:ok=False;break
   if ok:yield from rec(w+[x],max(k,x+1),R,L)
 yield from rec([],0,{}, {})
def check(W):
 n=max(W)+1;T=[2*i-len(W)+1 for i in range(len(W))];mx=len(W)-1
 A=[]
 for i,k in enumerate(W):
  t=T[i];v=[t**d for d in range(4)]
  for j in range(n):
   if j==k:continue
   r=[0]*(4*(n-1))
   if k:r[4*(k-1):4*k]=v
   if j:r[4*(j-1):4*j]=[-x for x in v]
   A.append(r)
 # Independently check the final integer polynomials, not matrix floats.
 X=np.array(A,float)
 for d in range(1,4):X[:,d::4]/=mx**d
 res=linprog(np.zeros(X.shape[1]),A_ub=-X,b_ub=-np.ones(len(X)),bounds=[(None,None)]*X.shape[1],method='highs')
 assert res.status==0,(W,res.status)
 C=[round(1000000*x)*mx**(3-j%4)for j,x in enumerate(res.x)]
 P=[[0]*4]+[C[4*j:4*j+4]for j in range(n-1)]
 mn=None
 for i,k in enumerate(W):
  t=T[i];v=[sum(p[d]*t**d for d in range(4))for p in P]
  z=min(v[k]-v[j]for j in range(n)if j!=k)
  assert z>0,(W,i,P)
  mn=z if mn is None else min(mn,z)
 return mn,len(A)
def main():
 for n in (range(2,7) if "--long-six" in sys.argv else range(2,6)):
  cnt=Counter();mn=None;comp=0
  for W in gen(n):
   if n==6 and len(W)<19:continue
   z,b=check(W);cnt[len(W)]+=1;comp+=b;mn=z if mn is None else min(mn,z)
  print(json.dumps({"labels":n,"words":sum(cnt.values()),"length_hist":dict(sorted(cnt.items())),"comparisons":comp,"min_integer_gap":mn}),flush=True)
main()
