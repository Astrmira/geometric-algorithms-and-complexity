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
d=json.loads(sys.stdin.read());TR=d["triangles"];inp=d["hull"]
Q=20214
# Same positive common scaling Q sqrt(12) of unit spherical coordinates:
# sites Q*M integer, pole sqrt(12)*integer numerator =2*sqrt(3)*numerator.
B=[tuple((Q*z,0) for z in M[t]) for t in TR]+[tuple((0,2*z) for z in (20200,400,600,214))]
def ad(x,y):return x[0]+y[0],x[1]+y[1]
def ne(x):return -x[0],-x[1]
def su(x,y):return ad(x,ne(y))
def mu(x,y):return x[0]*y[0]+3*x[1]*y[1],x[0]*y[1]+x[1]*y[0]
def sum0(xs):
 z=(0,0)
 for x in xs:z=ad(z,x)
 return z
def dot0(a,b):return sum0(mu(x,y) for x,y in zip(a,b))
def sub0(a,b):return tuple(su(x,y) for x,y in zip(a,b))
def det(A):
 if not A:return (1,0)
 return sum0(mu(x if j%2==0 else ne(x),det([r[:j]+r[j+1:] for r in A[1:]])) for j,x in enumerate(A[0]))
def ort(A):return tuple(det([r[:j]+r[j+1:] for r in A]) if j%2==0 else ne(det([r[:j]+r[j+1:] for r in A])) for j in range(4))
def sign(x):
 a,b=x
 if not a:return (b>0)-(b<0)
 if not b:return (a>0)-(a<0)
 if (a>0)==(b>0):return (a>0)-(a<0)
 q=a*a-3*b*b
 assert q
 return ((a>0)-(a<0)) if q>0 else ((b>0)-(b<0))
F0=[tuple(f) for f in inp['all_facets']];Ss={tuple(f) for f in inp['chosen']}
assert len(F0)==83 and len(set(F0))==83 and Ss=={tuple(j for j,t in enumerate(TR) if i in T[t]) for i in range(24)}
R={};cnt=[0,0,0];zero=[0,0];min_gap=None
for f in F0:
 n=None
 for I in it.combinations(f,4):
  q=ort([sub0(B[j],B[I[0]]) for j in I[1:]])
  if any(x!=(0,0) for x in q):n=q;break
 assert n is not None
 assert all(dot0(n,sub0(B[j],B[f[0]]))==(0,0) for j in f)
 signs=[]
 for j in range(len(B)):
  if j not in f:
   x=dot0(n,sub0(B[j],B[f[0]]));signs.append(sign(x));cnt[int(f not in Ss)]+=1
 assert 0 not in signs and len(set(signs))==1
 rr=set()
 for I in it.combinations(f,3):
  w=ort([sub0(B[I[1]],B[I[0]]),sub0(B[I[2]],B[I[0]]),n])
  assert any(x!=(0,0) for x in w) # three sphere points never collinear.
  V={j:sign(dot0(w,sub0(B[j],B[I[0]]))) for j in f if j not in I};cnt[2]+=len(V)
  U={v for v in V.values() if v};assert U
  if len(U)==1:rr.add(tuple(sorted(set(I)|{j for j,x in V.items() if not x})))
 R[f]=rr
ad={}
for f,rr in R.items():
 for g in rr:ad.setdefault(g,[]).append(f)
assert all(len(x)==2 for x in ad.values())
seen={F0[0]};todo=[F0[0]]
A={f:set() for f in F0}
for f,g in ad.values():A[f].add(g);A[g].add(f)
for f in todo:
 for g in A[f]:
  if g not in seen:seen.add(g);todo.append(g)
assert len(seen)==len(F0)
print(json.dumps({"facets":len(F0),"chosen":len(Ss),"facet_vertex_distribution":dict(co.Counter(map(len,F0))),"ridge_count":len(ad),"ridge_vertex_distribution":dict(co.Counter(map(len,ad))),"support_checks":[cnt[0],cnt[1]],"ridge_checks":cnt[2],"dual_connected":True,"pole_facets":sum(72 in f for f in F0)},sort_keys=True))
