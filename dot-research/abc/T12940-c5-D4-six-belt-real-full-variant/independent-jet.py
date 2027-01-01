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

import sys,json,sympy as sp
from fractions import Fraction as Q
d=json.loads(sys.stdin.read());TR=d['triangles'];CE=sorted(set(i for t in TR for i in T[t]));pos={i:j for j,i in enumerate(CE)}
v=list(map(Q,d['v']));u=list(map(Q,d['u']))
NB=[]
for c in C:
 i=next(i for i,x in enumerate(c) if x);NB.append([tuple(1 if j==k else -c[k]*c[i] if j==i else 0 for j in range(4)) for k in range(4) if k!=i])
def row(t):
 q=[0]*96
 for i in T[t]:
  for l,w in enumerate(NB[i]):q[4*pos[i]+l]=-dot(M[t],w)
  q[4*pos[i]+3]=1
 return q
DA=sp.Matrix([row(t) for t in TR]);DB=DA.col_join(sp.Matrix([row(5)]));assert DA.rank()==58 and DB.rank()==59
def vs(x,y):return tuple(a+b for a,b in zip(x,y))
def sm(t,x):return tuple(t*a for a in x)
def dot0(a,b):return sum(x*y for x,y in zip(a,b))
def sumv(xs):return tuple(sum(v) for v in zip(*xs))
def matvec(A,x):return tuple(dot0(r,x) for r in A)
def invG(x):return tuple(a-sum(x)/4 for a in x)
def jet(v,a,labels):
 N=[];DS=[]
 for i in CE:
  q=sumv([sm(v[4*pos[i]+j],w) for j,w in enumerate(NB[i])])
  b=sumv([sm(a[4*pos[i]+j],w) for j,w in enumerate(NB[i])])
  n2=vs(b,sm(-dot0(q,q)/4,C[i])) # a is coefficient t², not second derivative
  N.append([tuple(map(Q,C[i])),q,n2]);DS.append([Q(4),v[4*pos[i]+3],a[4*pos[i]+3]])
 out={}
 for t in labels:
  I=T[t];ns=[N[pos[i]] for i in I];ds=[DS[pos[i]] for i in I];G=[]
  for z in range(3):G.append([[sum(dot0(A[i],B[z-i]) for i in range(z+1)) for B in ns] for A in ns])
  L=[tuple([Q(1)]*3)]
  L.append(invG(tuple(b[1]-u for b,u in zip(ds,matvec(G[1],L[0])))))
  L.append(invG(tuple(b[2]-u-w for b,u,w in zip(ds,matvec(G[1],L[1]),matvec(G[2],L[0])))))
  out[t]=[sumv([sm(L[i][l],ns[l][z-i]) for l in range(3) for i in range(z+1)]) for z in range(3)]
 return out
def normcoef(y):return dot0(y[1],y[1])+2*dot0(y[0],y[2])
def sol(v,alsoh):
 labs=TR+[5,19];init=jet(v,[Q(0)]*96,labs)
 want=TR+[5] if alsoh else TR;A=DB if alsoh else DA
 rhs=sp.Matrix([-normcoef(init[t])/2 for t in want]);a,par=A.gauss_jordan_solve(rhs);a=a.subs({q:0 for q in par});av=[Q(int(x.p),int(x.q)) for x in a]
 J=jet(v,av,labs);assert all(normcoef(J[t])==0 for t in want)
 return J
Ju=sol(u,False);Jv=sol(v,False);Jw=sol(vs(u,v),False);Jh=sol(v,True)
assert normcoef(Jh[5])==0 and 2*normcoef(Jh[19])==Q(-34873503626071,500000000000)
def add(x,y):return tuple(a+b for a,b in zip(x,y))
def neg(x):return tuple(-a for a in x)
def mul(x,y):return tuple(sum(x[i]*y[z-i] for i in range(z+1)) for z in range(3))
def det(A):
 if not A:return (Q(1),Q(0),Q(0))
 z=(Q(0),)*3
 for j,x in enumerate(A[0]):
  y=mul(x,det([r[:j]+r[j+1:] for r in A[1:]]));z=add(z,y if j%2==0 else neg(y))
 return z
def de(J,I):
 Y=[J[t] for t in TR]
 return det([[tuple(Y[i][z][l]-Y[I[0]][z][l] for z in range(3)) for l in range(4)] for i in I[1:]])
for reg,rows in d['rings'].items():
 for I in rows:
  a,b,c=de(Ju,I),de(Jv,I),de(Jw,I)
  assert a[1]==b[1]==c[1]==0
  assert c[2]-a[2]-b[2] # mixed derivative nonzero
  assert de(Jh,I)[2]==0 # true second vanishes, cubic factor needed when ring2.
print(json.dumps({"independent_truncated_jets":True,"virtual_h1_second_zero":True,"virtual_h2_second":str(2*normcoef(Jh[19])),"all_72_belt_first_zero":True,"all_72_belt_mixed_nonzero":True,"all_72_hypersurface_second_zero":True},sort_keys=True))
