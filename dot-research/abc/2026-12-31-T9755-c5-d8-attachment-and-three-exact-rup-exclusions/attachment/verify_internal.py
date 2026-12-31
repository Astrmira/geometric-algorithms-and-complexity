
from itertools import combinations as C
from collections import Counter,defaultdict
from copy import deepcopy
import json,hashlib
B0=[[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,3,5],[0,3,5,6],[2,3,5,6],[2,3,6,7],[0,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,3,5],[0,3,5,6],[3,5,6,7],[2,3,6,7],[0,2,3,6]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[1,3,4,6],[1,3,4,7],[0,1,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[3,4,6,7],[1,3,6,7],[0,1,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,5,6],[3,5,6,7],[2,3,6,7],[0,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[2,5,6,7],[2,3,5,7],[1,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[3,5,6,7],[2,3,6,7],[1,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,4,5,6],[3,4,5,6],[3,4,6,7],[2,3,6,7],[1,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,4,5,6],[3,4,5,6],[3,5,6,7],[2,3,5,7],[1,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,4,5,6],[4,5,6,7],[3,5,6,7],[2,3,6,7],[1,2,3,7]]]
class Stop(Exception):pass
for ci in range(3,10):
 F=[tuple(q)for q in B0[ci]];ti=[tuple(x for x in q if not(x in F[(i-1)%8]and x in F[(i+1)%8]))for i,q in enumerate(F)];FA=dict(zip(F,ti))
 def closure(Q,S,L,ext,new):
  todo=[]
  def put(e,s):
   e=tuple(sorted(e))
   if e in S and S[e]!=s:raise Stop("edge_status")
   S[e]=s
  def addQ(q,e):
   q=tuple(sorted(q))
   if q in FA:
    if tuple(e)!=FA[q]:raise Stop("bad_wrong_tight")
    hh={tuple(e)}
   else:hh={tuple(e),tuple(x for x in q if x not in e)}
   Q.add(q)
   for p in C(q,2):put(p,1 if p in hh else 0)
   for t in hh:
    before=len(L[t]);L[t].update(x for x in q if x not in t)
    if len(L[t])>3:raise Stop("tight_link_overflow")
    if t in ext and len(L[t])>2:raise Stop("external_forced_internal")
    if len(L[t])==3 and before<3:todo.append(t)
  for q,e in new:addQ(q,e)
  while todo:
   t=todo.pop()
   for p in C(sorted(L[t]),2):addQ(t+p,t)
  rind=Counter(x for q in Q for x in C(q,3))
  if max(rind.values())>2:raise Stop("ridge_overfull")
  # If whole known Q component closed, all actual P facets lie in it.
  if set(rind.values())=={2}:raise Stop("component_closes_on8")
 nodes=0;reject=Counter();out=[]
 def rec(Q,S,L,ext):
  global nodes
  nodes+=1
  i=next((e for e in ti if len(L[e])<3 and e not in ext),None)
  if i is None:
   out.append(dict(ext=sorted(ext),Q=sorted(Q),H=sorted(e for e,s in S.items()if s),N=sorted(e for e,s in S.items()if not s),L=sorted((e,sorted(l))for e,l in L.items())))
   return
  assert len(L[i])==2
  rec(set(Q),dict(S),deepcopy(L),ext|{i})
  for w in range(8):
   if w in L[i]or w in i:continue
   q=set(Q);s=dict(S);l=deepcopy(L)
   try:
    closure(q,s,l,ext,[(i+(a,w),i)for a in L[i]])
   except Stop as e:reject[e.args[0]]+=1;continue
   rec(q,s,l,ext)
 Q=set();S={};L=defaultdict(set);closure(Q,S,L,set(),list(zip(F,ti)))
 rec(Q,S,L,set());out.sort(key=lambda x:(len(x["ext"]),x["ext"],x["Q"]))
 # deduplicate exact state as different internal branch order not used
 raw=(json.dumps(out,separators=(',',':'),sort_keys=True)+'\n').encode()
 print('INTERNAL',ci,'nodes',nodes,'states',len(out),'ext',Counter(len(z["ext"])for z in out),'reject',reject,'sha',len(raw),hashlib.sha256(raw).hexdigest(),flush=True)
 for z in out[:4]:print("CASE",ci,len(z['ext']),z['ext'],len(z['Q']),z['H'],flush=True)
