import numpy as np,json
from scipy.spatial import ConvexHull
N=7;k=2;u=1;v=3;a=48/73;b=55/73
th=2*np.pi*np.arange(N)/N;C=np.stack([a*np.cos(th),a*np.sin(th),b*np.cos(k*th),b*np.sin(k*th)],1)
D=C[[u,v]]-C[0];s,t=np.linalg.solve(D@D.T,np.diag(D@D.T)/2);al=[1-s-t,s,t]
T=[(j,(j+u)%N,(j+v)%N) for j in range(N)]+[((j+u+v)%N,(j+v)%N,(j+u)%N) for j in range(N)]
P=np.array([np.array(al)@C[list(t)] for t in T]);rho=np.linalg.norm(P[0]);w=P[0]-rho*np.array([0,0,0,1]);H=np.eye(4)-2*np.outer(w,w)/(w@w)
Cp=C@H.T;Q=P@H.T;Y=Q[1:,:3]/(rho-Q[1:,3,None]);W=np.cross(Cp[0,:3],Cp[u,:3])
z=Y[np.array([7,11,13])-1].mean(axis=0)-100*W+np.array([.001,.002,.003])
A=np.r_[Y,Y+100*W];x=lambda q:np.r_[2*q,(q@q)-1]/(1+q@q)
B=np.array([x(y) for y in A]+[np.array([0,0,0,1]),x(z)])
h=ConvexHull(B);facets={tuple(map(int,np.where(abs(B@e[:4]+e[4])<1e-10)[0])) for e in h.equations}
S=[]
for i in range(7):
 ids=[j-1 for j,t in enumerate(T) if j and i in t]
 if i in (0,1,3):S.append(tuple(ids+[j+13 for j in ids]+[26]))
 else:S.extend([tuple(ids),tuple(j+13 for j in ids)])
S=set(S)
from collections import Counter
print(json.dumps({"tetra":sorted(facets-S),"selected":sorted(S),"all":len(facets),"size_counts":dict(Counter(map(len,facets))),"missing_selected":list(S-facets),"extra_nontri":[f for f in facets-S if len(f)>4],"simplices":len(h.simplices)},separators=(",",":")))
