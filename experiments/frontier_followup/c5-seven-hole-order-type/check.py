from itertools import combinations as choose
def sub(x,y):return tuple(a-b for a,b in zip(x,y))
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def cross(x,y):
 a,b,c=x;d,e,f=y
 return b*f-c*e,c*d-a*f,a*e-b*d
P = [(22496262, -7103429, -18860323), (-18611799, 7451158, 1046397), (-9578434, -28068788, 33498060), (21232946, 6215046, 15356826), (17146781, -10876811, -16707330), (5415916, -18220921, 8179711), (43673553, 11477698, 29775872), (870141, 7798634, 4403223), (-14137626, 8648041, 866952), (5006989, 7009584, 6959508), (-26074734, 17854047, -5916454), (15453906, 5944092, 12383282), (8350758, -13181968, -5131130), (25341124, -6822722, -36341418), (9388375, 2254312, 10461448), (108552, 104365, 117585)]
from functools import lru_cache
from pathlib import Path
@lru_cache(None)
def orient(i,j,k,l):
 a,b,c=(sub(P[v],P[i]) for v in (j,k,l))
 z=dot(a,cross(b,c));assert z;return z>0
def pierce(e,t):
 i,j=e;a,b,c=t
 return orient(a,b,c,i)!=orient(a,b,c,j) and orient(i,j,a,b)==orient(i,j,b,c)==orient(i,j,c,a)
T=list(choose(range(16),3))
D={t:i+1 for i,t in enumerate(T)}
F=[tuple(D[t] for t in choose(f,3))for f in choose(range(16),5)]
neg=set()
for t in T:
 for e in choose(range(16),2):
  if set(e).isdisjoint(t) and pierce(e,t):
   for x in range(16):
    if x not in e+t:
     neg.add(tuple(sorted((-D[t],-D[tuple(sorted(e+(x,)))]))))
F+=sorted(neg)
print('cover',4368,'crossing conflicts',len(neg))
from collections import defaultdict,deque
occ=defaultdict(list)
def insert(c,i):
 for x in c:occ[x].append(i)
for i,c in enumerate(F):insert(c,i)
def conflict(c):
 q=deque([-x for x in c]+[r[0]for r in learnt if len(r)==1])
 seen=set();counts=defaultdict(int)
 while q:
  x=q.popleft()
  if x in seen: continue
  if -x in seen:return True
  seen.add(x)
  for i in occ[-x]:
   counts[i]+=1
   r=F[i]
   if counts[i]==len(r):return True
   if counts[i]==len(r)-1:
    for y in r:
     if -y not in seen:q.append(y);break
    else:return True
 return False
learnt=[]
for line in Path(__file__).with_name("conflict.rup").read_text().splitlines():
 if line.startswith("d "):continue
 *c,z=map(int,line.split())
 assert z==0 and all(1<=abs(x)<=560 for x in c)
 c=tuple(dict.fromkeys(c))
 assert conflict(c),len(learnt)
 insert(c,len(F)); F.append(c);learnt.append(c)
assert learnt[-1]==()
print('RUP additions',len(learnt),'empty clause verified')
