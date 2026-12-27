import random,json,itertools,hashlib
rng=random.Random(20261227)

def basis(xs):
 b={}
 for x in xs:
  while x:
   j=x.bit_length()-1
   if j in b:x^=b[j]
   else:b[j]=x;break
 return b
def contains(b,x):
 while x:
  j=x.bit_length()-1
  if j not in b:return False
  x^=b[j]
 return True
def comp_data(E,m,pair):
 a,b=pair;c=3-a-b
 adj=[[] for _ in range(2*m)]
 for i,e in enumerate(E):
  u=e[a];v=m+e[b];adj[u].append((v,i));adj[v].append((u,i))
 seen=set();out=[]
 for root in range(2*m):
  if root in seen:continue
  seen.add(root);queue=[root];edges=set()
  for u in queue:
   for v,i in adj[u]:
    edges.add(i)
    if v not in seen:seen.add(v);queue.append(v)
  if len(queue)!=6 or len(edges)!=9:return None
  left=[u for u in queue if u<m];assert len(left)==3
  menus=[]
  for S in itertools.product(*(adj[u] for u in left)):
   if len({v for v,i in S})!=3:continue
   p=0;w=0
   for v,i in S:p^=1<<E[i][c];w|=1<<i
   menus.append((p,w))
  assert len(menus)==6
  v0=menus[0][0];U=list(basis([p^v0 for p,w in menus]).values())
  # actual full cycle-space color image from leaf menu differences, independently all PMs
  out.append({'labels':set(E[i][c] for i in edges),'menus':menus,'v0':v0,'U':U})
 L=len(out)
 if L==3:return out
 nei=[[] for _ in out]
 for i,j in itertools.combinations(range(L),2):
  if len(out[i]['labels']&out[j]['labels'])==6:nei[i].append(j);nei[j].append(i)
 if any(len(x)!=2 for x in nei):return None
 order=[0]; prev=-1;cur=0
 while True:
  z=min(x for x in nei[cur] if x!=prev) if prev==-1 else next(x for x in nei[cur] if x!=prev)
  if z==0:break
  if z in order:return None
  order.append(z);prev,cur=cur,z
 if len(order)!=L:return None
 return [out[i] for i in order]

results=[]
for L in (3,9,15,21,33):
 m=3*L;E=[(3*t+a,3*t+(a+s)%3,3*((t+s)%L)+a) for t in range(L) for a in range(3) for s in range(3)]
 maps=[list(range(m)) for _ in range(3)]
 for p in maps:rng.shuffle(p)
 E=[tuple(maps[k][e[k]] for k in range(3)) for e in E];rng.shuffle(E)
 candidates=[]
 for name,p in [('AB',(0,1)),('AC',(0,2)),('BC',(1,2))]:
  C=comp_data(E,m,p)
  if C is not None:candidates.append((name,C))
 assert candidates
 name,C=candidates[0];T=(1<<m)-1
 rank_tot=len(basis([u for c in C for u in c['U']]))
 stats={'max_states':0,'max_rank':0,'pair_tests':0,'leaf_tests':0,'nodes':0}
 def rec(a,b):
  stats['nodes']+=1
  O=[C[i] for i in range(L) if not a<=i<b]
  I=C[a:b]
  offset=0
  for c in O:offset^=c['v0']
  B=basis([u for c in O for u in c['U']])
  r=len(basis([u for c in I for u in c['U']]))+len(B)-rank_tot
  stats['max_rank']=max(stats['max_rank'],r)
  tab={}
  if b-a==1:
   for p,w in C[a]['menus']:
    stats['leaf_tests']+=1
    if contains(B,T^p^offset):tab.setdefault(p,w)
  else:
   z=(a+b)//2;left=rec(a,z);right=rec(z,b)
   for p,w in left.items():
    for q,v in right.items():
     stats['pair_tests']+=1
     s=p^q
     if contains(B,T^s^offset):tab.setdefault(s,w|v)
  assert len(tab)<=1<<r
  stats['max_states']=max(stats['max_states'],len(tab))
  return tab
 tab=rec(0,L);assert list(tab)==[T]
 w=tab[T];S=[E[i] for i in range(len(E)) if w>>i&1]
 assert len(S)==m and all(len({e[k] for e in S})==m for k in range(3))
 results.append({'L':L,'m':m,'projection':name,'verified_candidates':[n for n,c in candidates],'result':'EXACT','stats':stats,'actual_triples_sha256':hashlib.sha256(json.dumps(E,separators=(',',':')).encode()).hexdigest(),'word_sha256':hashlib.sha256(w.to_bytes((len(E)+7)//8,'little')).hexdigest()})
print(json.dumps(results,sort_keys=True))
