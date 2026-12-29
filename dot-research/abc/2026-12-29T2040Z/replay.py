#!/usr/bin/env python3
"""Ninth-site extension exclusion from the complete necessary C4 eight atlas."""
from itertools import combinations as C,permutations as P
from collections import defaultdict
W=[215983604105390,247415886053887,247965641867775,1653244581380607,9081999628173343,9081999632367647,9082137067126815]
T=sorted(C(range(8),3),key=lambda t:(t[2],t[0]));tn={t:i for i,t in enumerate(T)}
pairs=list(C(range(8),2));pn={e:i for i,e in enumerate(pairs)}
def parity(t):return sum(a>b for a,b in C(t,2))%2
TS=[[(tn[tuple(sorted(p[i] for i in t))],parity(tuple(p[i] for i in t))) for t in T] for p in P(range(8))]
def sign(w,t):return ((w>>tn[tuple(sorted(t))])&1)^parity(t)
def orbit(w):
 o={sum((((w>>i)&1)^z)<<k for k,(i,z) in enumerate(ts)) for ts in TS}
 return o|{v^((1<<56)-1) for v in o}
allows=defaultdict(set);totals=[]
for w in W:
 o=orbit(w);totals.append(len(o))
 for v in o:allows[v&((1<<35)-1)].add(v>>35)
print('8 labeled orbit sizes',totals,'union codes',sum(len(x) for x in allows.values()),'fixed7 prefixes',len(allows),flush=True)
def extend(w):
 masks=[];allowed=[]
 for d in range(8):
  S=[i for i in range(8) if i!=d]+[8]
  fix=sum(sign(w,tuple(S[i] for i in t))<<k for k,t in enumerate(T) if 7 not in t)
  var=[pn[tuple(S[i] for i in t if i!=7)] for t in T if 7 in t]
  assert len(var)==21 and fix in allows
  masks.append(sum(1<<j for j in var))
  allowed.append({sum(((v>>k)&1)<<j for k,j in enumerate(var)) for v in allows[fix]})
 d0=min(range(8),key=lambda d:len(allowed[d]))
 missing=[j for j in range(28) if not(masks[d0]>>j&1)]
 assert len(missing)==7
 count=0;sol=[]
 for x0 in allowed[d0]:
  for b in range(1<<7):
   x=x0+sum(((b>>k)&1)<<j for k,j in enumerate(missing))
   count+=1
   if all((x&masks[d]) in allowed[d] for d in range(8)):sol.append(x)
 return [len(x) for x in allowed],count,sol
T9=sorted(C(range(9),3),key=lambda t:(t[2],t[0]));t9={t:i for i,t in enumerate(T9)};E9=list(C(range(9),2))
def crossing_bip(w,x):
 v=w|(x<<56);adj=defaultdict(list);col={}
 def sg(t):return ((v>>t9[tuple(sorted(t))])&1)^parity(t)
 for e,f in C(E9,2):
  a,b=e;c,d=f
  if len(set(e+f))<4:continue
  if sg((a,b,c))!=sg((a,b,d)) and sg((c,d,a))!=sg((c,d,b)):
   adj[e].append(f);adj[f].append(e)
 for e in adj:
  if e in col:continue
  col[e]=0;todo=[e]
  while todo:
   u=todo.pop()
   for z in adj[u]:
    if z in col:
     if col[z]==col[u]:return False
    else:col[z]=1-col[u];todo.append(z)
 return True
total=0;totb=0;ct=0
for i,w in enumerate(W):
 ns,n,sol=extend(w);b=[x for x in sol if crossing_bip(w,x)]
 total+=len(sol);totb+=len(b);ct+=n
 print(i,'deletion patterns',ns,'trial extensions',n,'local candidates',len(sol),'bipartite',len(b),b,flush=True)
assert totals==[80640]*7 and sum(len(x) for x in allows.values())==564480 and len(allows)==149520
assert ct==2048 and total==0 and totb==0
print('total',ct,total,totb)
