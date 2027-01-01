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
from fractions import Fraction as Q
from math import prod
d=json.loads(sys.stdin.read());TR=d['triangles'];CE=sorted(set(i for t in TR for i in T[t]));pos={i:j for j,i in enumerate(CE)}
v=list(map(Q,d['tangent']));a=list(map(Q,d['acceleration']))
NB=[]
for c in C:
 i=next(i for i,x in enumerate(c) if x)
 NB.append([tuple(1 if j==k else -c[k]*c[i] if j==i else 0 for j in range(4)) for k in range(4) if k!=i])
def vs(x,y):return tuple(a+b for a,b in zip(x,y))
def sm(t,x):return tuple(t*a for a in x)
def dot0(a,b):return sum(x*y for x,y in zip(a,b))
def sumv(xs):return tuple(sum(v) for v in zip(*xs))
N=[]
DD=[]
for i in CE:
 q=sumv([sm(v[4*pos[i]+j],w) for j,w in enumerate(NB[i])])
 b=sumv([sm(a[4*pos[i]+j],w) for j,w in enumerate(NB[i])])
 n2=sm(Q(1,2),vs(b,sm(-dot0(q,q)/2,C[i])))
 N.append([tuple(map(Q,C[i])),q,n2]);DD.append([Q(4),v[4*pos[i]+3],a[4*pos[i]+3]/2])
 # normalization through t²
 assert dot0(N[-1][0],N[-1][0])==2 and dot0(N[-1][0],q)==0 and dot0(q,q)+2*dot0(N[-1][0],n2)==0
def matvec(A,x):return tuple(dot0(r,x) for r in A)
def invG(x):return tuple(a-sum(x)/4 for a in x)
Y=[]
for t in TR:
 I=T[t];ns=[N[pos[i]] for i in I];ds=[DD[pos[i]] for i in I];G=[]
 for z in range(3):
  G.append([[sum(dot0(A[i],B[z-i]) for i in range(z+1)) for B in ns] for A in ns])
 L=[tuple([Q(1)]*3)]
 assert matvec(G[0],L[0])==(4,4,4)
 L.append(invG(tuple(b[1]-u for b,u in zip(ds,matvec(G[1],L[0])))))
 L.append(invG(tuple(b[2]-u-w for b,u,w in zip(ds,matvec(G[1],L[1]),matvec(G[2],L[0])))))
 y=[sumv([sm(L[i][l],ns[l][z-i]) for l in range(3) for i in range(z+1)]) for z in range(3)]
 assert y[0]==M[t] and dot0(y[0],y[0])==12 and dot0(y[0],y[1])==0 and dot0(y[1],y[1])+2*dot0(y[0],y[2])==0
 for N0,D0 in zip(ns,ds):
  for z in range(3):assert sum(dot0(N0[i],y[z-i]) for i in range(z+1))==D0[z]
 Y.append(y)
# compare both previous first derivative and second derivative integer rows
for j,y in enumerate(Y):
 assert tuple(int(x*d['d1den']) for x in y[1])==tuple(d['d1'][j])
 assert tuple(2*x*d['d2den'] for x in y[2])==tuple(d['d2'][j])
def add(x,y):return tuple(a+b for a,b in zip(x,y))
def neg(x):return tuple(-a for a in x)
def mul(x,y):return tuple(sum(x[i]*y[z-i] for i in range(z+1)) for z in range(3))
def det(A):
 if not A:return (Q(1),Q(0),Q(0))
 z=(Q(0),)*3
 for j,x in enumerate(A[0]):
  y=mul(x,det([r[:j]+r[j+1:] for r in A[1:]]))
  z=add(z,y if j%2==0 else neg(y))
 return z
def det5(I):
 return det([[tuple(Y[i][z][l]-Y[I[0]][z][l] for z in range(3)) for l in range(4)] for i in I[1:]])
chosen={tuple(j for j,t in enumerate(TR) if i in T[t]) for i in CE};Ss5={I for f in chosen for I in it.combinations(f,5)}
for I in Ss5:assert det5(I)==(0,0,0)
extra={I for f in d['all_facets'] if tuple(f) not in chosen for I in it.combinations([j for j in f if j<60],5) if I not in Ss5}
cnt=[0,0]
for I in sorted(extra):
 a0,a1,a2=det5(I);assert not a0
 if a1:cnt[0]+=1
 else:assert a2;cnt[1]+=1
print(json.dumps({"plane_normalization_second_order":True,"site_plane_equations_all_3_coefficients":len(TR)*9,"site_sphere_equations_all_3_coefficients":len(TR)*3,"first_second_derivative_same":True,"selected_five_coefficients_zero":len(Ss5),"extra_five_first_second_break":cnt},sort_keys=True))
