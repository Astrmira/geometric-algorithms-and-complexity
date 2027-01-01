#!/usr/bin/env python3
from itertools import combinations,combinations_with_replacement
from collections import defaultdict
checks=cases=skips=0
def ck(x):
 global checks
 assert x;checks+=1
def ideal(rows):return frozenset((u,c+1) for c,w in enumerate(rows) for u in range(1,w+1))
def cols(Q,a,b):return tuple(sum((u,c) in Q for c in range(1,b+1)) for u in range(1,a+1))
def transpose(Q):return frozenset((c,u) for u,c in Q)
def word(Q,a,b):
 h=[sum((u,c) in Q for u in range(1,a+1)) for c in range(1,b+1)]
 w='';x=0
 for v in reversed(h):w+='H'*(v-x)+'V';x=v
 return w+'H'*(a-x)
def fromword(w):
 x=0;h=[]
 for s in w:
  if s=='H':x+=1
  else:h.append(x)
 return ideal(tuple(reversed(h)))
for a in range(1,8):
 for b in range(1,8):
  SRC=defaultdict(list);SNK=defaultdict(list)
  for d0 in combinations_with_replacement(range(a),b-1):
   d=tuple(reversed(d0));D=ideal(d);e=cols(D,a-1,b-1)
   O=ideal((a,)+tuple(x+1 for x in d));h=(a,)+tuple(x+1 for x in d);k=cols(O,a,b)
   w=word(D,a-1,b-1);ck(word(O,a,b)=='H'+w+'V')
   S=[ideal(h[:j]+d[j:]) for j in range(b)];V=[transpose(ideal(k[:i]+e[i:])) for i in range(a)]
   ck(S[0]==V[0]==D)
   sw={word(q,a,b-1) for q in S};vw={word(q,a-1,b) for q in V}
   x=w+'V';y='H'+w
   ck(sw=={x[:j]+'H'+x[j+1:] for j,t in enumerate(x) if t=='V'})
   ck(vw=={y[:j]+'V'+y[j+1:] for j,t in enumerate(y) if t=='H'})
   for q in sw:SRC[q].append(O)
   for q in vw:SNK[q].append(O)
   for path,dim in (([O]+list(reversed(S)),0),([O]+list(reversed(V)),1)):
    ck(all(v<u for u,v in zip(path,path[1:])))
    # Any subset of intermediate slots retained; exact rank interval union.
    for bits in range(1<<(len(path)-2)):
     Q=[path[0]]+[p for i,p in enumerate(path[1:-1]) if bits>>i&1]+[path[-1]]
     Diffs=[x-y for x,y in zip(Q,Q[1:])]
     ck(all(Diffs));ck(all(max(x[dim] for x in u)<=min(x[dim] for x in v) for u,v in zip(Diffs,Diffs[1:])))
     skips+=1
   cases+=1
  for s,L in SRC.items():
   ck(len(L)==(a if s[-1]=='V' else 1));ck(all(x<y or y<x for x,y in combinations(L,2)))
  for v,L in SNK.items():
   ck(len(L)==(b if v[0]=='H' else 1));ck(all(x<y or y<x for x,y in combinations(L,2)))
print('EXACT PASS',cases,'skip choices',skips,'assertions',checks)
