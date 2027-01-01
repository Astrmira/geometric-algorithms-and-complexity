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

h=d['hull'];chosen={tuple(f) for f in h['chosen']};S5={I for f in chosen for I in it.combinations(f,5)}
extra={I for f in h['all_facets'] if tuple(f) not in chosen for I in it.combinations([j for j in f if j<72],5) if I not in S5}
def det4(A):
 return sum((-1)**j*A[0][j]*det3(*[r[:j]+r[j+1:] for r in A[1:]]) for j in range(4))
def det1(I,D):
 V=[sub(M[TR[j]],M[TR[I[0]]]) for j in I[1:]];assert det4(V)==0
 W=[sub(D[j],D[I[0]]) for j in I[1:]]
 return sum(det4(V[:k]+[W[k]]+V[k+1:]) for k in range(4))
first=[];un=[];margin=None
for I in sorted(extra):
 a,b,c=[det1(I,D) for D in (D0i,Dxi,Dyi)]
 m=abs(a)-rho*(abs(b)+abs(c))
 if m>0:first.append((I,a,b,c));margin=m if margin is None else min(margin,m)
 else:un.append(I)
print(json.dumps({"extra":len(extra),"first":len(first),"first_margin":str(margin),"first_sha":__import__("hashlib").sha256(json.dumps(first,separators=(",",":")).encode()).hexdigest(),"remaining":un},sort_keys=True),flush=True)

# verify that the linear determinant derivative annihilates the whole DD kernel
for k in K:
 _,D=derivative(k)
 assert all(det1(I,D)==0 for I in un)
print("remaining all linear derivatives kill common tangent kernel",len(un),flush=True)

# Work only in the 3-dimensional free-coordinate span of v0,K[i],K[j].
# The actual blown-up IFT curve lies here, with x(t),y(t) analytic.
# On the smooth 67-equation manifold M', compute exact order-3 Taylor coefficients.
def invG(x):return tuple(a-sum(x)/4 for a in x)
def matvec(A,x):return tuple(dot(r,x) for r in A)
X=[[Q(A0[u][z]) for z in pc]+[Q(int(a==b)) for b in range(67)] for a,u in enumerate(pl)]
for c0 in range(67):
 a=next(j0 for j0 in range(c0,67) if X[j0][c0]);X[c0],X[a]=X[a],X[c0];q=X[c0][c0];X[c0]=[t/q for t in X[c0]]
 for j0 in range(67):
  if j0==c0:continue
  t=X[j0][c0]
  if t:X[j0]=[a-t*b if b else a for a,b in zip(X[j0],X[c0])]
INV=[r0[67:] for r0 in X]
def solve(rhs):
 a=[Q(0)]*96;vals=matvec(INV,[rhs[keep[u]] for u in pl])
 for z,m in enumerate(pc):a[m]=vals[z]
 assert all(dot(A0[u],a)==rhs[keep[u]] for u in pl)
 return a
def polyjet(v,w,z,order):
 N=[];D=[]
 for i0 in range(24):
  u,b,c=[sumv([sm(vec[4*i0+l],NB[i0][l]) for l in range(3)]) for vec in (v,w,z)]
  n2=add(b,sm(-dot(u,u)/4,C[i0]))
  n3=add(add(c,sm(-dot(u,b)/2,C[i0])),sm(-dot(u,u)/4,u))
  N.append([tuple(map(Q,C[i0])),u,n2,n3][:order+1])
  D.append([Q(4),v[4*i0+3],w[4*i0+3],z[4*i0+3]][:order+1])
  assert all(sum(dot(N[-1][j0],N[-1][k-j0]) for j0 in range(k+1))==int(k==0)*2 for k in range(order+1))
 YY=[];DC=[]
 for t in TR:
  I=T[t];ns=[N[i0] for i0 in I];ds=[D[i0] for i0 in I]
  G=[[[sum(dot(A[i0],B[k-i0]) for i0 in range(k+1)) for B in ns] for A in ns] for k in range(order+1)]
  L=[(Q(1),)*3]
  for k in range(1,order+1):
   residual=[ds[l][k]-sum(matvec(G[j0],L[k-j0])[l] for j0 in range(1,k+1)) for l in range(3)]
   L.append(invG(residual))
  yy=[sumv([sm(L[j0][l],ns[l][k-j0]) for l in range(3) for j0 in range(k+1)]) for k in range(order+1)]
  assert yy[0]==M[t] and dot(yy[0],yy[1])==0
  for l in range(3):
   assert all(sum(dot(ns[l][j0],yy[k-j0]) for j0 in range(k+1))==ds[l][k] for k in range(order+1))
  YY.append(yy);DC.append([sum(dot(yy[j0],yy[k-j0]) for j0 in range(k+1))-12*int(k==0) for k in range(order+1)])
 return YY,DC
def detcoef(I,YY,m):
 A=[[sub(YY[j][z],YY[I[0]][z]) for j in I[1:]] for z in range(m+1)]
 return sum(det4([A[k][i0] for i0,k in enumerate(K0)]) for K0 in it.product(range(m+1),repeat=4) if sum(K0)==m)
SAMP=[(a,b) for a in range(4) for b in range(4-a)]
data=[]
for xx,yy in SAMP:
 v=add(add(v0,sm(xx,K[i])),sm(yy,K[j]));zero=[Q(0)]*96
 _,DC=polyjet(v,zero,zero,2);w=solve([-r0[2]/2 for r0 in DC])
 _,DC=polyjet(v,w,zero,3);z=solve([-r0[3]/2 for r0 in DC])
 YY,DC=polyjet(v,w,z,3)
 assert all(DC[keep[u]][2]==DC[keep[u]][3]==0 for u in pl)
 Q2=tuple(-dot(l,[DC[x][2] for x in keep]) for l in Lv);Q3=tuple(-dot(l,[DC[x][3] for x in keep]) for l in Lv)
 assert Q2==derivative(v)[0]
 F2=[detcoef(I,YY,2) for I in un];F3=[detcoef(I,YY,3) for I in un]
 data.append((Q2,Q3,F2,F3))
 print("sample",xx,yy,flush=True)
# At all 10 unisolvent samples the order-2 coefficients are constant linear combinations
# of the same 2 active residuals; subtract them identically on the exact selected branch.
a,b=max(it.combinations(range(len(SAMP)),2),key=lambda ij0:abs(det2(data[ij0[0]][0],data[ij0[1]][0])))
u,v=data[a][0],data[b][0];dd=det2(u,v);assert dd
# inverse 10x10 evaluation for cubic coefficients
BAS=[(p,q) for p in range(4) for q in range(4-p)]
Y=[[Q(x**p*y**q) for p,q in BAS]+[Q(int(a==b)) for b in range(10)] for a,(x,y) in enumerate(SAMP)]
for c0 in range(10):
 a0=next(j0 for j0 in range(c0,10) if Y[j0][c0]);Y[c0],Y[a0]=Y[a0],Y[c0];q=Y[c0][c0];Y[c0]=[t/q for t in Y[c0]]
 for j0 in range(10):
  if j0==c0:continue
  t=Y[j0][c0]
  if t:Y[j0]=[a-t*b if b else a for a,b in zip(Y[j0],Y[c0])]
IV=[l[10:] for l in Y]
result=[];no=[];nonspan=[];margin=None
for j0,I in enumerate(un):
 fa,fb=data[a][2][j0],data[b][2][j0]
 al=(fa*v[1]-fb*u[1])/dd;be=(u[0]*fb-v[0]*fa)/dd
 if any(F2[j0]!=al*Q2[0]+be*Q2[1] for Q2,Q3,F2,F3 in data):
  nonspan.append(I);continue
 vals=[F3[j0]-al*Q3[0]-be*Q3[1] for Q2,Q3,F2,F3 in data]
 coeff=matvec(IV,vals)
 assert [sum(t*x**p*y**q for t,(p,q) in zip(coeff,BAS)) for x,y in SAMP]==vals
 m=abs(coeff[0])-sum(abs(t)*rho**(p+q) for t,(p,q) in zip(coeff[1:],BAS[1:]))
 rec=(I,str(al),str(be),list(map(str,coeff)),str(m))
 if m>0:result.append(rec);margin=m if margin is None else min(margin,m)
 else:no.append(rec)
print(json.dumps({"third":len(result),"second_not_residual_span":nonspan,"third_unbroken_count":len(no),"third_unbroken_labels":[x[0] for x in no],"third_margin":str(margin),"third_sha":__import__("hashlib").sha256(json.dumps(result,separators=(",",":")).encode()).hexdigest(),"unbroken_sha":__import__("hashlib").sha256(json.dumps(no,separators=(",",":")).encode()).hexdigest(),"BAS":BAS},sort_keys=True))
