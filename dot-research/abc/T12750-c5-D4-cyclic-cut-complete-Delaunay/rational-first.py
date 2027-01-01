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

p=1000000009
def rank(A):
 A=[[z%p for z in row] for row in A];r=0
 for j in range(len(A[0])):
  k=next((i for i in range(r,len(A)) if A[i][j]),None)
  if k is None:continue
  A[r],A[k]=A[k],A[r];iv=pow(A[r][j],-1,p);A[r]=[v*iv%p for v in A[r]]
  for i in range(r+1,len(A)):
   t=A[i][j]
   if t:A[i]=[(a-t*b)%p for a,b in zip(A[i],A[r])]
  r+=1
  if r==len(A):break
 return r
NB=[]
for c in C:
 i=next(i for i,x in enumerate(c) if x)
 NB.append([tuple(1 if j==k else -c[k]*c[i] if j==i else 0 for j in range(4)) for k in range(4) if k!=i])
DD=[]
for I,z in zip(T,M):
 row=[0]*96
 for i in I:
  for k,w in enumerate(NB[i]):row[4*i+k]=-dot(z,w)
  row[4*i+3]=1
 DD.append(row)
E=sorted({ij for I in T for ij in it.combinations(I,2)})
inc=[[int(set(ij)<=set(I)) for ij in E] for I in T]
print('tangency rank',rank(DD),'unsigned_edge rank',rank(inc),'edge_count',len(E))

import json
Q=[(0,1,2,3,8,9,12,14,17,19,22,23),(4,5,13,15,16,18),(6,7,10,11,20,21)]
cid={f:i for i,q in enumerate(Q) for f in q}
FT=[[j for j,I in enumerate(T) if set(I)<=set(f)] for f in F]
TF=co.defaultdict(list)
for f,ff in enumerate(FT):
 for t in ff:TF[t].append(f)
TR=[t for t,fs in sorted(TF.items()) if cid[fs[0]]!=cid[fs[1]]]
CE=sorted(set(i for t in TR for i in T[t]));cols=[4*i+l for i in CE for l in range(4)];assert len(TR)==60 and len(CE)==24

import sympy as sp,random
D=sp.Matrix([[DD[j][i] for i in cols] for j in TR]);K=D.nullspace();assert D.rank()==58 and len(K)==38
rng=random.Random(20270101)
coef=[rng.randrange(-1000000,1000001) for _ in K]
v=sum((a*b for a,b in zip(coef,K)),sp.zeros(D.cols,1));assert D*v==sp.zeros(D.rows,1)
pos={i:k for k,i in enumerate(CE)};DX=[]
# solve actual derivative via 4x4 independent normal + tangent-line row system, not Gram formula
for t in TR:
 I=T[t];x=sp.Matrix(M[t]);N=sp.Matrix([C[i] for i in I]);W=N.nullspace();assert len(W)==1
 W=W[0];B=sp.Matrix.vstack(N,W.T)
 ds=[]
 for i in I:
  dn=sum((v[4*pos[i]+l]*sp.Matrix(NB[i][l]) for l in range(3)),sp.zeros(4,1));ds.append(dn)
 tot=sum(ds,sp.zeros(4,1))
 rhs=sp.Matrix([v[4*pos[i]+3]-(x.T*dn)[0] for i,dn in zip(I,ds)]+[(W.T*tot)[0]])
 dy=B.inv()*rhs;assert (x.T*dy)[0]==0
 DX.append(tuple(dy))
# scale derivatives to integer common denominator for exact fast determinant checks.
from math import lcm
den=lcm(*(int(q.q) for d in DX for q in d))
DX=[tuple(int(q*den) for q in d) for d in DX];assert all(len(d)==4 for d in DX)
# determinant cross product exact integer
def det3(a,b,c):return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
J3=list(it.combinations(range(4),3));bad=0;unbroken=[];witness=[]
for I in it.combinations(range(len(TR)),4):
 V=[sub(M[TR[i]],M[TR[I[0]]]) for i in I[1:]]
 vv=[[tuple(r[t] for t in L0) for r in V] for L0 in J3]
 if any(det3(*u) for u in vv):continue
 bad+=1;found=None
 DV=[sub(DX[i],DX[I[0]]) for i in I[1:]]
 for L0,(a,b,c) in zip(J3,vv):
  d=[tuple(q[t] for t in L0) for q in DV]
  z=det3(d[0],b,c)+det3(a,d[1],c)+det3(a,b,d[2])
  if z:found=(list(I),list(L0),z);break
 if found:witness.append(found)
 else:unbroken.append(list(I))
print(json.dumps({"partition":Q,"site_triangles":TR,"actual_D_rank":D.rank(),"kernel_dim":len(K),"tangent_vector":[str(q) for q in v],"kernel_coefficients":coef,"site_derivative_denominator":den,"site_derivative_integer_rows":DX,"baseline_bad4":bad,"common_direction_breakable":len(witness),"unbroken":unbroken,"min_abs_derivative_numerator":min(abs(w[2]) for w in witness),"witness":witness},sort_keys=True),flush=True)
