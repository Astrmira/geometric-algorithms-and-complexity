import itertools,collections
C=itertools.combinations;P=itertools.permutations
tris=sorted(C(range(7),3),key=lambda t:(t[2],t[0]));tn={t:i for i,t in enumerate(tris)}
ps=list(C(range(7),2));pn={t:i for i,t in enumerate(ps)}
def parity(t):return sum(a>b for a,b in C(t,2))%2
TS=[[ (tn[tuple(sorted(p[i] for i in t))],parity(tuple(p[i] for i in t))) for t in tris] for p in P(range(7))]
def orb(w):return {sum((((w>>j)&1)^z)<<k for k,(j,z) in enumerate(t)) for t in TS}
W=[33285996559,33754710031,33821818895,25769803807,30064771103,33285996575,33582743583,33586937887,25769803839,30064771135,25769803903,33586937983,33821819007,34358689934,32212254894,32648462510,32665239726,32676774062,32680968366,32748077230,32212254910,32748077310,34358690046,33806090636,33820770700,33821819276,32715571628,32732348844,32748077564,25769804287,30063723377]
orbits={};labels={}
for j,w in enumerate(W):
 o=orb(w);o|={v^((1<<35)-1) for v in o}
 for v in o:labels.setdefault(v,[]).append(j)
 orbits[j]=o
assert len(labels)==149520
print('union codes',len(labels),flush=True)
allow6=collections.defaultdict(set)
for v in labels:allow6[v&((1<<20)-1)].add(v>>20)
print('unique fixed6',len(allow6),'avg completion',len(labels)/len(allow6),flush=True)
def sg(w,t):return ((w>>tn[tuple(sorted(t))])&1)^parity(t)
def extend(w):
 allowed=[];masks=[]
 for d in range(7):
  S=[i for i in range(7) if i!=d]+[7]
  fixed=sum(sg(w,tuple(S[i] for i in t))<<k for k,t in enumerate(tris) if 6 not in t)
  var=[pn[tuple(S[i] for i in t if i!=6)] for t in tris if 6 in t]
  mask=sum(1<<j for j in var)
  st={sum(((v>>k)&1)<<j for k,j in enumerate(var)) for v in allow6[fixed]}
  allowed.append(st);masks.append(mask)
 d0=min(range(7),key=lambda d:len(allowed[d]))
 missing=[i for i in range(21) if not(masks[d0]>>i&1)]
 sol=[]
 for x0 in allowed[d0]:
  for bits in range(1<<len(missing)):
   x=x0+sum(((bits>>i)&1)<<j for i,j in enumerate(missing))
   if all(x&masks[d] in allowed[d] for d in range(7)):sol.append(x)
 return sol
edges=list(C(range(8),2));ts8=sorted(C(range(8),3),key=lambda t:(t[2],t[0]));tn8={t:i for i,t in enumerate(ts8)}
def bip(w,x):
 sig=w|(x<<35)
 def s(t):return ((sig>>tn8[tuple(sorted(t))])&1)^parity(t)
 adj={e:[] for e in edges}
 for e,f in C(edges,2):
  a,b=e;c,d=f
  if len(set(e+f))!=4:continue
  if s((a,b,c))!=s((a,b,d)) and s((c,d,a))!=s((c,d,b)):
   adj[e].append(f);adj[f].append(e)
 col={}
 for e in edges:
  if e in col:continue
  col[e]=0;todo=[e]
  while todo:
   j=todo.pop()
   for k in adj[j]:
    if k in col:
     if col[k]==col[j]:return False
    else:col[k]=1-col[j];todo.append(k)
 return True
out=[];stats=[]
for j,w in enumerate(W):
 ss=extend(w)
 bs=[x for x in ss if bip(w,x)]
 stats.append((j,len(ss),len(bs)));out.extend((j,x) for x in bs)

assert sum(i[1] for i in stats)==140 and len(out)==124
print('all-seven local extensions',sum(i[1] for i in stats),'all-crossing bipartite',len(out),flush=True)

# Deduplicate extensions by sign code orbit including all relabelings/reflections.
targets={W[j]|(x<<35):(j,x) for j,x in out}
rem=set(targets);classes=[]
trans8=[]
for p in P(range(8)):
 trans8.append([(tn8[tuple(sorted(p[i] for i in t))],parity(tuple(p[i] for i in t))) for t in ts8])
allmask=(1<<56)-1
while rem:
 w=min(rem);seen=set()
 for t in trans8:
  v=sum((((w>>j)&1)^z)<<k for k,(j,z) in enumerate(t))
  if v in targets:seen.add(v)
  v^=allmask
  if v in targets:seen.add(v)
 assert w in seen
 classes.append((w, [targets[v] for v in sorted(seen)]))
 rem-=seen
print("8-orbits",len(classes),[(w,len(ss)) for w,ss in classes],flush=True)
print("class reps",[(w,ss[0]) for w,ss in classes],flush=True)

assert len(classes)==7
DECK=[]
for w,ss in classes:
 ds=[]
 for d in range(8):
  S=[i for i in range(8) if i!=d]
  v=sum((((w>>tn8[tuple(S[i] for i in t)])&1))<<k for k,t in enumerate(tris))
  ds.append(labels[v])
 DECK.append(ds)
 print("deck",w,ds,flush=True)
assert all(any(4 in c for c in ds) for ds in DECK[1:])
assert any(5 in c for c in DECK[0])
hits=[]
for a,b in C(range(31),2):
 if all(any(a in c or b in c for c in ds) for ds in DECK):hits.append((a,b))
assert (4,5) in hits
print("class4 covers six decks, class5 covers the remaining deck")
print("two-class hitting pairs",len(hits),hits)
