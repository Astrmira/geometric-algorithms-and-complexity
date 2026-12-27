#!/usr/bin/env python3
"""Independent raw ID0 compiled triple rank/hull verification. No region re-search."""
from pathlib import Path
import json,hashlib
from collections import Counter,deque
import numpy as np
from scipy.sparse import csr_matrix
from scipy.sparse.csgraph import maximum_bipartite_matching,connected_components
root=Path(__file__).parent;parts=[json.loads((root/f'graph_petrank_ID0_actual_triples_part{i}.json').read_text()) for i in (1,2,3)]
E=[]
for p in parts:
 assert p['offset']==len(E);E+=p['triples']
m=parts[0]['part_size'];assert len(E)==7194 and m==3052 and len({tuple(e) for e in E})==len(E)
assert all(Counter(Counter(e[c] for e in E).values())=={2:1962,3:1090} for c in range(3))
# Verify connected ACTUAL triple incidence (parts distinguished).
G=[[] for _ in range(3*m)]
for a,b,c in E:
 u,v,w=a,m+b,2*m+c;G[u].extend((v,w));G[v].extend((u,w));G[w].extend((u,v))
seen={0};Q=[0]
for u in Q:
 for v in G[u]:
  if v not in seen:seen.add(v);Q.append(v)
assert len(seen)==3*m
M=csr_matrix((np.ones(len(E),dtype=int),([e[0] for e in E],[e[1] for e in E])),shape=(m,m));P=maximum_bipartite_matching(M,perm_type='column');assert min(P)>=0
inv=np.empty(m,dtype=int)
for i,j in enumerate(P):inv[j]=i
A=csr_matrix((np.ones(len(E),dtype=int),([e[0] for e in E],[inv[e[1]] for e in E])),shape=(m,m));_,lab=connected_components(A,directed=True,connection='strong')
allowed=[e for e in E if lab[e[0]]==lab[inv[e[1]]]];assert len(allowed)==len(E)
# Independent by augmented column-rank identity, not the original cycle-path basis.
def rank(cols):
 B={}
 for z in cols:
  while z:
   p=z.bit_length()-1
   if p in B:z^=B[p]
   else:B[p]=z;break
 return len(B)
r0=rank((1<<a)|(1<<(m+b)) for a,b,c in allowed)
r1=rank((1<<a)|(1<<(m+b))|(1<<(2*m+c)) for a,b,c in allowed)
assert 2*m-r0==269 and len(allowed)-r0==1359 and r1-r0==873
print('part size',m,'actual triples',len(E),'allowed all',len(allowed),'component count',2*m-r0,'AB incidence rank',r0,'augmented rank',r1,'variation color rank',r1-r0,'raw SHA',hashlib.sha256(json.dumps(E,separators=(',',':')).encode()).hexdigest())
