import itertools as it,collections as co
C=[]
for I in it.combinations(range(4),2):
 for s in it.product((-1,1),repeat=2):C.append(tuple(s[I.index(i)] if i in I else 0 for i in range(4)))
dot=lambda a,b:sum(x*y for x,y in zip(a,b))
T=[I for I in it.combinations(range(24),3) if all(dot(C[i],C[j])==1 for i,j in it.combinations(I,2))]
print('triangles',len(T))
bad=[];M=[]
for I in T:
 p=tuple(sum(C[i][j] for i in I) for j in range(4))
 b=[j for j in range(24) if dot(C[j],p)>=4 and j not in I]
 if b:bad.append((I,b))
 M.append(p)
print('extra',len(bad),bad[:3],'site distinct',len(set(M)))
# center adjacency color by coordinate support pairing, three perfect matching classes (pairs ab and complement cd).
P=[{(0,1),(2,3)},{(0,2),(1,3)},{(0,3),(1,2)}]
color=[next(k for k,s in enumerate(P) if tuple(i for i,x in enumerate(c) if x) in s) for c in C]
print('colors',co.Counter(color),all(len(set(color[i] for i in I))==3 for I in T))
# 24 octahedral facets: ± coordinate max1 hyperplanes (eight), plus sign dot=2 (sixteen)
F=[]
for d in range(4):
 for q in (-1,1):F.append(tuple(i for i,c in enumerate(C) if c[d]==q))
for s in it.product((-1,1),repeat=4):F.append(tuple(i for i,c in enumerate(C) if dot(s,c)==2))
print('facets',len(F),co.Counter(map(len,F)),co.Counter(sum(set(I)<=set(f) for f in F) for I in T))

import sys,json
d=json.loads(sys.stdin.read());TR=d['triangles'];Q=set()
for i in d['centers']:
 E={tuple(j for j in T[t] if j!=i):u for u,t in enumerate(TR) if i in T[t]}
 V=sorted(set(sum(map(list,E),[])))
 for J in it.combinations(V,4):
  a=J[0]
  for p in it.permutations(J[1:]):
   cyc=[a,*p];edges=[tuple(sorted((cyc[l],cyc[(l+1)%4]))) for l in range(4)]
   if all(e in E for e in edges):Q.add(tuple(sorted(E[e] for e in edges)))
U={tuple(q) for q in d['linear_unbroken']}
print(json.dumps({'forced_four_cycles':sorted(Q),'unbroken_count':len(U),'forced_count':len(Q),'equal':Q==U,'unexplained':sorted(U-Q),'additional':sorted(Q-U)},sort_keys=True))
