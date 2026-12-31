
from itertools import combinations as C,permutations
from collections import Counter,defaultdict
import json,hashlib
B0=[[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,3,5],[0,3,5,6],[2,3,5,6],[2,3,6,7],[0,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,3,5],[0,3,5,6],[3,5,6,7],[2,3,6,7],[0,2,3,6]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[1,3,4,6],[1,3,4,7],[0,1,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[3,4,6,7],[1,3,6,7],[0,1,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,5,6],[3,5,6,7],[2,3,6,7],[0,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[2,5,6,7],[2,3,5,7],[1,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[3,5,6,7],[2,3,6,7],[1,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,4,5,6],[3,4,5,6],[3,4,6,7],[2,3,6,7],[1,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,4,5,6],[3,4,5,6],[3,5,6,7],[2,3,5,7],[1,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,4,5,6],[4,5,6,7],[3,5,6,7],[2,3,6,7],[1,2,3,7]]]
def test(F,ti,a,b):
 FA={tuple(q):t for q,t in zip(F,ti)};badT={tuple(sorted(set(F[i])&set(F[(i+1)%8])))for i in range(8)}
 S={};Q=set();L=defaultdict(set);todo=[]
 class Stop(Exception):pass
 def put(e,s):
  e=tuple(sorted(e))
  if e in S and S[e]!=s:raise Stop(("status",e,S[e],s))
  S[e]=s
 def addQ(q,e=None):
  q=tuple(sorted(q))
  H=FA.get(q)
  if H is not None:
   if e is not None and tuple(e)!=H:raise Stop(("bad_wrong_tight",q,e,H))
   he={H}
  else:
   assert e is not None
   he={tuple(e),tuple(x for x in q if x not in e)}
  # ensure repeated good-Q addition agrees
  for p in C(q,2):put(p,1 if p in he else 0)
  Q.add(q)
  for t in he:
   old=len(L[t]);L[t].update(x for x in q if x not in t)
   if len(L[t])>3:raise Stop(("link_many",t,sorted(L[t])))
   if len(L[t])==3 and old<3:todo.append(t)
 def close():
  while todo:
   e=todo.pop()
   for f in C(sorted(L[e]),2):addQ(e+f,e)
 try:
  for q,t in FA.items():addQ(q,t)
  close()
  # w=8, all four A neighbors true tight; each equator B except corresponding b_i.
  w=8
  for i in range(4):
   e=tuple(sorted((w,a[i])))
   for f in C(sorted(b[j]for j in range(4)if j!=i),2):addQ(e+f,e)
  close()
  assert len(set(a+b))==8
  # True cap triple a0,a1,a2 with (at least) two bad complement pairs.
  z=tuple(sorted(a[:3]))
  # all A pairs true via completions; every genuine true triangle at most1 tight edge.
  he=[e for e in C(z,2)if S.get(e)==1]
  assert all(e in S for e in C(z,2))
  if len(he)>1:raise Stop(("cap_adjacent_tight",z))
  if not he:
   if z not in badT:raise Stop(("not_bad_triangle",z))
  else:
   e=he[0];L[e].add(next(v for v in z if v not in e))
   if len(L[e])>3:raise Stop(("cap_link_tight",z,e))
   if len(L[e])==3:todo.append(e);close()
  return ("remains",len(Q))
 except Stop as s:return s.args[0]
for ci,F0 in enumerate(B0):
 F=[tuple(q)for q in F0];ti=[tuple(x for x in q if not (x in F[(i-1)%8]and x in F[(i+1)%8]))for i,q in enumerate(F)]
 cnt=Counter();rem=[]
 for i,j in C(range(8),2):
  H1,H2=set(ti[i]),set(ti[j]);A1,A2=set(F[i])-H1,set(F[j])-H2
  if len(H1&H2)!=1 or len(A1&A2)!=1 or (H1|H2)&(A1|A2):continue
  a0=next(iter(A1&A2));a1=next(iter(A1-A2));a2=next(iter(A2-A1));b3=next(iter(H1&H2));b2=next(iter(H1-H2));b1=next(iter(H2-H1))
  # q_i completion for A0,A1 has B2,B3; q_j for A0,A2 has B1,B3.
  used={a0,a1,a2,b1,b2,b3};U=[x for x in range(8)if x not in used]+[9,10]
  for a3,b0 in permutations(U,2):
   # exterior labels symmetric; no use of10 without9 (but both if both exterior)
   if 10 in (a3,b0)and 9 not in (a3,b0):continue
   if a3==10 and b0==9:continue
   ans=test(F,ti,[a0,a1,a2,a3],[b0,b1,b2,b3]);cnt[ans[0]]+=1
   if ans[0]=='remains':rem.append((i,j,[a0,a1,a2,a3],[b0,b1,b2,b3],ans))
 print('LOCAL_W8',ci,cnt,rem)
