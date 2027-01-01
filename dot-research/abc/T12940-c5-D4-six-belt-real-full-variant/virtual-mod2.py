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
# RREF and exact modular tangent basis
def null(A):
 A=[[z%p for z in row] for row in A];r=0;pv=[]
 for j in range(len(A[0])):
  k=next((i for i in range(r,len(A)) if A[i][j]),None)
  if k is None:continue
  A[r],A[k]=A[k],A[r];iv=pow(A[r][j],-1,p);A[r]=[v*iv%p for v in A[r]]
  for i in range(len(A)):
   if i!=r and A[i][j]:
    t=A[i][j];A[i]=[(a-t*b)%p for a,b in zip(A[i],A[r])]
  pv.append(j);r+=1
  if r==len(A):break
 n=len(A[0]);B=[tuple(int(i==j) if i not in pv else -A[pv.index(i)][j]%p for i in range(n)) for j in range(n) if j not in pv]
 return B,r

belt=[0,2,4,28,30,55];BT={TR[j] for j in belt}
ff=next(i for i,L0 in enumerate(FT) if BT<=set(L0));missing=sorted(set(FT[ff])-BT);assert len(missing)==2
B,r=null([[DD[j][i] for i in cols] for j in TR+[missing[0]]]);assert r==59 and len(B)==37
assert all(sum(DD[missing[1]][i]*z[j] for j,i in enumerate(cols))%p==0 for z in B)

pos={i:k for k,i in enumerate(CE)};DX=[];i4=pow(4,-1,p)
for t in TR:
 I=T[t];x=M[t];DY=[]
 for b in B:
  ds=[tuple(sum(b[4*pos[i]+l]*NB[i][l][k] for l in range(3))%p for k in range(4)) for i in I]
  tot=tuple(sum(z[k] for z in ds)%p for k in range(4))
  rhs=[(b[4*pos[i]+3]-dot(x,d)-dot(C[i],tot))%p for i,d in zip(I,ds)]
  lam=[(v-i4*sum(rhs))%p for v in rhs]
  dy=tuple((tot[k]+sum(a*C[i][k] for a,i in zip(lam,I)))%p for k in range(4));assert dot(dy,x)%p==0
  DY.append(dy)
 DX.append(DY)
# exact integer baseline determinants; derivative modular
def det3(a,b,c):return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
J3=list(it.combinations(range(4),3));bad=0;unbroken=[];witness=[]
for I in it.combinations(range(len(TR)),4):
 V=[sub(M[TR[i]],M[TR[I[0]]]) for i in I[1:]]
 vv=[[tuple(r[t] for t in L0) for r in V] for L0 in J3]
 if any(det3(*u) for u in vv):continue
 bad+=1;found=None
 for i,L0 in enumerate(J3):
  a,b,c=vv[i]
  for j in range(len(B)):
   d=[tuple((DX[I[l+1]][j][t]-DX[I[0]][j][t])%p for t in L0) for l in range(3)]
   z=(det3(d[0],b,c)+det3(a,d[1],c)+det3(a,b,d[2]))%p
   if z:found=(list(I),list(L0),j,z);break
  if found:break
 if found:witness.append(found)
 else:unbroken.append(I)
print(json.dumps({"p":p,"partition":Q,"belt":belt,"source_facet":ff,"virtual_missing":missing,"sites":len(TR),"centers":len(CE),"triangles":TR,"rank":r,"tangent_dim":len(B),"baseline_bad4":bad,"linearly_breakable":len(witness),"linear_unbroken":unbroken,"contact_counts":[sum(i in T[t] for t in TR) for i in CE],"witness":witness},sort_keys=True),flush=True)
