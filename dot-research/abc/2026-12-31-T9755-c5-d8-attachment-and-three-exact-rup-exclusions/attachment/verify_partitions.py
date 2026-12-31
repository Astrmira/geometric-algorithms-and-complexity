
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
    if t in ext and len(L[t])>2 and all(x<8 for x in L[t]):raise Stop("external_forced_internal")
    if len(L[t])==3 and before<3:todo.append(t)
  for q,e in new:addQ(q,e)
  while todo:
   t=todo.pop()
   for p in C(sorted(L[t]),2):addQ(t+p,t)
  rind=Counter(x for q in Q for x in C(q,3))
  if max(rind.values())>2:raise Stop("ridge_overfull")
  # If whole known Q component closed, all actual P facets lie in it.
  if set(rind.values())=={2}:raise Stop("component_closes_on8")

 # enumerate complete internal statuses as before then all canonical external partitions.
 intstates=[]
 def sub(Q,S,L,ext):
  i=next((e for e in ti if len(L[e])<3 and e not in ext),None)
  if i is None:intstates.append((Q,S,L,ext));return
  sub(set(Q),dict(S),deepcopy(L),ext|{i})
  for w in range(8):
   if w in L[i]or w in i:continue
   q=set(Q);s=dict(S);l=deepcopy(L)
   try:closure(q,s,l,ext,[(i+(a,w),i)for a in L[i]])
   except Stop:continue
   sub(q,s,l,ext)
 Q=set();S={};L=defaultdict(set);closure(Q,S,L,set(),list(zip(F,ti)));sub(Q,S,L,set())
 cnt=Counter();reject=Counter();nodes=0;result=[]
 def assign(Q,S,L,ext,ls,pmax):
  global nodes
  nodes+=1
  i=next((e for e in ti if e in ext and len(L[e])<3),None)
  if i is None:
   # derive group actual assigned labels; each t-ext link third must outside, check
   lab=[(e,next(v for v in L[e]if v>=8))for e in sorted(ls)]
   # All currently-known W d/r/status can be extended to allowed degree pair?
   for v in range(8,16):
    d=sum(v in e for e in S);h=sum(v in e and x for e,x in S.items());n=d-h
    choices=[(11,6),(14,8)]+([(8,4)]if ci==8 else[])
    if not any(D>=d and H>=h and D-H>=n for D,H in choices):
     reject["exterior_degree_capacity"]+=1;return
   # exact delta-based degrees for U
   for v in range(8):
    delta=sum(v in q and v not in FA[q]for q in F)
    d=sum(v in e for e in S);h=sum(v in e and x for e,x in S.items());n=d-h
    if not any((2*D-4-delta)%3==0 and (2*D-4-delta)//3>=h and D-(2*D-4-delta)//3>=n for D in range(max(5,d),16)):
     reject["internal_degree_capacity"]+=1;return
   # If an entirely known true-edge five-clique contains no possible true
   # triangle given H-status and saturated links, it is a safe five.
   badT={tuple(sorted(set(F[i])&set(F[(i+1)%8])))for i in range(8)}
   for J in C(range(16),5):
    if any(e not in S for e in C(J,2)):continue
    possible=False
    for t in C(J,3):
     he=[e for e in C(t,2)if S[e]]
     if len(he)>1:continue
     if not he:
      if t in badT:possible=True;break
     else:
      e=he[0];v=next(x for x in t if x not in e)
      if len(L[e])<3 or v in L[e]:possible=True;break
    if not possible:reject["known_safe5"]+=1;return
   z=dict(assign=lab,Q=sorted(Q),H=sorted(e for e,x in S.items()if x),N=sorted(e for e,x in S.items()if not x))
   result.append(z);cnt[(len(ls),pmax-7)]+=1;return
  for w in range(8,min(pmax+2,16)):
   q=set(Q);s=dict(S);l=deepcopy(L)
   try:closure(q,s,l,ext-{i},[(i+(a,w),i)for a in L[i]])
   except Stop as e:reject[e.args[0]]+=1;continue
   assign(q,s,l,ext-{i},ls,max(pmax,w))
 for Q,S,L,ext in intstates:assign(set(Q),dict(S),deepcopy(L),set(ext),set(ext),7)
 result.sort(key=lambda z:(len(z["assign"]),z["assign"],z["Q"]))
 raw=(json.dumps(result,separators=(',',':'),sort_keys=True)+'\n').encode()
 print("PARTITIONS",ci,"intstates",len(intstates),"nodes",nodes,"count",len(result),"dist",sorted(cnt.items()),"rejections",reject,"SHA",len(raw),hashlib.sha256(raw).hexdigest(),flush=True)
