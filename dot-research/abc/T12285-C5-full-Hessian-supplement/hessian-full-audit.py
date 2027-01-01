import itertools as it,json,sys,time
N=53;k=20;u=8;v=3
p,z,I = (2000000001877,917882173228,291952981509) if len(sys.argv)==1 or sys.argv[1]=="2" else (1000000003801,991263932449,102352623986)
assert pow(z,N,p)==1 and z!=1 and I*I%p==p-1
inv=lambda x:pow(int(x)%p,-1,p)
Z=[pow(z,j,p) for j in range(N)]
A=3*inv(5)%p;B=4*inv(5)%p;Ad=36*inv(25)%p;Bd=-27*inv(25)%p
raw=[((Z[t]+Z[-t%N])*inv(2)%p,(Z[t]-Z[-t%N])*inv(2*I)%p,(Z[k*t%N]+Z[-k*t%N])*inv(2)%p,(Z[k*t%N]-Z[-k*t%N])*inv(2*I)%p) for t in range(N)]
C=[tuple(x*y%p for x,y in zip(r,(A,A,B,B))) for r in raw]
Cd=[tuple(x*y%p for x,y in zip(r,(Ad,Ad,Bd,Bd))) for r in raw]
dot=lambda a,b:sum(x*y for x,y in zip(a,b))%p
sub=lambda a,b:tuple((x-y)%p for x,y in zip(a,b))
G1=dot(sub(C[u],C[0]),sub(C[u],C[0]));G2=dot(sub(C[v],C[0]),sub(C[v],C[0]));G12=dot(sub(C[u],C[0]),sub(C[v],C[0]));G=(G1*G2-G12*G12)%p
s=(G1*G2-G12*G2)*inv(2*G)%p;t=(G1*G2-G12*G1)*inv(2*G)%p;al=[(1-s-t)%p,s,t]
T=[(j,(j+u)%N,(j+v)%N) for j in range(N)]+[((j+u+v)%N,(j+v)%N,(j+u)%N) for j in range(N)]
P=[tuple(sum(a*C[i][k] for a,i in zip(al,t))%p for k in range(4)) for t in T]
rho2=dot(P[0],P[0]);assert all(dot(x,x)==rho2 for x in P)
S=[[] for _ in C]
for j,t in enumerate(T):
 for role,i in enumerate(t):S[i].append((j,role))
def rf(A,aug=0,forward=False):
 A=[list(map(lambda x:x%p,row)) for row in A];r=0;piv=[]
 for j in range(len(A[0])-aug):
  q=next((q for q in range(r,len(A)) if A[q][j]),None)
  if q is None:continue
  A[r],A[q]=A[q],A[r];v=inv(A[r][j]);A[r]=[x*v%p for x in A[r]]
  iss=range(r+1,len(A)) if forward else range(len(A))
  for i in iss:
   if i!=r and A[i][j]:
    v=A[i][j];A[i]=[(x-v*y)%p for x,y in zip(A[i],A[r])]
  piv.append(j);r+=1
  if r==len(A):break
 return A,piv
def null(A):
 R,piv=rf(A);n=len(A[0])
 return [tuple(int(j==k) if j not in piv else -R[piv.index(j)][k]%p for j in range(n)) for k in range(n) if k not in piv]
bas=[];free=[]
for x in P:
 pivot=next(i for i,v in enumerate(x) if v);free.append([j for j in range(4) if j!=pivot]);B0=[]
 for j in free[-1]:
  B0.append(tuple(1 if i==j else -x[j]*inv(x[pivot])%p if i==pivot else 0 for i in range(4)))
 bas.append(B0)
m=6*N;DF=[];H=[{} for i in range(m)]
def addH(i,j,z):H[i][j]=(H[i].get(j,0)+z)%p
for t,B0 in enumerate(bas):
 sig=1 if t<N else -1
 for i,b1 in enumerate(B0):
  for j,b2 in enumerate(B0):addH(3*t+i,3*t+j,-sig*dot(b1,b2))
for i,S0 in enumerate(S):
 anchors=[j for j,r in S0 if j not in (0,N)][:4]
 M=[[*P[j],-1] for j in anchors]+[[*C[i],0]]
 R,piv=rf([row+[int(k==j) for j in range(5)] for k,row in enumerate(M)],5);assert piv==list(range(5))
 mi=[row[5:] for row in R]
 dn={};dd={}
 for k,j in enumerate(anchors):
  for e,b in enumerate(bas[j]):
   d=-dot(C[i],b)%p
   dn[3*j+e]=tuple(mi[a][k]*d%p for a in range(4));dd[3*j+e]=mi[4][k]*d%p
 for j,role in S0:
  lam=(1 if j<N else -1)*al[role]%p
  # stress Hessian times local plane derivatives
  for a,w in dn.items():
   for e,b in enumerate(bas[j]):
    x=lam*dot(w,b)%p;f=3*j+e;addH(a,f,x);addH(f,a,x)
  if j in anchors:continue
  row=[0]*m
  for a,w in dn.items():row[a]=(dot(w,P[j])-dd[a])%p
  for e,b in enumerate(bas[j]):row[3*j+e]=dot(C[i],b)
  DF.append(row)
assert len(DF)==106
K=null(DF);assert len(K)==213
assert all(H[i].get(j,0)==H[j].get(i,0) for i in range(m) for j in range(m))
print("kernel",len(K),flush=True)
# Restrict to K using sparse block structure.
HK=[[sum(v*w[j] for j,v in row.items() if v)%p for w in K] for row in H]
B0=[[sum(w[i]*HK[i][j] for i in range(m) if w[i])%p for j in range(len(K))] for w in K]
assert all(B0[i][j]==B0[j][i] for i in range(len(K)) for j in range(len(K)))
rank=len(rf(B0,forward=True)[1]);print("HESSIAN_RANK",rank,flush=True)
# Tangents of rotations, conformal boosts, and varying a,b with normalization to rho.
V=[]
for i,j in it.combinations(range(4),2):
 V.append([tuple(x[j] if k==i else -x[i]%p if k==j else 0 for k in range(4)) for x in P])
for j in range(4):V.append([tuple((int(k==j)-x[j]*x[k]*inv(rho2))%p for k in range(4)) for x in P])
d1=sub(C[u],C[0]);d2=sub(C[v],C[0]);dd1=sub(Cd[u],Cd[0]);dd2=sub(Cd[v],Cd[0])
g1d=2*dot(d1,dd1)%p;g2d=2*dot(d2,dd2)%p;g12d=(dot(d1,dd2)+dot(d2,dd1))%p
r1=(g1d*inv(2)-g1d*al[1]-g12d*al[2])%p;r2=(g2d*inv(2)-g12d*al[1]-g2d*al[2])%p
sd=(G2*r1-G12*r2)*inv(G)%p;td=(G1*r2-G12*r1)*inv(G)%p;ald=[(-sd-td)%p,sd,td]
Pd=[tuple(sum(a*C[i][k]+b*Cd[i][k] for a,b,i in zip(ald,al,t))%p for k in range(4)) for t in T]
ld=dot(P[0],Pd[0])*inv(rho2)%p
V.append([tuple((y-ld*x)%p for x,y in zip(q,r)) for q,r in zip(P,Pd)])
VV=[[w[j][i] for j in range(len(P)) for i in free[j]] for w in V]
assert all(dot(row,w)==0 for row in DF for w in VV)
arank=len(rf(VV,forward=True)[1])
assert arank==11
for w in VV:
 y=[sum(v*w[j] for j,v in row.items())%p for row in H]
 assert all(dot(y,z)==0 for z in K)
print(json.dumps({"prime":p,"derivative_rank":m-len(K),"kernel_dimension":len(K),"hessian_rank_mod":rank,"candidate_family_tangent_rank":arank,"alpha":al,"rho2":rho2,"alpha_derivative":ald,"rho_log_derivative":ld,"mixed_null_tests":len(K)*len(VV)},sort_keys=True))
