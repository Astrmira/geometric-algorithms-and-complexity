import itertools as it,collections,json,math,time,sys
from functools import lru_cache
def parts(n,r,m=1):
 if r==0:
  if n==0:yield ()
  return
 for a in range(m,n//r+1):
  for z in parts(n-a,r-1,a):yield (a,)+z
def structure(L,apex):
 n=sum(L); starts=[sum(L[:j]) for j in range(len(L))]
 m=n+apex;F=list(it.combinations(range(m),5))
 # each candidate's local run length at every pivot, no adjacency restriction.
 local=[]
 for S in F:
  s=set(S);a=[]
  for i,k in zip(starts,L):
   z=[]
   for j in range(k):
    if i+j not in s:z.append(0);continue
    u=v=j
    while u>0 and i+u-1 in s:u-=1
    while v<k-1 and i+v+1 in s:v+=1
    z.append(v-u+1)
   a.append(z)
  local.append((a,apex and n in s))
 @lru_cache(None)
 def okay(P):
  z=0; first=not any(P)
  for j,(A,e) in enumerate(local):
   if sum(A[i][p] for i,p in enumerate(P)) <= (1 if first and e else 2):z|=1<<j
  return z
 return F,okay
def scan(L,apex):
 F,okay=structure(L,apex);r=len(L)
 p=(0,)*r;last=tuple(k-1 for k in L)
 stats=collections.Counter();memo={};failure=None;union=0;mins=len(F)
 def dfs(P,C,W):
  nonlocal failure,union,mins
  stats['nodes']+=1; C&=okay(P)
  if C==0:
   failure=(P,W);return False
  if P==last:
   stats['leaves']+=1;mins=min(mins,C.bit_count());union|=C;return True
  # all candidates currently safe can only disappear later.
  # memo one exact state; complete proof only for exclusion, no shortcut on bad.
  key=(P,C)
  if key in memo:stats['memo']+=1;return True
  for j in range(r):
   if P[j]==last[j]:continue
   # canonical first activation among equal-length rays: safe since relabeling identical chains.
   if P[j]==0 and any(L[h]==L[j] and P[h]==0 for h in range(j)):continue
   Q=list(P);Q[j]+=1
   if not dfs(tuple(Q),C,W+(j,)):return False
  memo[key]=True
  return True
 yes=dfs(p,(1<<len(F))-1,())
 if yes: return {'safe':True,'L':L,'apex':apex,'stats':dict(stats),'min_safe':mins,'union_safe':union.bit_count(),'stages':okay.cache_info().currsize}
 P,W=failure;W=list(W)
 for j in range(r):W += [j]*(last[j]-P[j])
 return {'safe':False,'L':L,'apex':apex,'stats':dict(stats),'failure_prefix':failure[1],'word':W,'stages':okay.cache_info().currsize}
if __name__=='__main__':
 out=[]
 apices=[int(sys.argv[1])] if len(sys.argv)>1 else [0,1]
 for ap in apices:
  for r in range(1,10):
   for L in parts(16-ap,r):
    # warm easy two-ray. Apex ignored when top2 suffice.
    if sum(sorted(((k+1)//2 for k in L),reverse=True)[:2])>=5:
     out.append({'safe':True,'L':L,'apex':ap,'easy':True});continue
    t=time.time();z=scan(L,ap);out.append(z)
    print(z,'seconds',round(time.time()-t,2),flush=True)
   print('R',ap,r,collections.Counter(z['safe'] for z in out if z['apex']==ap and len(z['L'])==r),flush=True)
   with open('results'+str(ap)+'.json','w') as f:json.dump(out,f,indent=2)
