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

FT=[[j for j,I in enumerate(T) if set(I)<=set(f)] for f in F];TF=co.defaultdict(list)
for f,ff in enumerate(FT):
 for t in ff:TF[t].append(f)
Nm=[]
for f,L in enumerate(FT):
 arr=[]
 for i in F[f]:
  a=0
  for t in L:
   if i in T[t]:a|=1<<next(g for g in TF[t] if g!=f)
  assert a.bit_count()==4;arr.append(a)
 Nm.append(arr)
ok={}
for k in range(1,9):
 rows=[]
 for R in it.combinations(range(24),k):
  mask=sum(1<<i for i in R)
  if all((mask&a) for f in R for a in Nm[f]):rows.append(R)
 ok[k]=rows;print(k,len(rows),rows[:1],flush=True)
 if k>=7 and rows:break
print(__import__('json').dumps({str(k):{'count':len(v),'rows':v if k<=7 else []} for k,v in ok.items()},sort_keys=True))
