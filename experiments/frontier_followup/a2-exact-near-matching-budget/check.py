from itertools import combinations, product
from functools import lru_cache
from random import Random

def exact(N,E,R,k):
 n=len(R);s=2*k-n;act=set(R); G=set(E)
 if s<0:return False
 def paid(i,S):return all(S & r for r in R[i])
 Pay={e for e in E if all(i in R and paid(i,{e}) for i in e)}
 @lru_cache(None)
 def matching(V):
  if not V:return True
  a=min(V);return any(a in e and set(e)<=V and matching(V-set(e)) for e in Pay)
 for h in range(min(N,s)+1):
  for W in combinations(range(N),h):
   W=set(W);a=len(W&act)
   I=[e for e in E if set(e)<=W]
   P=[e for e in E if len(set(e)&W)==1 and (set(e)-W)<=act]
   for j in range(len(I)+1):
    for si in combinations(I,j):
     for q in range(min(len(P),a+s-2*j)+1):
      for sp in combinations(P,q):
       ep=[next(iter(set(e)-W)) for e in sp]
       if len(set(ep))!=len(ep):continue
       T=set(si+sp)
       if any(sum(v in e for e in T)<(2 if v in act else 1) for v in W):continue
       ep=set(ep)
       if any(not paid(v,T) for v in act&(W|ep)):continue
       V=act-W-ep
       if 2*len(T)+len(V)<=2*k and matching(frozenset(V)):return True
 return False

def brute(E,R,k):
 return any(all(all(set(s)&r for r in rows) for rows in R.values())
    for i in range(min(k,len(E))+1) for s in combinations(E,i))
rd=Random(62396)
count=0
for N in range(2,8):
 for _ in range(30):
  E=[e for e in combinations(range(N),2) if rd.randrange(3)==0]
  R={}
  for v in range(N):
   poss=[e for e in E if v in e]
   if poss and rd.randrange(4):
    R[v]=[{e for e in poss if rd.randrange(2)} or {rd.choice(poss)} for _ in range(rd.randrange(4)+1)]
  for k in range(min(5,len(E)+1)):
   assert exact(N,E,R,k)==brute(E,R,k),(N,E,R,k)
   count+=1
print('exact decision controls versus independent edge enumeration:',count)
