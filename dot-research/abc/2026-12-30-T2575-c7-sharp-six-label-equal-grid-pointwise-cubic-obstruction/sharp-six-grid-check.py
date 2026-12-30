#!/usr/bin/env python3
from itertools import combinations
import json
W="ABCADACEBFBFECDE"
T=[0,1,2,3,4,5,6,7,8,12,13,14,15]
R=[[0,0,1,22208780],[1,1,0,32906280],[2,2,0,90462680],[3,0,2,147500920],[3,0,3,99237000],[4,3,0,201506580],[5,0,3,55928840],[6,2,1,23200100],[6,2,3,56011725],[7,4,1,24667896],[8,1,4,41769090],[9,4,1,4598594],[9,4,2,75917380],[10,2,4,55098120],[11,3,2,1354325],[11,3,4,36311220],[12,4,3,27994560]]
L="ABCDEF"
assert len(W)==16 and len(set(W))==6
assert all(a!=b for a,b in zip(W,W[1:]))
def runs(s):return ''.join(x for i,x in enumerate(s)if i==0 or x!=s[i-1])
P={a+b:runs(''.join(x for x in W if x in (a,b)))for a,b in combinations(L,2)}
assert max(map(len,P.values()))==4
assert ''.join(W[i]for i in T)=="ABCADACEBECDE"
bal=[[0]*4 for _ in L]
for i,a,b,w in R:
 assert W[T[i]]==L[a] and a!=b and w>0
 for d in range(4):
  v=w*T[i]**d
  bal[a][d]+=v;bal[b][d]-=v
assert not any(map(any,bal))
print(json.dumps({"word":W,"times":list(range(16)),"subsequence_times":T,"projections":P,"balance":bal,"weight_sum":sum(r[3]for r in R)},indent=2))
