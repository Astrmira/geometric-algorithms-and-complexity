#!/usr/bin/env python3
from pathlib import Path
CERT=(Path(__file__).resolve().parent/"cert.txt").read_text()

import numpy as np,itertools,json,random
R=random.Random(8104927)
raw=[list(map(int,l.split())) for l in CERT.splitlines()];P=raw[1:22]
T=[(i,7+j,14+4*(i+j)%7) for i in range(7) for j in range(7)]
Q=np.array(list(itertools.combinations(range(21),4)),dtype=np.int16);QI={tuple(q):i for i,q in enumerate(Q)}
def det3(a,b,c):
 return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def chiro(q):
 D=[[P[i][k]-P[q[0]][k] for k in range(3)] for i in q[1:]]
 x=det3(*D)
 return (x<0)-(x>0) # homogeneous last column 1
S0=np.array([chiro(q.tolist()) for q in Q],dtype=np.int8);assert all(S0)
pairs=[];circs=[];orient=[]
for i,j in itertools.combinations(range(49),2):
 if set(T[i])&set(T[j]):continue
 pairs.append((i,j));L=tuple(sorted(T[i]+T[j]))
 for C in itertools.combinations(L,5):
  circs.append([QI[C[:k]+C[k+1:]] for k in range(5)])
  orient.append([(-1)**k*(1 if z in T[i] else -1) for k,z in enumerate(C)])
CI=np.array(circs,dtype=np.int32);CO=np.array(orient,dtype=np.int8)
A5=np.array([[QI[C[:k]+C[k+1:]] for k in range(5)] for C in itertools.combinations(range(21),5)],dtype=np.int32);AO=np.array([1,-1,1,-1,1],dtype=np.int8)
gpid=[];gpf=[]
def orient4(x):
 s=(-1)**sum(x[i]>x[j] for i in range(4) for j in range(i+1,4))
 return QI[tuple(sorted(x))],s
for I in itertools.combinations(range(21),2):
 for a,b,c,d in itertools.combinations([u for u in range(21) if u not in I],4):
  z=[orient4(I+t) for t in [(a,b),(c,d),(a,c),(b,d),(a,d),(b,c)]]
  gpid.append([x for x,s in z]);gpf.append([z[0][1]*z[1][1],-z[2][1]*z[3][1],z[4][1]*z[5][1]])
G=np.array(gpid,dtype=np.int32);GF=np.array(gpf,dtype=np.int8);del gpid,gpf
def invert(A):
 flat=A.ravel();idx=np.argsort(flat,kind='stable');vv=flat[idx]
 return np.split(idx//A.shape[1],np.searchsorted(vv,np.arange(1,len(Q))))
GI=invert(G);AI=invert(A5);CCI=invert(CI)
K=QI[(11,13,15,16)];ks=GI[K];kg=G[ks];kp=(kg==K).argmax(1)//2
def oddgp(S,subset):
 v=S[G[subset]];t=v[:,::2]*v[:,1::2]*GF[subset];ss=t.sum(1);assert np.all(abs(ss)==1)
 return (t!=ss[:,None]).argmax(1).astype(np.int8)
def aa(S,subset):
 v=S[A5[subset]]*AO;s=v.sum(1);assert np.all(abs(s)<5)
 q=(abs(s)==3)
 out=np.full(len(subset),-1,dtype=np.int8);out[q]=(v[q]!=np.sign(s[q,None])).argmax(1)
 return out
def cflags(S,subset):
 v=S[CI[subset]]*CO[subset]
 return (v.min(1)>0)|(v.max(1)<0)
def violated(F):
 S=S0.copy();S[list(F)]*=-1
 if F:
  gi=np.unique(np.concatenate([GI[j] for j in F]));v=S[G[gi]];z=v[:,::2]*v[:,1::2]*GF[gi];badg=gi[abs(z.sum(1))==3]
  ai=np.unique(np.concatenate([AI[j] for j in F]));v=S[A5[ai]]*AO;bada=ai[abs(v.sum(1))==5]
 else:badg=[];bada=[]
 # all disjoint conditions
 badc=np.flatnonzero(cflags(S,np.arange(len(CI))))
 sets=[]
 for ix in badg:sets.append(tuple(sorted(set(map(int,G[ix]))-F)))
 for ix in bada:sets.append(tuple(sorted(set(map(int,A5[ix]))-F)))
 for ix in badc:sets.append(tuple(sorted(set(map(int,CI[ix]))-F)))
 return list(set(sets)),len(badg),len(bada),len(badc)
def pack(C,order=0):
 # greedy disjoint residual witness sets; count is rigorous lower bound
 if not C:return []
 f={}
 for s in C:
  for j in s:f[j]=f.get(j,0)+1
 if order==0:k=lambda s:(len(s),sum(f[j] for j in s),s)
 elif order==1:k=lambda s:(len(s),max((f[j] for j in s),default=0),s)
 elif order==2:k=lambda s:(sum(f[j] for j in s),len(s),s)
 else:k=lambda s:(len(s),R.random())
 used=set();out=[]
 for s in sorted(C,key=k):
  if not set(s)&used:out.append(s);used.update(s)
 return out

# exact recursive proof tree for bounded Hamming, using disjoint supports + branching
nodes=0;prunes=0;deep=0;success=None;cache=set()
def dfs(F,k):
 global nodes,prunes,deep,success
 f=tuple(sorted(F))
 if f in cache:return False
 cache.add(f);nodes+=1;deep=max(deep,len(F))
 V,*counts=violated(F)
 if not V:
  success=F.copy();return True
 rem=k-len(F)
 if not rem or any(not a for a in V):prunes+=1;return False
 p=max((pack(V,i) for i in range(3)),key=len)
 if len(p)>rem:prunes+=1;return False
 # choose shortest set with maximal per-variable overlap with all invalid constraints
 freq={}
 for s in V:
  for j in s:freq[j]=freq.get(j,0)+1
 q=min(V,key=lambda s:(len(s),-sum(freq[j] for j in s),s))
 for j in sorted(q,key=lambda j:-freq[j]):
  if dfs(F|{j},k):return True
 return False

if __name__=="__main__":
 assert np.all(abs((S0[G][:,::2]*S0[G][:,1::2]*GF).sum(1))==1)
 assert np.all(abs((S0[A5]*AO).sum(1))<5)
 assert int(cflags(S0,np.arange(len(CI))).sum())==2
 ok=dfs(set(),17);assert not ok
 flips=[[0,3,15,19],[0,13,15,16],[3,15,16,18],[0,3,16,18],[3,5,16,18],[3,5,8,16],[3,8,11,16],[0,3,5,16],[8,15,16,19],[0,15,16,19],[0,3,11,16],[3,8,15,16],[3,8,16,18],[3,11,15,16],[3,11,16,18],[2,3,16,18],[0,3,15,16],[3,5,15,16]]
 Z=S0.copy();ids=[QI[tuple(q)] for q in flips];assert len(set(ids))==18;Z[ids]*=-1
 assert np.all(abs((Z[G][:,::2]*Z[G][:,1::2]*GF).sum(1))==1)
 assert np.all(abs((Z[A5]*AO).sum(1))<5)
 assert not cflags(Z,np.arange(len(CI))).any()
 print(json.dumps(dict(affine_signs=len(Q),GP=len(G),acyclicity=len(A5),disjoint_circuits=len(CI),k17_possible=ok,search_nodes=nodes,prunes=prunes,max_depth=deep,abstract_matching_distance=len(ids),abstract_matching_flips=flips),indent=2))
