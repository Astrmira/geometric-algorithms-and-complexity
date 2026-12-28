# Exact expected total copy occupancy for raw majority gauge uniform root+child laws.
import json,sys,collections
from fractions import Fraction as F
out=[]
for f in json.load(open(sys.argv[1]))['formulas']:
 C=f['clauses'];n=max(abs(l)for c in C for l in c);cnt=collections.Counter(l for c in C for l in c);minor={i:1 if cnt[i]<cnt[-i] else -1 for i in range(1,n+1)}
 roots=[];rules=[[]for _ in range(n)];col=[0]*n;S=[F(0)]*n
 for row in C:
  a=[abs(l)-1 for l in row if l*minor[abs(l)]<0];b=[abs(l)-1 for l in row if l*minor[abs(l)]>0]
  if len(b)==3:
   roots.append(b)
   for i in b:S[i]+=F(1,3)
  if len(b)==2:
   rules[a[0]].append(b)
   for i in b:col[i]+=1
 assert all(c<=2 for c in col) and all(s<=F(2,3)*(1-F(c,2)) for s,c in zip(S,col))
 # Only reachable vertices from initial positive mass; exactly solve mu = s + mu C.
 U={i for i,s in enumerate(S)if s};stack=list(U)
 while stack:
  v=stack.pop()
  for b in rules[v]:
   for i in b:
    if i not in U:U.add(i);stack.append(i)
 U=sorted(U);eq={i:{i:F(1),-1:-S[i]} for i in U}
 for v in U:
  for b in rules[v]:
   for i in b:eq[i][v]=eq[i].get(v,0)-F(1,2)
 B={}
 for a in eq.values():
  a={i:c for i,c in a.items()if c}
  while any(i>=0 for i in a):
   k=max(i for i in a if i>=0);c=a[k]
   if k not in B:B[k]={i:b/c for i,b in a.items()};break
   for i,b in B[k].items():
    x=a.get(i,0)-c*b
    if x:a[i]=x
    elif i in a:del a[i]
  else:assert not a.get(-1,0)
 assert len(B)==len(U)
 mu=[F(0)]*n
 for i in U:mu[i]=-B[i].get(-1,0)-sum(c*mu[j]for j,c in B[i].items()if j>=0 and j!=i)
 assert all(0<=x<=F(2,3)for x in mu)
 check=list(S)
 for v in U:
  for b in rules[v]:
   for i in b:check[i]+=mu[v]/2
 assert mu==check
 total=sum(mu);rec={'seed':f['seed'],'N':n,'roots':len(roots),'reachable_variables':len(U),'max_expected_copy':str(max(mu,default=0)),'total_expected_copy_count':str(total),'total_expected_float':float(total),'certified_bound_2N_over3':str(F(2*n,3))}
 out.append(rec);print(rec,flush=True)
open(sys.argv[2],'w').write(json.dumps({'scope':'exact finite occupancy of specified uniform branching-copy law, not SAT expectation bound','records':out},indent=2)+'\n')
