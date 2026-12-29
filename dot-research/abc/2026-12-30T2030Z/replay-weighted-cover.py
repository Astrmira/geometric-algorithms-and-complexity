from itertools import combinations
from collections import Counter
import random,json
R=random.Random(49355);C=Counter()
# Exact cap1 b=3 blossom arithmetic for all simple 4-regular incidence profiles.
for s in range(51):
 for e in range(min(2*s,s*(s-1)//2)+1):
  for f in range(4*s-2*e+1):
   assert 7*(e+f)<=10*((3*s+f)//2)
   C['exact_blossom_profile_checks']+=1
def optimum(f,edgeweights,private):
 vals=[10**30]*(1<<f);vals[0]=0
 records=[((1<<i)|(1<<j),w)for (i,j),w in edgeweights.items()]
 records.extend((1<<i,w)for i,l in enumerate(private)for w in l)
 for mask,w in records:
  old=vals[:]
  for q,c in enumerate(old):
   if c+w<vals[q|mask]:vals[q|mask]=c+w
 return vals[-1],sum(edgeweights.values())+sum(sum(l)for l in private)
match=[]
for r in range(5):
 pairs=[(5,r)]+[((r+i)%5,(r-i)%5)for i in [1,2]]
 pairs={tuple(sorted(q))for q in pairs};assert len({k for q in pairs for k in q})==6
 assert all(not (pairs&old) for old in match)
 match.append(pairs)
assert len(set().union(*match))==15
def verify_completion(f,edgeweights,private):
 edges={}
 def put(a,b,w):
  e=tuple(sorted((a,b)));assert a!=b and e not in edges;edges[e]=w
 for t in range(6):
  for (i,j),w in edgeweights.items():put((i,t),(j,t),w)
 for i,l in enumerate(private):
  for r,w in enumerate(l):
   for a,b in match[r]:put((i,a),(i,b),2*w)
 deg=Counter(k for e in edges for k in e)
 assert len(deg)==6*f and all(x==4 for x in deg.values())
 assert sum(edges.values())==6*(sum(edgeweights.values())+sum(sum(l)for l in private))
 C['simple_regular_completions']+=1;C['completion_vertices']+=len(deg);C['completion_edges']+=len(edges)
for f in range(1,12):
 for k in range(100):
  E=list(combinations(range(f),2));R.shuffle(E);degree=[0]*f;W={}
  for a,b in E:
   if degree[a]<4 and degree[b]<4 and R.random()<R.uniform(.2,.95):
    W[a,b]=R.randrange(0,50);degree[a]+=1;degree[b]+=1
  private=[[R.randrange(0,50) for j in range(4-degree[i])] for i in range(f)]
  a,w=optimum(f,W,private);assert 10*a<=3*w
  verify_completion(f,W,private)
  C['exact_weighted_cover_stocks']+=1
W={e:1 for e in combinations(range(5),2)};private=[[] for _ in range(5)]
assert optimum(5,W,private)==(3,10);verify_completion(5,W,private)
C['sharp_K5_weighted_control']+=1
print(json.dumps(dict(C),sort_keys=True))
