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

import sys,json,itertools as it
from fractions import Fraction as F
d=json.loads(sys.stdin.read());TR=d['candidate']['site_triangles'];r=d['result'];keep=r['keep_rows']
NB=[]
for c in C:
 i=next(i for i,x in enumerate(c) if x)
 NB.append([tuple(1 if j==k else -c[k]*c[i] if j==i else 0 for j in range(4)) for k in range(4) if k!=i])
DD=[]
for t in TR:
 row=[0]*96
 for i in T[t]:
  for k,w in enumerate(NB[i]):row[4*i+k]=-dot(M[t],w)
  row[4*i+3]=1
 DD.append(row)
def mod(a):
 x=F(a);return x.numerator*pow(x.denominator,-1,p)%p
def rref(A):
 A=[[mod(x) for x in row] for row in A];n=len(A[0]);r=0;pv=[]
 for c in range(n):
  j=next((i for i in range(r,len(A)) if A[i][c]),None)
  if j is None:continue
  A[r],A[j]=A[j],A[r];iv=pow(A[r][c],-1,p);A[r]=[x*iv%p for x in A[r]]
  for i in range(len(A)):
   if i==r:continue
   t=A[i][c]
   if t:A[i]=[(a-t*b)%p for a,b in zip(A[i],A[r])]
  pv.append(c);r+=1
  if r==len(A):break
 free=[j for j in range(n) if j not in pv]
 return [tuple(-A[pv.index(i)][j]%p if i in pv else int(i==j) for i in range(n)) for j in free],free
def vs(a,b):return tuple((a+b)%p for a,b in zip(a,b))
def sm(t,x):return tuple(t*a%p for a in x)
def sumv(xs):return tuple(sum(v)%p for v in zip(*xs))
def dm(a,b):return sum(x*y for x,y in zip(a,b))%p
def matvec(A,x):return tuple(dm(r,x) for r in A)
def invG(x):return tuple((a-sum(x)*pow(4,-1,p))%p for a in x)
def evalQ(v):
 N=[];D=[]
 for i in range(24):
  q=sumv([sm(v[4*i+j],w) for j,w in enumerate(NB[i])]);n2=sm(-dm(q,q)*pow(4,-1,p),C[i])
  N.append([C[i],q,n2]);D.append((4,v[4*i+3],0))
  assert (dm(q,q)+2*dm(C[i],n2))%p==0
 Y=[];coeff=[]
 for t in TR:
  I=T[t];ns=[N[i] for i in I];ds=[D[i] for i in I]
  G=[[[sum(dm(A[i],B[z-i]) for i in range(z+1))%p for B in ns] for A in ns] for z in range(3)]
  L=[(1,1,1)];L.append(invG(tuple((b[1]-u)%p for b,u in zip(ds,matvec(G[1],L[0])))))
  L.append(invG(tuple((b[2]-u-w)%p for b,u,w in zip(ds,matvec(G[1],L[1]),matvec(G[2],L[0])))))
  y=[sumv([sm(L[i][l],ns[l][z-i]) for l in range(3) for i in range(z+1)]) for z in range(3)]
  assert y[0]==tuple(x%p for x in M[t]);assert dm(y[0],y[1])==0
  for n,b in zip(ns,ds):
   for z in range(3):assert sum(dm(n[i],y[z-i]) for i in range(z+1))%p==b[z]
  coeff.append((-dm(y[1],y[1])-2*dm(y[0],y[2]))%p);Y.append(y[1])
 return tuple(dm(l,[coeff[j] for j in keep]) for l in Lker),Y
def sub(a,b):return tuple((x-y)%p for x,y in zip(a,b))
# independent base quadruple enumeration in homogeneous Gram criterion (three difference vectors)
import numpy as np
P0=np.array([M[t] for t in TR],dtype=np.int64)
bad=[]
for a,b,c in it.combinations(range(72),3):
 v=P0[b]-P0[a];w=P0[c]-P0[a];Z=P0[c+1:]-P0[a]
 # Gram determinant exact with tiny integer base coordinates
 vv=v@v;ww=w@w;vw=v@w;zz=(Z*Z).sum(axis=1);vz=Z@v;wz=Z@w
 g=(vv*ww-vw*vw)*zz-vv*wz*wz-ww*vz*vz+2*vw*vz*wz
 bad.extend((a,b,c,c+1+int(k)) for k in np.flatnonzero(g==0))
assert len(bad)==r['bad4']==9270
out={}
for p in (1000000007,1000000009):
 K,free=rref([DD[j] for j in keep]);Lker,lf=rref(list(zip(*[DD[j] for j in keep])));assert free==r['free_indices'] and len(K)==29 and len(Lker)==2
 assert all(dm(row,k)==0 for row in DD for k in K)
 c=list(map(mod,r['base_coefficients']));v=sumv([sm(a,k) for a,k in zip(c,K)]);Q0,Y=evalQ(v);assert Q0==tuple(map(mod,r['Q0']))
 Qk=[];lin=[]
 for k in K:
  q,_=evalQ(k);t,_=evalQ(vs(v,k));Qk.append(q);lin.append(sub(sub(t,Q0),q))
 assert lin==[tuple(map(mod,x)) for x in r['Q_linear']]
 i,j=r['adjustable_indices'];q,_=evalQ(vs(K[i],K[j]));mix=sub(sub(q,Qk[i]),Qk[j]);mat=[Qk[i],mix,Qk[j]]
 assert mat==[tuple(map(mod,x)) for x in r['Q_2var']]
 # Independent first-order exterior product w.r.t. determinant differentiated by cofactor.
 cnt=0;zero=[]
 for I in bad:
  A=[sub(tuple(int(x)%p for x in P0[q]),tuple(int(x)%p for x in P0[I[0]])) for q in I[1:]]
  B=[sub(Y[q],Y[I[0]]) for q in I[1:]];good=False
  for J in it.combinations(range(4),3):
   z=0
   for perm in it.permutations(range(3)):
    sg=(-1)**sum(perm[a]>perm[b] for a in range(3) for b in range(a+1,3))
    for c in range(3):
     t=sg
     for a in range(3):t=t*B[a][J[perm[a]]] if a==c else t*A[a][J[perm[a]]]
     z+=t
   if z%p:good=True;break
  if good:cnt+=1
  else:zero.append(I)
 assert cnt==9270
 out[str(p)]={"rank":96-len(K),"kernel":len(K),"left_excess":len(Lker),"Q0_and_all_29_linear_3quadratic_match":True,"bad4_gram_count":len(bad),"all_quad_derivative_nonzero_at_center":cnt}
print(json.dumps(out,sort_keys=True))
