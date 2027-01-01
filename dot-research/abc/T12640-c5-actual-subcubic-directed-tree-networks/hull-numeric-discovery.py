import itertools as it,numpy as np,collections as co
N=13;k=5;u=2;v=3;a=21/29;b=20/29
th=2*np.pi*np.arange(N)/N;C=np.stack([a*np.cos(th),a*np.sin(th),b*np.cos(k*th),b*np.sin(k*th)],1);D=C[[u,v]]-C[0];s,t=np.linalg.solve(D@D.T,np.diag(D@D.T)/2);al=np.array([1-s-t,s,t])
T=[(j,(j+u)%N,(j+v)%N) for j in range(N)]+[((j+u+v)%N,(j+v)%N,(j+u)%N) for j in range(N)]
P=np.array([al@C[list(t)] for t in T]);rho=np.linalg.norm(P[0])

from scipy.spatial import ConvexHull
import json
y=np.array([19,-6,99])/50;pole=np.r_[2*y,y@y-1]/(1+y@y)
B=np.r_[P/rho,[pole]]
h=ConvexHull(B)
F={tuple(map(int,np.where(abs(B@n[:4]+n[4])<1e-10)[0])) for n in h.equations}
selected={tuple(j for j,t in enumerate(T) if i in t) for i in range(N)}
assert {f for f in F if len(f)!=4}==selected
print(json.dumps({'tetra':sorted(f for f in F if len(f)==4),'selected':sorted(selected)},sort_keys=True))
