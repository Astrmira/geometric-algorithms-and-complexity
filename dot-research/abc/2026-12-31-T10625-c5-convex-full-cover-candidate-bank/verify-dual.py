
import json
from itertools import combinations
from functools import lru_cache
from pathlib import Path
D=json.loads(Path('candidate.json').read_text())
n=10
def mask(T):return sum(1<<i for i in T)
P2=list(map(mask,combinations(range(n),2)));pid={p:i for i,p in enumerate(P2)}
Q=list(combinations(range(n),4));qm=list(map(mask,Q));qd=[(mask((a,c)),mask((b,d)))for a,b,c,d in Q];qid=[tuple(pid[x]for x in pair)for pair in qd]
FIVES=list(map(mask,combinations(range(n),5)))
fdata={i:(tuple(F),tuple(choice))for i,F,choice in D['families']}
G=D['triangulations'];B=D['boundary']
assert len(fdata)==320 and len(D['badpairs'])==245 and len(G)==1430
for i,j in D['badpairs']:
 assert all(any(t&S==t for t in fdata[i][0]+fdata[j][0])for S in FIVES)
orders=[]
for lo in range(n):
 for gap in range(n-1):
  hi=(lo+gap+1)%n
  a=[(lo+i)%n for i in range(1,gap+1)];b=[(lo-i)%n for i in range(1,9-gap)]
  for pos in combinations(range(8),len(a)):
   pp=set(pos);ia=iter(a);ib=iter(b)
   orders.append((lo,)+tuple(next(ia)if i in pp else next(ib)for i in range(8))+(hi,))
assert len(orders)==len(set(orders))==2560 and all(o[::-1]in set(orders)for o in orders)
ranks=[{v:i for i,v in enumerate(o)}for o in orders]
T=list(combinations(range(n),3));R=[]
for r in ranks:
 A=sum(1<<i for i,(a,b,c)in enumerate(T)if r[b]>r[a])
 B0=sum(1<<i for i,(a,b,c)in enumerate(T)if r[c]>r[a])
 R.append((A,B0))
def between(a,b,x):return 0<(x-a)%n<(b-a)%n
compat=[];ext_count=ori_count=both_count=ori_ext_fail=0
for i,o in enumerate(orders):
 lo,hi=o[0],o[-1];a,b=R[i];C=0
 for j,p in enumerate(orders):
  u,v=p[0],p[-1];c,d=R[j]
  ex=len({lo,hi,u,v})<4 or between(lo,hi,u)!=between(lo,hi,v)
  ori=not ((a^d)&~(b^c))
  ext_count+=ex;ori_count+=ori;ori_ext_fail+=ori and not ex
  if ex and ori:C|=1<<j;both_count+=1
 compat.append(C)
assert (ext_count,ori_count,ori_ext_fail,both_count)==(5547720,2447704,36188,2411516)
ord_masks=[];y_pattern=[[0]*4 for _ in Q];x_pattern=[]
for oi,r in enumerate(ranks):
 p0=p1=0;pat=[]
 for qi,q in enumerate(Q):
  a,b,c,d=q;e=mask((min(q,key=r.get),max(q,key=r.get)))
  if e==qd[qi][0]:p0|=1<<qi
  if e==qd[qi][1]:p1|=1<<qi
  x=(1 if r[c]>r[a]else 0)|(2 if r[d]>r[b]else 0);pat.append(x);y_pattern[qi][x]|=1<<oi
 ord_masks.append((p0,p1));x_pattern.append(pat)
def fforce(F):
 a=b=0
 for q,Qm in enumerate(qm):
  d0,d1=qd[q]
  if any(t&Qm==d0 for t in F):a|=1<<q
  if any(t&Qm==d1 for t in F):b|=1<<q
 assert not a&b
 return a,b
def eforce(E):
 a=b=0
 for q,(e,f)in enumerate(qid):
  if E>>e&1:a|=1<<q
  if E>>f&1:b|=1<<q
 assert not a&b
 return a,b
ft={i:fforce(F)for i,(F,C)in fdata.items()};et=[eforce(E)for E in G]
def acyclic(E):
 adj=[[]for _ in P2];deg=[0]*len(P2)
 for q,s in E:
  u,v=qid[q][1-s],qid[q][s];adj[u].append(v);deg[v]+=1
 stack=[i for i in range(len(P2))if not deg[i]];count=0
 while stack:
  u=stack.pop();count+=1
  for v in adj[u]:
   deg[v]-=1
   if not deg[v]:stack.append(v)
 return count==len(P2)
@lru_cache(None)
def screen(c0,c1):
 E=[(q,s)for q in range(len(Q))for s,c in enumerate((c0,c1))if c>>q&1]
 dag=acyclic(E)
 P=[i for i,(d0,d1)in enumerate(ord_masks)if not (c0&d0 or c1&d1)]
 M=sum(1<<i for i,(d0,d1)in enumerate(ord_masks)if not(c0&d1 or c1&d0))
 coord=0;wit=None
 if dag:
  for i in P:
   Y=compat[i]&M
   if not Y:continue
   coord=1
   for q,s in E:
    pat=x_pattern[i][q];sw=((pat&1)<<1)|((pat&2)>>1)
    if s==1:sw^=3
    Y&=~y_pattern[q][sw]
    if not Y:break
   if Y:
    wit=[i,(Y&-Y).bit_length()-1];break
 return len(E),int(dag),len(P),M.bit_count(),coord,wit
tr=[];tri=[]
for i,j in D['badpairs']:
 a,b=ft[i];c,d=ft[j];c0,c1=a&c,b&d
 tr.append([i,j,hex(c0),hex(c1),screen(c0,c1)])
 for x in fdata[i][1]:
  for y in fdata[j][1]:
   if G[x]&G[y]&~B:continue
   A0,A1=a|et[x][0],b|et[x][1];B0,B1=c|et[y][0],d|et[y][1]
   assert not (A0&A1 or B0&B1)
   c0,c1=A0&B0,A1&B1
   tri.append([i,j,x,y,hex(c0),hex(c1),screen(c0,c1)])
assert len(tr)==245 and len(tri)==325
assert all(r[-1][1] and r[-1][2] and r[-1][3] and r[-1][4] and r[-1][5]is not None for r in tr+tri)
def orbit(i,j):
 def transform(t,s,r):
  return mask((r+s*x)%n for x in range(n)if t>>x&1)
 return min(tuple(sorted((tuple(sorted(transform(t,s,r)for t in fdata[i][0])),tuple(sorted(transform(t,s,r)for t in fdata[j][0])))))for s in(-1,1)for r in range(n))
orbits={}
for i,j in D['badpairs']:orbits.setdefault(orbit(i,j),[]).append((i,j))
assert len(orbits)==14 and sorted(map(len,orbits.values()))==[5,10,10]+[20]*11
print(json.dumps(dict(extreme=ext_count,orientation=ori_count,orientation_extreme_fail=ori_ext_fail,combined=both_count,triples=tr,tri_combinations=tri,orbits=list(orbits.values())),separators=(',',':')))
