import itertools as it,collections as co,json
N=7;T=[(j,(j+1)%N,(j+3)%N) for j in range(N)]+[((j+4)%N,(j+3)%N,(j+1)%N) for j in range(N)]
out=[]
for g in range(1,61):
 mp=[tuple(range(N))];n=N;shared=[];sf=set()
 for k in range(1,g):
  port=0 if k%2 else 8;P=T[port];old=mp[-1];new={}
  for i in P:new[i]=old[i]
  for i in range(N):
   if i not in new:new[i]=n;n+=1
  mp.append(tuple(new[i] for i in range(N)))
  t=tuple(sorted(old[i] for i in P));sf.add(t);shared.append((k-1,k,t))
 F=co.defaultdict(int)
 for k,mm in enumerate(mp):
  for j,t in enumerate(T):
   f=tuple(sorted(mm[i] for i in t));F[f]+=(-1)**(k+(j>=N))
 assert {f for f,z in F.items() if z==0}==sf and len(F)==13*g+1
 F={f:z for f,z in F.items() if z}
 assert len(F)==12*g+2 and co.Counter(F.values())=={-1:6*g+1,1:6*g+1}
 E=co.defaultdict(list)
 for f,z in F.items():
  for e in it.combinations(f,2):E[e].append(z)
 assert all(sorted(v)==[-1,1] for v in E.values())
 vdeg=co.Counter()
 for v in range(n):
  A=co.defaultdict(set)
  for f in F:
   if v in f:
    a,b=[i for i in f if i!=v];A[a].add(b);A[b].add(a)
  assert all(len(w)==2 for w in A.values())
  seen={next(iter(A))};Q=list(seen)
  for a in Q:
   for b in A[a]:
    if b not in seen:seen.add(b);Q.append(b)
  assert len(seen)==len(A);vdeg[len(A)]+=1
 assert n==4*g+3 and vdeg[10]==3*(g-1) and vdeg[6]==g+6
 assert n-len(E)+len(F)==2-2*g
 # row signs and dual-face orientability: use triangle ordered source tuples, propagate orientability via shared edge
 oriented={};Adj=co.defaultdict(list)
 for f in F:
  for i in range(3):
   e=f[:i]+f[i+1:];Adj[e].append((f,(-1)**i))
 A=co.defaultdict(list)
 for val in Adj.values():
  (f,s),(h,t)=val;A[f].append((h,-s*t));A[h].append((f,-s*t))
 first=next(iter(F));z={first:1};Q=[first]
 for a in Q:
  for b,s in A[a]:
   v=z[a]*s
   if b not in z:z[b]=v;Q.append(b)
   else:assert z[b]==v
 assert len(z)==len(F)
 out.append({'g':g,'vertices':n,'faces':len(F),'edges':len(E),'euler':n-len(E)+len(F),'link_degrees':dict(vdeg),'orientable':True,'signed_faces':dict(co.Counter(F.values()))})
print(json.dumps(out,sort_keys=True))
