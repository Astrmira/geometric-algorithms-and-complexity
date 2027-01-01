from itertools import combinations
from sympy import Matrix
import json
out=[]
for n in range(2,6):
 E=list(combinations(range(n),2)); count=full=0;ranks={}
 for G in combinations(E,5):
  if any(sum(v in e for e in G)<2 for v in range(n)):continue
  M=Matrix([[int(v in e) for e in G] for v in range(n)])
  N=M.nullspace();count+=1;ranks[str(M.rank())]=ranks.get(str(M.rank()),0)+1
  if N and all(any(w[e]!=0 for w in N) for e in range(5)):full+=1
 assert full==0
 out.append(dict(vertices=n,support_graphs=count,rank_histogram=ranks,full_support_kernel_graphs=full))
print(json.dumps(out,sort_keys=True))
