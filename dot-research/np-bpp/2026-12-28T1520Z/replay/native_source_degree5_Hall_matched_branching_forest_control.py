# Raw majority-gauge bounded-positive occurrence Hall policy, finite exact matching witness controls.
import json,sys,collections,numpy as np
from scipy.optimize import linear_sum_assignment
out=[]
for f in json.load(open(sys.argv[1]))['formulas']:
 C=f['clauses'];n=max(abs(l)for c in C for l in c);cnt=collections.Counter(l for c in C for l in c);minor={i:1 if cnt[i]<cnt[-i] else -1 for i in range(1,n+1)}
 T=[(set(abs(l)-1 for l in c if l*minor[abs(l)]<0),set(abs(l)-1 for l in c if l*minor[abs(l)]>0)) for c in C]
 D=[];rootids=[];children=[[]for _ in range(n)]
 for r,(a,b)in enumerate(T):
  if len(b)>=2:
   j=len(D);D.append((r,sorted(b)))
   if len(b)==3:rootids.append(j)
   else:children[next(iter(a))].append(j)
 occ=collections.Counter(i for r,b in D for i in b);assert max(occ.values(),default=0)<=2 and all(len(b)>=2 for r,b in D)
 # Standard augmenting path (Hall certificate directly verifies full matching)
 own={};M={}
 def aug(j,seen):
  for i in D[j][1]:
   if i in seen:continue
   seen.add(i)
   if i not in own or aug(own[i],seen):own[i]=j;M[j]=i;return True
  return False
 for j in range(len(D)):assert aug(j,set())
 def evaluate(M):
  assert len(M)==len(D) and len(set(M.values()))==len(M) and all(M[j]in D[j][1]for j in M)
  S=set(M[j]for j in rootids);todo=list(S);par=[]
  while todo:
   v=todo.pop()
   for j in children[v]:
    i=M[j];assert i not in S;S.add(i);todo.append(i);par.append((v,i))
  assert len(S)==len(rootids)+len(par)
  bad=[r for r,(a,b)in enumerate(T)if a<=S and not b&S]
  x=[int((minor[i+1]>0)==(i in S))for i in range(n)]
  assert len(bad)==sum(not any(bool(x[abs(l)-1])==(l>0)for l in c)for c in C)
  return {'flips':len(S),'actual_unsat':len(bad),'assignment':x}
 a=evaluate(M)
 # Cost of all matched child variables (upper owner-side additive risk, not actual defect).
 cost=np.array([sum(i in a for a,b in T if len(b)<=1)for i in range(n)],dtype=np.int64);A=np.full((len(D),n),1000000,dtype=np.int64)
 for j,(_,b)in enumerate(D):
  for i in b:A[j,i]=cost[i]
 ii,jj=linear_sum_assignment(A);assert len(ii)==len(D) and sum(A[ii,jj])<1000000
 MM={int(j):int(i)for j,i in zip(ii,jj)};b=evaluate(MM)
 r={'seed':f['seed'],'N':n,'demand_count':len(D),'root_count':len(rootids),'unweighted_full_matching':a,'weighted_full_matching':b,'weighted_matched_total_risk':int(sum(A[ii,jj]))}
 out.append(r);print({k:v for k,v in r.items()if not isinstance(v,dict)},a['actual_unsat'],b['actual_unsat'],flush=True)
open(sys.argv[2],'w').write(json.dumps({'scope':'fixed source-only Hall matching forest policy exact valid type2+root union, actual residual defects independently checked; no generic expected bound','records':out},indent=2)+'\n')
