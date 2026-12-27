import random,json,hashlib
rng=random.Random(20261227)
def PM(E,m,ban=frozenset(),force=None,vertices=None):
 if vertices is None:A=set(range(m));B=set(range(m))
 else:A=set(vertices[0]);B=set(vertices[1])
 chosen=[];used={}
 if force is not None:
  if force in ban:return None
  a,b,c=E[force]
  if a not in A or b not in B:return None
  A.remove(a);B.remove(b);chosen=[force]
 if len(A)!=len(B):return None
 adj={a:[] for a in A}
 for i,(a,b,c) in enumerate(E):
  if i not in ban and a in A and b in B:adj[a].append(i)
 mt={}
 def aug(a,seen):
  for i in adj[a]:
   b=E[i][1]
   if b in seen:continue
   seen.add(b)
   if b not in mt or aug(E[mt[b]][0],seen):mt[b]=i;return True
  return False
 for a in sorted(A):
  if not aug(a,set()):return None
 return set(chosen)|set(mt.values())
def forced(E,m,M,ban=frozenset(),force=None):
 return {i for i in M if PM(E,m,ban|{i},force) is None}
def counts(E,M,m):
 n=[0]*m
 for i in M:n[E[i][2]]+=1
 return n
out=[]
for L in (5,11,23):
 m=2*L;E=[]
 for i in range(L):
  E.extend([(i,i,i),(i,(i+1)%L,L+i),(L+i,L+i,i)])
 maps=[list(range(m)) for _ in range(3)]
 for p in maps:rng.shuffle(p)
 E=[tuple(maps[k][x[k]] for k in range(3)) for x in E];rng.shuffle(E)
 assert len(set(E))==len(E)==3*L
 assert all(len({(e[a],e[b]) for e in E})==len(E) for a,b in [(0,1),(0,2),(1,2)]) # linear
 base=PM(E,m);G0=forced(E,m,base)
 assert len(G0)==L
 missing=None
 for c in range(m):
  ban=frozenset(i for i,e in enumerate(E) if e[2]==c)
  M=PM(E,m,ban)
  if M is not None:missing=c;break
 assert missing is not None
 initial=counts(E,M,m);assert initial.count(0)==L
 F=forced(E,m,M,ban);assert F==M
 prot={}
 for i in sorted(F,key=lambda i:(i not in G0,i)):
  prot.setdefault(E[i][2],i)
 protected=set(prot.values());assert protected==G0
 S=F-protected
 A={E[i][0] for i in S};B={E[i][1] for i in S}
 assert len(A)==len(B)==len(S)==L
 T=None
 for i,e in enumerate(E):
  if e[2]==missing and e[0] in A and e[1] in B:
   T=PM(E,m,force=i,vertices=(A,B))
   if T is not None:break
 assert T is not None and not(S&T)
 corrected=(M-S)|T
 assert len(corrected)==m and all(len({E[i][k] for i in corrected})==m for k in range(3))
 # True underlying forced components and one simple cycle from actual graph, confirms no shorter patch can contain a missing c.
 deg=[0]*(2*m)
 for a,b,c in E:deg[a]+=1;deg[m+b]+=1
 assert deg.count(1)==2*L and deg.count(2)==2*L
 cyc_vertices={v for v,d in enumerate(deg) if d==2};seen={min(cyc_vertices)};q=list(seen)
 for u in q:
  for a,b,c in E:
   if u==a:v=m+b
   elif u==m+b:v=a
   else:continue
   assert v in cyc_vertices
   if v not in seen:seen.add(v);q.append(v)
 assert seen==cyc_vertices
 out.append({'L':L,'m':m,'actual_triples':len(E),'global_forced':len(G0),'missing_color_first':missing,'initial_missing':initial.count(0),'conditional_forced':len(F),'protected':len(protected),'macro_size_removed':len(S),'macro_size_added':len(T),'min_patch_size_to_fill_any_missing':L,'final_exact':True,'raw_sha256':hashlib.sha256(json.dumps(E,separators=(',',':')).encode()).hexdigest(),'word_sha256':hashlib.sha256(json.dumps(sorted(corrected)).encode()).hexdigest()})
print(json.dumps(out,sort_keys=True))
