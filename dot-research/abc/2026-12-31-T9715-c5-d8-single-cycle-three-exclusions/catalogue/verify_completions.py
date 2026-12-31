
from itertools import combinations as C
from collections import Counter,defaultdict
import json,hashlib,time
V=tuple(range(8));P=list(C(V,4));TR=list(C(V,3));I={t:i for i,t in enumerate(TR)};ft=[tuple(I[t]for t in C(q,3))for q in P];PI={q:i for i,q in enumerate(P)}
B=[[]for t in TR]
for i,lt in enumerate(ft):
 for j in lt:B[j].append(i)
def valid(S):
 F=[P[i]for i in S];E={e for q in F for e in C(q,2)}
 if len(F)!=len(E)-8:return False
 for v in V:
  T=[tuple(x for x in q if x!=v)for q in F if v in q];ed=Counter(e for t in T for e in C(t,2));N={x for t in T for x in t}
  if len(ed)!=3*len(N)-6 or len(T)!=2*len(N)-4 or set(ed.values())!={2}:return False
  for u in N:
   G=defaultdict(set)
   for t in T:
    if u not in t:continue
    a,b=[x for x in t if x!=u];G[a].add(b);G[b].add(a)
   if set(map(len,G.values()))!={2}:return False
   S0={min(G)};todo=list(S0)
   while todo:
    a=todo.pop()
    for b in G[a]-S0:S0.add(b);todo.append(b)
   if S0!=set(G):return False
 return True
def solve(base):
 cnt=[0]*56;S=set(PI[tuple(q)]for q in base)
 for i in S:
  for j in ft[i]:cnt[j]+=1
 A=[i for i in range(70)if i not in S and all(cnt[j]<2 for j in ft[i])]
 nodes=0;sol=[]
 def rec():
  nonlocal nodes
  nodes+=1
  if len(S)>20:return
  best=None
  for j,c in enumerate(cnt):
   if c!=1:continue
   O=[i for i in B[j]if i not in S and all(cnt[k]<2 for k in ft[i])]
   if not O:return
   if best is None or len(O)<len(best):best=O
   if len(best)==1:break
  if best is None:
   if valid(S):sol.append(tuple(sorted(S)))
   return
  for i in best:
   S.add(i)
   for j in ft[i]:cnt[j]+=1
   rec()
   for j in ft[i]:cnt[j]-=1
   S.remove(i)
 rec()
 assert len(sol)==len(set(sol))
 return nodes,sorted(sol)
B0=[[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,3,5],[0,3,5,6],[2,3,5,6],[2,3,6,7],[0,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,3,5],[0,3,5,6],[3,5,6,7],[2,3,6,7],[0,2,3,6]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[1,3,4,6],[1,3,4,7],[0,1,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,4,6],[3,4,6,7],[1,3,6,7],[0,1,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,3,4,5],[0,3,5,6],[3,5,6,7],[2,3,6,7],[0,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[2,5,6,7],[2,3,5,7],[1,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,1,5,6],[0,5,6,7],[3,5,6,7],[2,3,6,7],[1,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,4,5,6],[3,4,5,6],[3,4,6,7],[2,3,6,7],[1,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,4,5,6],[3,4,5,6],[3,5,6,7],[2,3,5,7],[1,2,3,7]],[[0,1,2,3],[0,1,2,4],[0,1,4,5],[0,4,5,6],[4,5,6,7],[3,5,6,7],[2,3,6,7],[1,2,3,7]]];R=[]
for ci,base in enumerate(B0):
 t0=time.time();nodes,X=solve(base);F={tuple(q)for q in base};I0=Counter(t for q in F for t in C(q,3));E0={e for q in F for e in C(q,2)}
 print("CLASS",ci,"basef",len(E0),len(I0),len(F),"nodes",nodes,"completions",len(X),"sizes",Counter(len(x)for x in X),round(time.time()-t0,3),flush=True)
 R.append(X)
raw=(json.dumps(R,separators=(',',':'))+'\n').encode();print("SHA",len(raw),hashlib.sha256(raw).hexdigest())

assert len(raw)==15087 and hashlib.sha256(raw).hexdigest()=='cbb9d68fc85b5438d33174457fb41dce10db40dc1a13b08c5ab30dbf1ef44546'
