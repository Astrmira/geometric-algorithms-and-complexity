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

import sys,json,sympy as sp,random
data=json.loads(sys.stdin.read());TR=data['site_triangles'];CE=sorted(set(i for t in TR for i in T[t]));cols=[4*i+j for i in CE for j in range(4)];pos={i:j for j,i in enumerate(CE)}
D=sp.Matrix([[DD[t][j] for j in cols] for t in TR]);K=D.nullspace();assert len(K)==38
pc=D.rref()[1];pr=D.T.rref()[1];INV=D.extract(pr,pc).inv();assert len(pc)==len(pr)==58
Isets=[T[t] for t in TR];Csp=[sp.Matrix(c) for c in C];Y=[sp.Matrix(M[t]) for t in TR];NBsp=[sp.Matrix.hstack(*(sp.Matrix(w) for w in a)) for a in NB];Ginv=sp.eye(3)-sp.ones(3)/4
def dot0(x,y):return (x.T*y)[0]
def sumv(L):return sum(L,sp.zeros(4,1))
base=[0,2,4,28,30,55];G=[]
for I in it.combinations(base,4):
 if sp.Matrix.hstack(*(Y[j]-Y[I[0]] for j in I[1:])).rank()==3:G=list(I);break
five=[G+[j] for j in base if j not in G];V0=[[(Y[i]-Y[f[0]]) for i in f[1:]] for f in five]
def det(v):return sp.Matrix.hstack(*v).det()
def evalQ(v):
 N1=[NBsp[i]*v[4*pos[i]:4*pos[i]+3,:] for i in CE];d1=[v[4*pos[i]+3] for i in CE]
 DY=[];LL=[];rhs=[]
 for I,y in zip(Isets,Y):
  ds=[N1[pos[i]] for i in I];tot=sumv(ds)
  l1=Ginv*sp.Matrix([d1[pos[i]]-dot0(y,ds[j])-dot0(Csp[i],tot) for j,i in enumerate(I)])
  dy=tot+sumv([b*Csp[i] for i,b in zip(I,l1)]);assert dot0(y,dy)==0
  DY.append(dy);LL.append(l1);rhs.append(-dot0(dy,dy)-2*sum(dot0(dn,dn) for dn in ds)+2*sum(dot0(dn,dy) for dn in ds))
 a=sp.zeros(D.cols,1);u=INV*sp.Matrix([rhs[j] for j in pr])
 for i,j in enumerate(pc):a[j]=u[i]
 assert D*a==sp.Matrix(rhs)
 N2=[NBsp[i]*a[4*pos[i]:4*pos[i]+3,:]-dot0(N1[pos[i]],N1[pos[i]])*Csp[i]/2 for i in CE]
 D2=[]
 for I,y,dy,l1 in zip(Isets,Y,DY,LL):
  W=sumv([N2[pos[i]]+2*b*N1[pos[i]] for i,b in zip(I,l1)])
  l2=Ginv*sp.Matrix([a[4*pos[i]+3]-dot0(N2[pos[i]],y)-2*dot0(N1[pos[i]],dy)-dot0(Csp[i],W) for i in I])
  d2=W+sumv([b*Csp[i] for i,b in zip(I,l2)]);assert dot0(y,d2)+dot0(dy,dy)==0;D2.append(d2)
 out=[]
 for f,V in zip(five,V0):
  dv=[DY[i]-DY[f[0]] for i in f[1:]];av=[D2[i]-D2[f[0]] for i in f[1:]]
  assert det(V)==0
  assert sum(det(V[:j]+[dv[j]]+V[j+1:]) for j in range(4))==0
  q=sum(det(V[:j]+[av[j]]+V[j+1:]) for j in range(4))+2*sum(det([dv[l] if l in (i,j) else V[l] for l in range(4)]) for i,j in it.combinations(range(4),2))
  out.append(q)
 return out,DY,D2,a,N1,N2,d1

import math
h1=5;h2=19
R1=sp.Matrix([[DD[h1][i] for i in cols]]);R2=sp.Matrix([[DD[h2][i] for i in cols]])
u=next(k for k in K if (R1*k)[0]);u=u/(R1*u)[0];lam=(R2*u)[0]
assert all(((R2-lam*R1)*k)[0]==0 for k in K)
def kerh(v):return v-(R1*v)[0]*u
def virt2(t,a,N1,N2,d1):
 I=T[t];y=Csp[I[0]]+Csp[I[1]]+Csp[I[2]]
 ds=[N1[pos[i]] for i in I];tot=sumv(ds)
 l1=Ginv*sp.Matrix([d1[pos[i]]-dot0(y,ds[j])-dot0(Csp[i],tot) for j,i in enumerate(I)])
 dy=tot+sumv([b*Csp[i] for i,b in zip(I,l1)])
 W=sumv([N2[pos[i]]+2*b*N1[pos[i]] for i,b in zip(I,l1)])
 l2=Ginv*sp.Matrix([a[4*pos[i]+3]-dot0(N2[pos[i]],y)-2*dot0(N1[pos[i]],dy)-dot0(Csp[i],W) for i in I])
 d2=W+sumv([b*Csp[i] for i,b in zip(I,l2)])
 return 2*(dot0(y,d2)+dot0(dy,dy))
def ints(L):
 den=math.lcm(*(int(x.q) for d in L for x in d));return den,[tuple(int(x*den) for x in d) for d in L]
def det0(A):
 if not A:return 1
 return sum((-1)**j*A[0][j]*det0([r[:j]+r[j+1:] for r in A[1:]]) for j in range(len(A)))
def sub0(a,b):return tuple(x-y for x,y in zip(a,b))
Yint=[tuple(map(int,q)) for q in Y]
def Qfive(D1,D2,I):
 den,dy=D1;den2,d2=D2
 V=[sub0(Yint[i],Yint[I[0]]) for i in I[1:]];dv=[sub0(dy[i],dy[I[0]]) for i in I[1:]];av=[sub0(d2[i],d2[I[0]]) for i in I[1:]]
 z=den**2*sum(det0(V[:j]+[av[j]]+V[j+1:]) for j in range(4))
 z+=2*den2*sum(det0([dv[l] if l in (i,j) else V[l] for l in range(4)]) for i,j in it.combinations(range(4),2))
 return sp.Rational(z,den2*den**2)
def Dfive(DY,I):
 den,dy=DY;V=[sub0(Yint[i],Yint[I[0]]) for i in I[1:]];dv=[sub0(dy[i],dy[I[0]]) for i in I[1:]]
 return sum(det0(V[:j]+[dv[j]]+V[j+1:]) for j in range(4))
# classify belt five subsets by source facet region
Q=[(0,1,2,3,8,9,12,14,17,19,22,23),(4,5,13,15,16,18),(6,7,10,11,20,21)]
Bsets=[tuple(I) for I in data['unbroken']];R={};FT=[[j for j,T0 in enumerate(T) if set(T0)<=set(f)] for f in F]
for f in data['all_facets']:
 if len(f)==6 and all(tuple(I) in Bsets for I in it.combinations(f,5)):
  jj={TR[i] for i in f};ff=next(j for j,L in enumerate(FT) if jj<=set(L));region=next(i for i,z in enumerate(Q) if ff in z)
  for I in it.combinations(f,5):R[tuple(I)]=region
assert co.Counter(R.values())=={1:36,2:36}
_,Du,D2u,*_=evalQ(u);U1,U2=ints(Du),ints(D2u)
assert all(Dfive(U1,I)==0 for I in R)
rng=random.Random(12)
v0=sp.Matrix(list(map(sp.Rational,data['tangent_vector'])))/1000000
for trial in range(4):
 v=kerh(v0+sum((rng.randrange(-2,3)*k for k in K),sp.zeros(96,1)))
 _,DY,D2,a,N1,N2,d1=evalQ(v);v2=virt2(h2,a,N1,N2,d1)-lam*virt2(h1,a,N1,N2,d1)
 _,DW,D2W,*_=evalQ(v+u)
 V1,V2=ints(DY),ints(D2);W1,W2=ints(DW),ints(D2W)
 bad=[]
 for I in data['bad_quads']:
  den,dy=V1;vv=[sub0(Yint[i],Yint[I[0]]) for i in I[1:]];dv=[sub0(dy[i],dy[I[0]]) for i in I[1:]]
  ok=False
  for J in it.combinations(range(4),3):
   A0=[tuple(r[j] for j in J) for r in vv];B0=[tuple(r[j] for j in J) for r in dv]
   if sum(det0(A0[:j]+[B0[j]]+A0[j+1:]) for j in range(3)):ok=True;break
  if not ok:bad.append(I)
 firstbad=[I for I in data['first_sets'] if not Dfive(V1,I)]
 cross=[];keepcross=[]
 for I,r in R.items():
  q=Qfive(W1,W2,I)-Qfive(U1,U2,I)-Qfive(V1,V2,I);(cross if r==1 else keepcross).append(q)
 out={'all_72_first_derivatives_zero_on_transverse_u':True,'trial':trial,'lambda':str(lam),'h2_adjusted_second':str(v2),'bad4_unbroken':len(bad),'first_sets_unbroken':len(firstbad),'other_ring_cross_nonzero':sum(bool(x) for x in cross),'other_ring_cross_coefficients':[str(x) for x in cross],'kept_ring_cross_nonzero':sum(bool(x) for x in keepcross),'kept_ring_cross_coefficients':[str(x) for x in keepcross],'v':[str(x) for x in v],'u':[str(x) for x in u]}
 print(json.dumps(out,sort_keys=True),flush=True)
 if v2 and not bad and not firstbad and all(cross):break
