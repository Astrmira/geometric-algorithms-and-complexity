import json,collections,numpy as np
from scipy.optimize import linear_sum_assignment
pairs=json.load(open('b2_3729_rti_bms_pairs.json'));rs=json.load(open('b2_3729_rti_bms_result.json'))
def failure(rows,x):return sum(not any(x[v]==b for v,b in r) for r in rows)
def run(rows,x):
 n=len(x);obs=sorted({v for r in rows for v,b in r});vi={v:i for i,v in enumerate(obs)}
 trueadj={v:[] for v in obs}
 for j,r in enumerate(rows):
  for v,b in r:
   if x[v]==b:trueadj[v].append(j)
 match={};rv={}
 def aug(v,seen):
  for j in trueadj[v]:
   if j in seen:continue
   seen.add(j)
   if j not in rv or aug(rv[j],seen):
    rv[j]=v;match[v]=j;return True
  return False
 for v in obs:assert aug(v,set())
 assert len(match)==len(obs) and len(rv)==len(obs)
 occupancy=set(rv);literal=[]
 opt=[]
 for j,r in enumerate(rows):
  if j in occupancy:opt.append(['occupancy',j])
  else:
   true=[(v,b) for v,b in r if x[v]==b]
   v,b=min(true if true else r)
   literal.append((v,b));opt.append(['literal',v,b])
 count=collections.Counter(literal)
 A=np.full((len(obs),len(rows)),10**8,dtype=np.int64)
 edge={}
 for j,r in enumerate(rows):
  for v,b in r:
   c=int(j in occupancy)+count[v,b]
   A[vi[v],j]=-c;edge[v,j]=b
 a,b=linear_sum_assignment(A);assert len(a)==len(obs)
 y=x.copy();chosen=[]
 for z,j in zip(a,b):
  v=obs[int(z)];j=int(j);assert (v,j) in edge;y[v]=edge[v,j];chosen.append([v,j])
 reward=-int(A[a,b].sum());surrogate=len(rows)-reward
 old=failure(rows,x);new=failure(rows,y)
 assert new<=surrogate<=old
 return dict(before=old,after=new,surrogate=surrogate,obs=len(obs),initial_matching=[[v,j] for v,j in sorted(match.items())],chosen_matching=chosen,policy=opt,actual_word=y,flips=sum(a!=b for a,b in zip(x,y)))
out=[]
for o in rs:
 if not o['B']['after']:continue
 p=pairs[o['idx']];a=run(p[o['side']]['rows'],o['B']['word']);a.update(pair=p['pair'],side=o['side']);out.append(a);print({k:v for k,v in a.items() if k not in ('initial_matching','chosen_matching','policy','actual_word')},flush=True)
json.dump(out,open('b2_3741_rti_bms_matching_row_majorizer_result.json','w'))
