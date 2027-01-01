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
FT=[[j for j,I in enumerate(T) if set(I)<=set(f)] for f in F]
adj={}
for i,j in it.combinations(range(24),2):
 z=set(FT[i])&set(FT[j])
 if z:
  assert len(z)==1;adj[i,j]=adj[j,i]=next(iter(z))
nxt={}
for (j,i),t in adj.items():
 t2=set(F[i])-set(T[t])
 z=[k for k in range(24) if (i,k) in adj and set(T[adj[i,k]])==t2]
 assert len(z)==1;nxt[j,i]=z[0]
seen=set();cycles=set()
for j,i in adj:
 if (j,i) in seen:continue
 L=[];a,b=j,i
 while (a,b) not in seen:
  seen.add((a,b));L.append(a);a,b=b,nxt[a,b]
 assert len(set(L))==len(L)
 cycles.add(tuple(sorted(L)))
print('opposite face cycles',len(cycles),co.Counter(map(len,cycles)))
cy=sorted(cycles);parts=[]
def dfs(left,parts0):
 if not left:parts.append(parts0);return
 a=min(left)
 for z in cy:
  if a in z and set(z)<=left:dfs(left-set(z),parts0+[z])
dfs(set(range(24)),[])
print('partitions',len(parts),parts[:3])

results=[];seen=set()
for P in parts:
 for merge in it.combinations(range(4),2):
  Q=[set(P[i]) for i in range(4) if i not in merge]+[set(P[merge[0]])|set(P[merge[1]])]
  key=tuple(sorted(tuple(sorted(q)) for q in Q))
  if key in seen:continue
  seen.add(key)
  cid={f:i for i,q in enumerate(Q) for f in q}
  TF=co.defaultdict(list)
  for f,ff in enumerate(FT):
   for t in ff:TF[t].append(f)
  TR=[t for t,fs in sorted(TF.items()) if cid[fs[0]]!=cid[fs[1]]]
  CE=sorted(set(i for t in TR for i in T[t]));cols=[4*i+l for i in CE for l in range(4)]
  r=rank([[DD[j][i] for i in cols] for j in TR]);delta=len(TR)-(len(Q)-1)-r
  # verify C4-free link
  C4=0
  for i in CE:
   E0={tuple(j for j in T[t] if j!=i) for t in TR if i in T[t]}
   V=sorted(set(sum(map(list,E0),[])))
   for a,b,c,d in it.combinations(V,4):
    for I in ((a,b,c,d),(a,b,d,c),(a,c,b,d)):
     if all(tuple(sorted((I[j],I[(j+1)%4]))) in E0 for j in range(4)):C4+=1
  results.append((delta,len(TR),len(CE),r,C4,key))
print('merge results',co.Counter((a,b,c,e) for a,b,c,d,e,f in results),flush=True)
for r in sorted(results)[:4]:print(r,flush=True)
