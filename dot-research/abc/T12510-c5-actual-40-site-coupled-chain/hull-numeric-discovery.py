import numpy as np,json
from scipy.spatial import ConvexHull
N=7;k=2;u=1;v=3;a=48/73;b=55/73
th=2*np.pi*np.arange(N)/N;C=np.stack([a*np.cos(th),a*np.sin(th),b*np.cos(k*th),b*np.sin(k*th)],1);D=C[[u,v]]-C[0];s,t=np.linalg.solve(D@D.T,np.diag(D@D.T)/2);al=[1-s-t,s,t]
T=[(j,(j+u)%N,(j+v)%N) for j in range(N)]+[((j+u+v)%N,(j+v)%N,(j+u)%N) for j in range(N)]
P=np.array([np.array(al)@C[list(t)] for t in T]);rho=np.linalg.norm(P[0]);w=P[0]-rho*np.array([0,0,0,1]);H=np.eye(4)-2*np.outer(w,w)/(w@w)
C1=C@H.T;Q=P@H.T;Y=Q[1:,:3]/(rho-Q[1:,3,None]);W=np.cross(C1[0,:3],C1[1,:3]);L=100*W
A=np.r_[Y,Y+L];sph=lambda y:np.r_[2*y,y@y-1]/(1+y@y)
B=np.array([sph(y) for y in A]+[np.array([0,0,0,1])])
# established old 11 caps plane coefficients in B chart
spec=[]
for i in range(7):
 ids=[j-1 for j,t in enumerate(T) if j and i in t]
 if i in (0,1,3):spec.append((np.r_[C1[i,:3],rho],rho,tuple(ids+[j+13 for j in ids]+[26])))
 else:
  gam=C1[i,3]-rho;b0=-C1[i,:3]/gam;r2=(1-rho*rho)/gam**2
  for start,shift in [(0,np.zeros(3)),(13,L)]:
   b1=b0+shift;d=b1@b1-r2;spec.append((np.r_[2*b1,d-1],1+d,tuple(j+start for j in ids)))
port=7;pole=B[port];w=pole-np.array([0,0,0,1]);H2=np.eye(4)-2*np.outer(w,w)/(w@w)
Z=B@H2.T;ids=[j for j in range(27) if j!=port];Q2={j:Z[j,:3]/(1-Z[j,3]) for j in ids};Y2=np.array([Q2[j] for j in ids]);ix={j:k for k,j in enumerate(ids)}
map0=lambda j:26 if j==0 else j-1
C2=C1@H2.T;W2=np.cross(C2[2,:3],C2[4,:3])
print('W2',W2,'norm',np.linalg.norm(W2),'old finite max',np.linalg.norm(Y2,axis=1).max(),flush=True)
Bbounds=[]
for n,d,L0 in spec:
 n2=H2@n
 if port in L0:
  print('shared',L0,'gam',n2[3]-d,flush=True);continue
 g=n2[3]-d;cc=-n2[:3]/g;rad=np.sqrt(n2@n2-d*d)/abs(g);Bbounds.append((np.linalg.norm(cc),rad))
print('finite bounds',max(x[0] for x in Bbounds),max(x[1] for x in Bbounds),flush=True)
corn=[1,2,4];zbar=np.mean([Q2[map0(j)] for j in corn],axis=0)
print('margin',[(rho-C2[i,:3]@zbar) for i in T[8]],flush=True)

shift=100*W2
js=[j for j in range(14) if j!=8];YY=np.array([Q2[map0(j)]+shift for j in js]);final=np.r_[Y2,YY];zp=zbar-shift+np.array([.001,.002,.003])
B3=np.array([sph(x) for x in final]+[np.array([0,0,0,1]),sph(zp)])
h=ConvexHull(B3);eqs=h.equations;F={tuple(map(int,np.where(abs(B3@n[:4]+n[4])<1e-10)[0])) for n in eqs}
ix[port]=39;M3={j:26+k for k,j in enumerate(js)};M3[8]=39
selected=[]
for n,d,LL in spec:
 LL=list(LL);LL3=[ix[j] for j in LL]
 if port in LL:
  # find corresponding center via first group labels
  ci=next(i for i in T[8] if set(LL)=={map0(j) for j in range(14) if i in T[j]})
  LL3.extend(M3[j] for j in js if ci in T[j])
 selected.append(tuple(sorted(LL3)))
for i in set(range(7))-set(T[8]):
 selected.append(tuple(M3[j] for j in js if i in T[j]))
assert set(selected)=={f for f in F if len(f)>4}
print(json.dumps({"tetra":sorted(f for f in F if len(f)==4),"selected":sorted(selected)},sort_keys=True))
