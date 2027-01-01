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

import json
def sgn(x):return (x>0)-(x<0)
def det(A):
 if not A:return 1
 return sum((-1)**j*A[0][j]*det([r[:j]+r[j+1:] for r in A[1:]]) for j in range(len(A)))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
NF=[]
for d in range(4):
 for q in (-1,1):NF.append(tuple(q if i==d else 0 for i in range(4)))
NF+=list(it.product((-1,1),repeat=4))
FT=[[j for j,I in enumerate(T) if set(I)<=set(f)] for f in F]
signs={};TF=co.defaultdict(list)
for f,L in enumerate(FT):
 for j in L:
  I=sorted(T[j],key=lambda i:color[i]);a,b,c=[C[i] for i in I];w=C[next(i for i in F[f] if i not in I)]
  M=[NF[f],sub(a,w),sub(b,a),sub(c,a)]
  signs[f,j]=sgn(det(M));assert signs[f,j]
  TF[j].append(f)
 # unsigned edge cancellation
 E={e for j in L for e in it.combinations(T[j],2)}
 assert all(sum(signs[f,j] for j in L if set(e)<=set(T[j]))==0 for e in E)
assert all(signs[fs[0],j]==-signs[fs[1],j] for j,fs in TF.items())
Q=[(0,1,8,15,16,23),(2,3,9,13,18,22),(4,5,12,14,17,19),(6,7,10,11,20,21)];cid={f:i for i,q in enumerate(Q) for f in q}
TR=sorted(j for j,fs in TF.items() if cid[fs[0]]!=cid[fs[1]])
R=[[sum(signs[f,t] for f in TF[t] if cid[f]==i) for t in TR] for i in range(4)]
A=co.Counter()
for n,t in enumerate(TR):
 a=next(i for i in range(4) if R[i][n]<0);b=next(i for i in range(4) if R[i][n]>0);A[a,b]+=1
assert all(sum(r)==0 for r in R)
E={e for t in TR for e in it.combinations(T[t],2)}
assert all(sum(R[i][n] for n,t in enumerate(TR) if set(e)<=set(T[t]))==0 for i in range(4) for e in E)
# normalized region boundary surface degree checks each center
regions=[]
for i,L in enumerate(Q):
 JJ=[t for n,t in enumerate(TR) if R[i][n]];VV={j for t in JJ for j in T[t]};edges=co.Counter(e for t in JJ for e in it.combinations(T[t],2))
 assert set(edges.values())=={2}
 # normalize vertex link (split components), check circles.
 norm=0;degrees=[]
 for j in VV:
  A0=co.defaultdict(set)
  for t in JJ:
   if j not in T[t]:continue
   a,b=[v for v in T[t] if v!=j];A0[a].add(b);A0[b].add(a)
  assert all(len(v)==2 for v in A0.values())
  seen=set()
  for a in A0:
   if a in seen:continue
   Q0=[a];seen.add(a)
   for b in Q0:
    for c in A0[b]:
     if c not in seen:seen.add(c);Q0.append(c)
   degrees.append(len(Q0));norm+=1
 # connectedness on triangle adjacency
 adj={t:{u for u in JJ if u!=t and len(set(T[t])&set(T[u]))==2} for t in JJ};seen={JJ[0]};todo=[JJ[0]]
 for t in todo:
  for u in adj[t]:
   if u not in seen:seen.add(u);todo.append(u)
 assert len(seen)==len(JJ)
 regions.append({"i":i,"normalized_vertices":norm,"edges":len(edges),"triangles":len(JJ),"euler":norm-len(edges)+len(JJ),"degree_counts":dict(co.Counter(degrees))})
assert abs(det([[R[i][j] for j in (0,2,9)] for i in range(3)]))==1
assert sum(z*z for z in (20200,400,600,214))==20214**2
assert all(12*dot(c,(20200,400,600,214))**2<16*20214**2 for c in C)
assert len(TR)==72 and all(sum(i in T[t] for t in TR)==9 for i in range(24))
print(json.dumps({"partition":Q,"arc_counts":{str(k):v for k,v in A.items()},"region_boundary_surfaces":regions,"rank_identities":3,"triangles":TR,"relation_rows":R},sort_keys=True))
