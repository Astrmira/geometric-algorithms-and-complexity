#!/usr/bin/env python3
from itertools import combinations,combinations_with_replacement
from collections import defaultdict
checks=slots=pairchecks=0
def ck(x):
 global checks
 assert x;checks+=1
def ideal(rows):return frozenset((u,c+1) for c,w in enumerate(rows) for u in range(1,w+1))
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
  O=[];src=defaultdict(list);snk=defaultdict(list)
  for d0 in combinations_with_replacement(range(a),b-1):
   d=tuple(reversed(d0));D=ideal(d);w=word(D,a-1,b-1);Q=fromword('H'+w+'V')
   O.append((Q,D))
   x=w+'V';y='H'+w
   for i,t in enumerate(x):
    if t=='V':src[x[:i]+'H'+x[i+1:]].append(Q)
   for i,t in enumerate(y):
    if t=='H':snk[y[:i]+'V'+y[i+1:]].append(Q)
  for s,L in src.items():
   A=[]
   for k,t in enumerate(s):
    if t!='H':continue
    z=s[:k]+'V'+s[k+1:]
    if z[-1]!='V':continue
    A.append((k,fromword('H'+z)))
   ck(set(Q for k,Q in A)==set(L));slots+=1
   for (k,U),(l,V) in combinations(A,2):
    ck(U<V);v0=s[:k].count('V');v1=s[:l].count('V')
    ck(all(b-v1<=c<=b-v0 for u,c in V-U));pairchecks+=1
  for v,L in snk.items():
   A=[]
   for k,t in enumerate(v):
    if t!='V':continue
    z=v[:k]+'H'+v[k+1:]
    if z[0]!='H':continue
    A.append((k,fromword(z+'V')))
   ck(set(Q for k,Q in A)==set(L));slots+=1
   for (k,U),(l,V) in combinations(A,2):
    ck(V<U);h0=v[:k].count('H');h1=v[:l].count('H')
    ck(all(h0+1<=u<=h1+1 for u,c in U-V));pairchecks+=1
  for (U,D),(V,F) in combinations(O,2):
   ck(frozenset((u-1,c-1) for u,c in U-V)==D-F);ck(frozenset((u-1,c-1) for u,c in V-U)==F-D)
   pairchecks+=1
print('EXACT PASS',slots,'slot incidence',pairchecks,'pairs',checks,'assertions')
