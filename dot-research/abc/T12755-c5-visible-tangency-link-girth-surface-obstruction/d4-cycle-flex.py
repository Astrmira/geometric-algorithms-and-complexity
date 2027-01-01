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

p=1000000007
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

import sympy as sp,json
L=(0,8,9);FT=[[j for j,I in enumerate(T) if set(I)<=set(f)] for f in F];TR=sorted(set(sum([FT[i] for i in L],[])));CE=sorted(set(i for j in TR for i in T[j]));cols=[4*i+l for i in CE for l in range(4)]
D=sp.Matrix([[DD[j][i] for i in cols] for j in TR]);K=D.nullspace();assert D.rank()==18 and len(K)==26
B=sp.Matrix.hstack(*K)
pos={i:p for p,i in enumerate(CE)}
# D(site coordinates) along tangent basis; q_i row offset, n_i variations normal fixed norm
DX=[]
for j in TR:
 I=T[j];y=sp.Matrix(M[j]);norm=[sp.Matrix(C[i]) for i in I]
 DN=[]
 for i in I:
  basis=sp.Matrix.hstack(*(sp.Matrix(w) for w in NB[i]))
  DN.append(basis*B[4*pos[i]:4*pos[i]+3,:])
 dsum=sum(DN,sp.zeros(4,len(K)))
 G=sp.Matrix([[dot(C[i],C[h]) for h in I] for i in I])
 rhs=sp.Matrix.vstack(*(B[4*pos[i]+3,:]-y.T*DN[a]-norm[a].T*dsum for a,i in enumerate(I)))
 dy=dsum+sp.Matrix.hstack(*norm)*G.inv()*rhs
 assert y.T*dy==sp.zeros(1,len(K))
 for a,i in enumerate(I):
  assert norm[a].T*dy+y.T*DN[a]==B[4*pos[i]+3,:]
 DX.append(dy)
# minors baseline and derivative by column multilinearity
def det3(a,b,c):return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
J3=list(it.combinations(range(4),3));bad=0;unbroken=[];witness=[]
for I in it.combinations(range(len(TR)),4):
 V=[sub(M[TR[i]],M[TR[I[0]]]) for i in I[1:]]
 vv=[[tuple(r[t] for t in L0) for r in V] for L0 in J3]
 if any(det3(*u) for u in vv):continue
 bad+=1
 DV=[DX[i]-DX[I[0]] for i in I[1:]]
 found=None
 for i,L0 in enumerate(J3):
  u=vv[i];a,b,c=u
  for k in range(len(K)):
   d=[tuple(DV[l][t,k] for t in L0) for l in range(3)]
   z=det3(d[0],b,c)+det3(a,d[1],c)+det3(a,b,d[2])
   if z:found=(list(I),list(L0),k,str(z));break
  if found:break
 if found:witness.append(found)
 else:unbroken.append(I)
print(json.dumps({"facets":L,"centers":CE,"triangles":TR,"source_sites":len(TR),"rank":D.rank(),"tangent_dim":len(K),"source_concyclic_quads":bad,"linear_breakable":len(witness),"linear_unbroken":unbroken,"contact_counts":[sum(i in T[j] for j in TR) for i in CE],"witness":witness},sort_keys=True))
