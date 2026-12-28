# Actual source-only minority graph and exact modular rank diagnostics, no target.
import sys,json,collections,numpy as np
D=json.load(open(sys.argv[1]));out=[];p=1000003
for F in [D['formulas'][i] for i in [0,7,8,11,14]]:
 C=F['clauses'];n=max(abs(l) for c in C for l in c);m=len(C);cnt=collections.Counter(l for c in C for l in c);A=np.zeros((m,n),dtype=np.int64);L=A.copy();occ=collections.defaultdict(list);pol={i:1 if cnt[i]<cnt[-i] else -1 for i in range(1,n+1)}
 for j,c in enumerate(C):
  for l in c:
   i=abs(l);a=1 if l>0 else -1;A[j,i-1]=a
   if a==pol[i]:L[j,i-1]=1;occ[i].append(j)
 def rank(M):
  M=M.copy()%p;k=0
  for j in range(M.shape[1]):
   nz=np.flatnonzero(M[k:,j]);
   if not len(nz):continue
   i=k+int(nz[0]);M[[i,k]]=M[[k,i]];M[k]=M[k]*pow(int(M[k,j]),-1,p)%p;q=M[k+1:,j].copy();M[k+1:]=(M[k+1:]-q[:,None]*M[k])%p;k+=1
   if k==M.shape[0]:break
  return k
 adj=[[] for j in C];half=[0]*m
 for i,Ls in occ.items():
  if len(Ls)==1:half[Ls[0]]+=1
  else:a,b=Ls;adj[a].append(b);adj[b].append(a)
 rem=set(range(m));parts=[];expected=0
 while rem:
  v=min(rem);rem.remove(v);st=[v];color={v:0};bi=True
  for u in st:
   for w in adj[u]:
    if w not in color:color[w]=1-color[u];st.append(w);rem.remove(w)
    elif color[w]==color[u]:bi=False
  h=sum(half[j] for j in st);e=sum(len(adj[j]) for j in st)//2;expected+=len(st)-int(bi and h==0);parts.append((len(st),e,h,bi))
 rA=rank(A);rL=rank(L);rAL=rank(np.c_[A,L]);assert rL==expected
 rec={'seed':F['seed'],'n':n,'m':m,'rank_A_mod':rA,'rank_L_mod':rL,'rank_A_L_mod':rAL,'rank_quotient_RL_if_rA_full':rAL-rA,'local_L_kernel_dim':n-rL,'split_dependency_dim_mod':n+rA-rAL,'all_majority_rows':int((L.sum(axis=1)==0).sum()),'minority_component_hist':[{'nodes':k[0],'edges':k[1],'halfedges':k[2],'bipartite':k[3],'components':v} for k,v in sorted(collections.Counter(parts).items())]};out.append(rec);print({k:v for k,v in rec.items() if k!='minority_component_hist'})
open(sys.argv[2],'w').write(json.dumps(out,indent=2)+'\n')
