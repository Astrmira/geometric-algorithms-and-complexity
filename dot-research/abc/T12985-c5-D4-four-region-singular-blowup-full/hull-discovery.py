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

import sys,json,numpy as np
from scipy.spatial import ConvexHull
d=json.loads(sys.stdin.read());TR=d['site_triangles'];P=np.array([M[t] for t in TR],dtype=float)/np.sqrt(12)
pole=np.array([20200,400,600,214],dtype=float)/20214
assert np.max(np.array(C)@pole)<4/np.sqrt(12)
P=np.vstack((P,pole));H=ConvexHull(P)
FF={tuple(np.flatnonzero(abs(P@e[:-1]+e[-1])<1e-7).tolist()) for e in H.equations}
Ss={tuple(j for j,t in enumerate(TR) if i in T[t]) for i in range(24)}
assert Ss<=FF
print(json.dumps({'all_facets':sorted(FF),'chosen':sorted(Ss),'dist':dict(co.Counter(map(len,FF))),"pole_facets":sum(72 in f for f in FF)},sort_keys=True))
