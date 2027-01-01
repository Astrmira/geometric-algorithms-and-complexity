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

import sys,json,sympy as sp
from math import lcm
data=json.loads(sys.stdin.read());TR=data['site_triangles'];CE=sorted(set(i for t in TR for i in T[t]));cols=[4*i+j for i in CE for j in range(4)];pos={i:j for j,i in enumerate(CE)}
D=sp.Matrix([[DD[t][j] for j in cols] for t in TR]);v=sp.Matrix([sp.Rational(x) for x in data['tangent_vector']]);assert D*v==sp.zeros(len(TR),1)
dy=[sp.Matrix([sp.Rational(x,data['site_derivative_denominator']) for x in row]) for row in data['site_derivative_integer_rows']]
N1={i:sum((v[4*pos[i]+j]*sp.Matrix(w) for j,w in enumerate(NB[i])),sp.zeros(4,1)) for i in CE}
rhs=[]
for k,t in enumerate(TR):
 I=T[t];y=dy[k]
 rhs.append(-(y.T*y)[0]-2*sum((N1[i].T*N1[i])[0] for i in I)+2*sum((N1[i].T*y)[0] for i in I))
rhs=sp.Matrix(rhs);a,params=D.gauss_jordan_solve(rhs);a=a.subs({q:0 for q in params});assert D*a==rhs
N2={i:sum((a[4*pos[i]+j]*sp.Matrix(w) for j,w in enumerate(NB[i])),sp.zeros(4,1))-(N1[i].T*N1[i])[0]/2*sp.Matrix(C[i]) for i in CE}
D2=[]
for k,t in enumerate(TR):
 I=T[t];y=sp.Matrix(M[t]);N=sp.Matrix([C[i] for i in I]);G=N*N.T;n1sum=sum((N1[i] for i in I),sp.zeros(4,1))
 l1=G.inv()*sp.Matrix([v[4*pos[i]+3]-(N1[i].T*y)[0]-(sp.Matrix(C[i]).T*n1sum)[0] for i in I])
 assert dy[k]==N.T*l1+n1sum
 W=sum((N2[i]+2*b*N1[i] for i,b in zip(I,l1)),sp.zeros(4,1))
 R=sp.Matrix([a[4*pos[i]+3]-(N2[i].T*y)[0]-2*(N1[i].T*dy[k])[0] for i in I])
 l2=G.inv()*(R-N*W);z=W+N.T*l2
 assert (y.T*z)[0]+(dy[k].T*dy[k])[0]==0
 D2.append(tuple(z))
den=lcm(*(int(q.q) for d in D2 for q in d));D2i=[tuple(int(q*den) for q in d) for d in D2]
def det(A):
 if not A:return 1
 return sum((-1)**j*A[0][j]*det([r[:j]+r[j+1:] for r in A[1:]]) for j in range(len(A)))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
Y=[M[t] for t in TR];D1i=data['site_derivative_integer_rows'];den1=data['site_derivative_denominator']
un=[];wit=[]
for I in data['unbroken_5sets']:
 v0=[sub(Y[j],Y[I[0]]) for j in I[1:]];dv=[sub(D1i[j],D1i[I[0]]) for j in I[1:]];av=[sub(D2i[j],D2i[I[0]]) for j in I[1:]]
 assert det(v0)==0 and sum(det(v0[:j]+[dv[j]]+v0[j+1:]) for j in range(4))==0
 z=den1**2*sum(det(v0[:j]+[av[j]]+v0[j+1:]) for j in range(4))
 z+=2*den*sum(det([dv[k] if k in (i,j) else v0[k] for k in range(4)]) for i,j in it.combinations(range(4),2))
 if z:wit.append([I,z])
 else:un.append(I)
print(json.dumps({"acceleration":[str(q) for q in a],"site_second_derivative_denominator":den,"site_second_derivative_integer_rows":D2i,"second_order_breakable":len(wit),"unbroken":un,"witness":wit,"min_abs_derivative_numerator":min((abs(z) for I,z in wit),default=0)},sort_keys=True))
