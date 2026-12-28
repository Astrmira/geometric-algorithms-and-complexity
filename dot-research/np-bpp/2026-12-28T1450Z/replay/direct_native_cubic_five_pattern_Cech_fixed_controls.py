# Predeclared pure small direct native simple 3-regular 3-uniform row controls, no source compiler.
import random,collections,itertools,json,hashlib,sys,os
out=[]
for n in [9,12]:
 for q in range(3):
  seed=989000+n+q;r=random.Random(seed);st=[i for i in range(n) for _ in range(3)];attempt=0
  while True:
   attempt+=1;r.shuffle(st);R=[tuple(sorted(st[i:i+3])) for i in range(0,3*n,3)];
   if all(len(set(t))==3 for t in R) and len(set(R))==n:break
  adj=collections.defaultdict(set)
  for j,row in enumerate(R):
   for i in row:adj[j+n].add(i);adj[i].add(j+n)
  seen={0};stack=[0]
  for v in stack:
   for w in adj[v]:
    if w not in seen:seen.add(w);stack.append(w)
  g=10**9
  for s in adj:
   dist={s:0};pr={s:-1};Q=collections.deque([s])
   while Q:
    u=Q.popleft()
    for v in adj[u]:
     if v not in dist:dist[v]=dist[u]+1;pr[v]=u;Q.append(v)
     elif pr[u]!=v and pr[v]!=u:g=min(g,dist[u]+dist[v]+1)
  assert g%2==0
  C=[]
  for row in R:
   for z in itertools.product(range(2),repeat=3):
    if sum(z)==1:continue
    C.append([i+1 if b==0 else -(i+1) for i,b in zip(row,z)])
  hist=collections.Counter();legal=collections.Counter()
  for x in itertools.product(range(2),repeat=n):
   bad=sum(sum(x[i] for i in row)!=1 for row in R);assert bad==sum(not any(bool(x[abs(l)-1])==(l>0) for l in c) for c in C);hist[bad]+=1
   if sum(x)<=n//3:legal[sum(sum(x[i] for i in row)!=1 for row in R)]+=1
  raw=json.dumps({'N':n,'rows':R},separators=(',',':'));h=hashlib.sha256(raw.encode()).hexdigest();d={'raw_sha256':h,'seed':seed,'N':n,'rows':R,'core_clauses':C,'girth_Berge':g//2,'connected':len(seen)==2*n,'allword_min_bad':min(hist),'allword_hist':dict(hist),'legal_min_bad':min(legal),'permutation_attempts':attempt};out.append(d);open(sys.argv[1]+f'/direct-native-Cech-{seed}.json','w').write(json.dumps(d,indent=2)+'\n');print({k:v for k,v in d.items() if k not in ('rows','core_clauses','allword_hist')})
open(sys.argv[1]+'/direct-native-Cech-fixed-controls-summary.json','w').write(json.dumps(out,indent=2)+'\n')
