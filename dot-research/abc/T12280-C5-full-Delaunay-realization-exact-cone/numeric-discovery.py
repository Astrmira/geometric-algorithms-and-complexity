import numpy as np,json
from scipy.spatial import ConvexHull
N=53;k=20;u=8;v=3;a=.6;b=.8
j=np.arange(N);th=2*np.pi*j/N
C=np.stack([a*np.cos(th),a*np.sin(th),b*np.cos(k*th),b*np.sin(k*th)],1)
D=C[[u,v]]-C[0];s,t=np.linalg.solve(D@D.T,np.diag(D@D.T)/2);al=np.array([1-s-t,s,t])
T=[(j,(j+u)%N,(j+v)%N) for j in range(N)]+[((j+u+v)%N,(j+v)%N,(j+u)%N) for j in range(N)]
P=np.array([al@C[list(t)] for t in T]);rho=np.linalg.norm(P[0]);pole=np.array([5851561,142721,99179,2581])/5854142*rho
Q=np.vstack([P,pole]);h=ConvexHull(Q)
groups={tuple(map(int,np.where(np.abs(Q@e[:4]+e[4])<1e-8)[0])) for e in h.equations}
S={tuple(j for j,t in enumerate(T) if i in t) for i in range(N)}
assert S<=groups and all(len(F)==4 for F in groups-S)
print(json.dumps({"tetra":sorted(groups-S),"six":sorted(S),"num_hull_simplices":len(h.simplices),"scope":"candidate only; numerical hull discovery, exact support and ridge replay required"},separators=(",",":")))
