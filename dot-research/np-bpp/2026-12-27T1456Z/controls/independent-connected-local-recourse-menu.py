#!/usr/bin/env python3
"""Independent finite actual connected cubic 3DM local recourse parity menu check."""
from collections import Counter
from itertools import permutations

def run(L):
 E=[];blocks=[]
 M=[[-1,2,0],[1,1,0],[1,2,0]]
 for i in range(L):
  ids=[]
  for a in range(3):
   for b in range(3):
    if M[a][b]<0:continue
    ids.append(len(E));E.append((3*i+a,3*i+b,3*i+M[a][b]))
  blocks.append(ids)
 conn=[]
 for i in range(L):conn.append(len(E));E.append((3*i,3*((i+1)%L),3*i+2))
 n=3*L;assert len(E)==3*n and len(set(E))==len(E)
 assert all(set(Counter(t[c] for t in E).values())=={3} for c in range(3))
 adj=[[] for _ in range(n)]
 for j,(a,b,c) in enumerate(E):adj[a].append(j)
 def par(S):
  p=0
  for j in S:p^=1<<E[j][2]
  return p
 target=(1<<n)-1;W={0}
 for i in range(L):v=(1<<(3*i+1))|(1<<(3*i+2));W|={x^v for x in list(W)}
 allPM=[]
 def dfs(a,used,S):
  if a==n:allPM.append(tuple(S));return
  for j in adj[a]:
   b=E[j][1]
   if used>>b&1:continue
   S.append(j);dfs(a+1,used|(1<<b),S);S.pop()
 dfs(0,0,[]);assert {par(S) for S in allPM}=={x^target for x in W}
 # Enumerate true internal menus for each actual boundary's two possible states.
 local=[]
 for i in range(L):
  d={}
  for on in (0,1):
   A=list(range(3*i+on,3*i+3));B=set(A);ms=[]
   for bs in permutations(B):
    edge=[next((j for j in blocks[i] if E[j][0]==a and E[j][1]==b),None) for a,b in zip(A,bs)]
    if None not in edge:ms.append(tuple(edge))
   P={par(S) for S in ms};v=(1<<(3*i+1))|(1<<(3*i+2));assert {p^v for p in P}==P
   d[on]=ms
  local.append(d)
 # Actual source count from complete PM menu: correct any recorded witness by
 # sequentially replacing local internal edges, preserving BOTH boundary edges.
 maxmoves=0;totalmoves=0
 for M0 in allPM:
  S=set(M0);moves=0
  for i in range(L):
   v=(1<<(3*i+1))|(1<<(3*i+2))
   if (par(S)^target)&v:
    on=int(conn[i] in S);assert int(conn[(i-1)%L] in S)==on
    old=S.intersection(blocks[i]);p=par(old);new=next(set(T) for T in local[i][on] if par(T)==p^v)
    S=(S-old)|new;moves+=1
  assert par(S)==target and len(S)==n
  assert all(len({E[j][c] for j in S})==n for c in range(3));maxmoves=max(maxmoves,moves);totalmoves+=moves
 print('blocks',L,'raw triples',len(E),'perfect matchings',len(allPM),'realized parity menu',len({par(S) for S in allPM}),'all witness repairs',len(allPM),'max/total moves',maxmoves,totalmoves)
for L in (2,3,5):run(L)
