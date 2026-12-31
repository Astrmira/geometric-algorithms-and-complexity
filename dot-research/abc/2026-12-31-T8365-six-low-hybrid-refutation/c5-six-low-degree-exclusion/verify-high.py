import sys,json,itertools,collections,math,hashlib
C=itertools.combinations;L=range(6);H=range(6,16);V=range(16);U=set(V);DATA=json.load(open(sys.argv[1]));REPS=DATA['reps']
def run(rep,iso):
 adj={i:set()for i in L}
 for a,b in rep['E']:adj[a].add(b);adj[b].add(a)
 r={i:len(adj[i])for i in L};idg=dict(zip(rep['isolated'],iso));d={i:7 if r[i]else idg[i]for i in L}
 order=[]
 while len(order)<6:order.append(sorted((i for i in L if i not in order),key=lambda i:(-len(adj[i]&set(order)),-r[i],i))[0])
 def canon(P):
  # Each high label has signature of incidence bits across all assigned rows.
  # Sorting these signatures is a complete invariant under high label perms.
  sig=sorted(sum(1<<j for j,M in enumerate(P)if M>>(h-6)&1)for h in H)
  return tuple(sum(1<<i for i,z in enumerate(sig)if z>>j&1)for j in range(len(P)))
 def test(P):
  S={a:{h for h in H if M>>(h-6)&1}for a,M in zip(order,P)}
  cl=set();link=collections.defaultdict(set);high_edges=set();equators=set()
  for a,b in C(sorted(S),2):
   A=adj[a]|S[a];B=adj[b]|S[b];W=frozenset(U-{a,b}-A-B);h=S[a]&S[b];c=len(A&B);e=b in adj[a]
   if len(W)>5 or (e and c!=3):return 'common_nonneighbor_or_tight_edge'
   if e:
    assert len(h)==3;Q=frozenset(h)
    if Q in link[a] or Q in link[b]:return 'duplicate_link_triangle'
    link[a].add(Q);link[b].add(Q);equators.add(Q)
    high_edges.update(frozenset(x)for x in C(Q,2))
   if len(W)==5:cl.add(W)
  cl=sorted(cl,key=lambda W:tuple(sorted(W)))
  if any(R<=W for R in equators for W in cl):return 'safe_equator_in_clique'
  for A,B in C(cl,2):
   if len(A&B)>=4:return 'repair_5_overlap'
  for W in cl:
   missing=[];cands=[]
   for u,v in C(sorted(W),2):
    e=frozenset((u,v));z=None
    if v<6:z=v in adj[u]
    elif u<6 and u in S:z=v in S[u]
    elif u>=6 and e in high_edges:z=True
    if z==False:missing.append(e)
    if z!=True and all(not e<=T and (len(T&W)!=3 or len(e&T)==1)for T in cl if T!=W):cands.append(e)
   if len(missing)>1:return 'repair_two_known_nonedges'
   if missing:cands=[e for e in cands if e==missing[0]]
   if not cands:return 'repair_no_pair'
  return None
 P={()};ct=collections.Counter();ct['surv0']=1
 for j,a in enumerate(order):
  need=d[a]-r[a];opts=[sum(1<<(h-6)for h in B)for B in C(H,need)]
  Z={canon((*Q,w))for Q in P for w in opts};ct['generated'+str(j+1)]=len(P)*len(opts);ct['orbits'+str(j+1)]=len(Z)
  P=set()
  for A in Z:
   bad=test(A)
   if bad is None:P.add(A)
   else:ct[bad]+=1
  ct['surv'+str(j+1)]=len(P)
  if not P:break
 # Complete survivor prefix list, with only true forced high-link edges.
 out=[]
 for X in sorted(P):
  assert len(X)==6
  rows=[0]*6
  for a,M in zip(order,X):rows[a]=M<<6
  # Known connected-triple condition, unknown high-high pairs allowed true.
  hE=set()
  for a,b in C(L,2):
   if b in adj[a]:
    R0=[h for h in H if rows[a]>>h&1 and rows[b]>>h&1]
    assert len(R0)==3
    hE.update(frozenset(e)for e in C(R0,2))
  def possible(i,j):
   if i>j:i,j=j,i
   if j<6:return j in adj[i]
   if i<6:return bool(rows[i]>>j&1)
   return True
  if any(max(sum(possible(i,j)for j in S if j!=i)for i in S)<=1 for S in C(V,5)):
   ct['known_safe5']+=1;continue
  out.append(rows)
 return dict(order=order,stats=dict(ct),survivors=out)
R=[dict(rep=i,iso_degree=list(z),**run(rep,z))for i,rep in enumerate(REPS)for z in itertools.product([5,6,7],repeat=len(rep['isolated']))]
# Compare every full mask modulo high-label permutation, independent of
# discovery's alternate canonicalization. Keep low labels fixed within reps.
def canon_rows(rows):
 return tuple(sorted(sum((rows[a]>>h&1)<<a for a in L)for h in H))
I={(x['rep'],canon_rows(row))for x in R for row in x['survivors']}
J={(x['rep'],canon_rows(x['data']['rows']))for x in DATA['cases']}
assert I==J and len(I)==len(J)==len(DATA['cases'])==44
assert all(not REPS[x['rep']]['isolated'] for x in R if x['survivors'])
raw=json.dumps(R,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),flush=True);print('RAW',raw,end='')
