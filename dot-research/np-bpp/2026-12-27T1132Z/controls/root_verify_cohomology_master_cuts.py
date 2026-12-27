"""Independent exact check of stored integer cuts and physical candidate scores;
does not re-solve the cohomology LP dual."""
import json,sys
from fractions import Fraction
raw=json.load(open(sys.argv[1]));a=json.load(open(sys.argv[2]));R=raw['rows'];N=raw['N'];targets=[set(x['selected']) for x in raw['synchronized']]
assert all(all(len(S.intersection(r))==1 for r in R) for S in targets)
def rank(A):
 B={}
 for x in A:
  x=list(map(Fraction,x))
  for p,b in sorted(B.items()):
   k=x[p]
   if k:x=[u-k*v for u,v in zip(x,b)]
  if any(x):
   p=next(i for i,v in enumerate(x) if v);k=x[p];B[p]=[v/k for v in x]
 return len(B)
rows=[];scores=[];checks=0
for s in a['steps']:
 X=set(s['x']['selected']);C=[len(X.intersection(r)) for r in R];assert len(X)==N//3
 D=sum(v%2==0 for v in C);F=sum(abs(v-1) for v in C);assert D==s['x']['D'] and F==s['x']['F']
 c=s['cut'];v=c['a'];rhs=c['rhs'];assert sum(v[i] for i in X)==c['current']<rhs
 for T in targets:assert sum(v[i] for i in T)>=rhs;checks+=1
 rows.append(v);assert rank(rows)==c['rankAfter'];scores.append(D)
assert a['status']=='UNKNOWN_RANK_CAP' and rank(rows)==a['finalRank']+1==a['rankcap']+1;print(json.dumps(dict(n=N,actual_candidate_D=scores,true_target_cut_checks=checks,accepted_feature_rank=a['finalRank'],attempted_rank=rank(rows),status=a['status'])))
