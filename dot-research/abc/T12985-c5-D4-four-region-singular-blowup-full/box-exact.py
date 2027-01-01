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

import sys,json,sympy as sp,math
from fractions import Fraction as Q
d=json.loads(sys.stdin.read());TR=d['site_triangles'];keep=[j for j in range(len(TR)) if j not in d['omit']]

def rational_null(A):
 A=[list(map(Q,row)) for row in A];n=len(A[0]);r=0;pv=[]
 for j in range(n):
  cand=[i for i in range(r,len(A)) if A[i][j]]
  if not cand:continue
  k=min(cand,key=lambda i:sum(x!=0 for x in A[i]))
  A[r],A[k]=A[k],A[r];iv=1/A[r][j];A[r]=[z*iv for z in A[r]]
  for i in range(len(A)):
   if i==r or not A[i][j]:continue
   t=A[i][j];A[i]=[a-t*b if b else a for a,b in zip(A[i],A[r])]
  pv.append(j);r+=1
  if r==len(A):break
 free=[j for j in range(n) if j not in pv];B=[]
 for j in free:
  B.append(tuple(-A[pv.index(i)][j] if i in pv else Q(int(i==j)) for i in range(n)))
 return B,pv
A0=[DD[TR[j]] for j in keep];K,pc=rational_null(A0);L,pl=rational_null(list(zip(*A0)));assert len(pc)==len(pl)==67 and len(K)==29 and len(L)==2
print("rational nullspace ok",flush=True)
free=[i for i in range(96) if i not in pc];assert len(free)==29
assert all(K[j][free[i]]==int(i==j) for i in range(29) for j in range(29))
basec=list(map(Q,d['base_coefficients']));assert len(basec)==29
Kv=K;Lv=L
def sumv(X):return tuple(map(sum,zip(*X)))
def sm(a,v):return tuple(a*x for x in v)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def comb(c):return sumv([sm(x,k) for x,k in zip(c,Kv)])
v0=comb(basec)
def derivative(v):
 N1=[sumv([sm(v[4*i+l],NB[i][l]) for l in range(3)]) for i in range(24)];d1=[v[4*i+3] for i in range(24)]
 DY=[];RHS=[]
 for t in TR:
  I=T[t];y=M[t];ds=[N1[i] for i in I];tot=sumv(ds)
  rhs=[d1[i]-dot(y,w)-dot(C[i],tot) for i,w in zip(I,ds)];lam=[q-sum(rhs)/4 for q in rhs]
  dy=add(tot,sumv([sm(a,C[i]) for a,i in zip(lam,I)]));DY.append(dy);assert dot(y,dy)==0
  RHS.append(-dot(dy,dy)-2*sum(dot(w,w) for w in ds)+2*sum(dot(w,dy) for w in ds))
 F=[dot(l,[RHS[j] for j in keep]) for l in Lv]
 return tuple(F),DY
f0,dy0=derivative(v0);dq=[];Qk=[]
for k in Kv:
 q,_=derivative(k);t,_=derivative(add(v0,k));Qk.append(q);dq.append(sub(sub(t,f0),q))
def det2(a,b):return a[0]*b[1]-a[1]*b[0]
i,j=max(it.combinations(range(29),2),key=lambda t:abs(det2(dq[t[0]],dq[t[1]])))
Jdet=det2(dq[i],dq[j]);assert Jdet
print('Q derivatives ok',i,j,flush=True)
a,b=dq[i],dq[j];c,e=Qk[i],Qk[j];f,_=derivative(add(Kv[i],Kv[j]));dxy=sub(sub(f,c),e)
def invJ(y):return ((b[1]*y[0]-b[0]*y[1])/Jdet,(-a[1]*y[0]+a[0]*y[1])/Jdet)
Q2var=(c,dxy,e)
g0,C0,D0,E0=map(invJ,(f0,c,dxy,e))
rho=Q(1,10**7)
bound=[abs(g0[k])+rho*rho*(abs(C0[k])+abs(D0[k])+abs(E0[k])) for k in range(2)]
lip=max(2*rho*(abs(C0[k])+abs(D0[k])+abs(E0[k])) for k in range(2))
assert max(bound)<rho and lip<1
print('box proof ok',flush=True)
# Exact common root in box via contraction x=-g0-C0*x²-D0*xy-E0*y².
_,dyx=derivative(Kv[i]);_,dyy=derivative(Kv[j])
den=math.lcm(*(x.denominator for L0 in (dy0,dyx,dyy) for v in L0 for x in v))
D0i,Dxi,Dyi=[ [tuple(int(x*den) for x in v) for v in L0] for L0 in (dy0,dyx,dyy)]
def det3(a,b,c):return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
bad=0;un=[];wit=[];minmargin=None

import numpy as np
P=np.array([M[t] for t in TR],dtype=np.int64);Js=list(it.combinations(range(4),3));badsets=[]
for a,b,c in it.combinations(range(len(TR)),3):
 v=P[b]-P[a];w=P[c]-P[a];Z=P[c+1:]-P[a];ok=np.ones(len(Z),dtype=bool)
 for J in Js:ok &= (Z[:,J]@np.cross(v[list(J)],w[list(J)])==0)
 for m in np.flatnonzero(ok):badsets.append((a,b,c,c+1+int(m)))
print('bad base',len(badsets),flush=True)
for I in badsets:
 V0=[sub(M[TR[j]],M[TR[I[0]]]) for j in I[1:]]
 Js=list(it.combinations(range(4),3));A0=[[tuple(r[t] for t in L0) for r in V0] for L0 in Js]
 if any(det3(*V) for V in A0):continue
 bad+=1;found=None
 DY=[[sub(Di[j],Di[I[0]]) for j in I[1:]] for Di in (D0i,Dxi,Dyi)]
 for L0,V in zip(Js,A0):
  a,b,c=V;coeff=[]
  for DS in DY:
   x,y,z=[tuple(r[t] for t in L0) for r in DS]
   coeff.append(det3(x,b,c)+det3(a,y,c)+det3(a,b,z))
  m=abs(coeff[0])-rho*(abs(coeff[1])+abs(coeff[2]))
  if m>0:found=(I,L0,coeff);minmargin=m if minmargin is None else min(minmargin,m);break
 if found:wit.append(found)
 else:un.append(I)
print(json.dumps({"rank":67,"kernel_dim":len(K),"left_excess":len(L),"keep_rows":keep,"omitted":d['omit'],"free_indices":free,"base_coefficients":[str(x) for x in basec],"adjustable_indices":[i,j],"Q0":[str(x) for x in f0],"Q_linear":[list(map(str,a)) for a in dq],"Q_2var":[list(map(str,z)) for z in Q2var],"Jdet":str(Jdet),"radius":str(rho),"selfmap_bounds":[str(x) for x in bound],"contraction_bound":str(lip),"bad4":bad,"all_broken_uniform":len(wit),"unbroken":un,"site_derivative_denominator":den,"min_margin":str(minmargin),"witness_sha":__import__("hashlib").sha256(json.dumps(wit,separators=(",",":")).encode()).hexdigest()},sort_keys=True),flush=True)
