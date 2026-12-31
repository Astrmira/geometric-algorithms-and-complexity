import sys,json,itertools,collections,math,hashlib
C=itertools.combinations;L=range(7);H=range(7,16);V=range(16);U=set(V);REPS=json.load(open(sys.argv[1]))
def run(rep,iso):
 adj={i:set()for i in L}
 for a,b in rep['E']:adj[a].add(b);adj[b].add(a)
 assert rep['isolated']==[i for i in L if not adj[i]]and len(rep['isolated'])<=1
 r={i:len(adj[i])for i in L};d={i:7 if r[i]else iso for i in L}
 order=[]
 while len(order)<7:order.append(sorted((i for i in L if i not in order),key=lambda i:(-len(adj[i]&set(order)),-r[i],i))[0])
 def canon(P):
  # Each high label has signature of incidence bits across all assigned rows.
  # Sorting these signatures is a complete invariant under high label perms.
  sig=sorted(sum(1<<j for j,M in enumerate(P)if M>>(h-7)&1)for h in H)
  return tuple(sum(1<<i for i,z in enumerate(sig)if z>>j&1)for j in range(len(P)))
 def test(P):
  S={a:{h for h in H if M>>(h-7)&1}for a,M in zip(order,P)}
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
    if v<7:z=v in adj[u]
    elif u<7 and u in S:z=v in S[u]
    elif u>=7 and e in high_edges:z=True
    if z==False:missing.append(e)
    if z!=True and all(not e<=T and (len(T&W)!=3 or len(e&T)==1)for T in cl if T!=W):cands.append(e)
   if len(missing)>1:return 'repair_two_known_nonedges'
   if missing:cands=[e for e in cands if e==missing[0]]
   if not cands:return 'repair_no_pair'
  return None
 P={()};ct=collections.Counter();ct['surv0']=1
 for j,a in enumerate(order):
  need=d[a]-r[a];opts=[sum(1<<(h-7)for h in B)for B in C(H,need)]
  Z={canon((*Q,w))for Q in P for w in opts};ct['generated'+str(j+1)]=len(P)*len(opts);ct['orbits'+str(j+1)]=len(Z)
  P=set()
  for A in Z:
   bad=test(A)
   if bad is None:P.add(A)
   else:ct[bad]+=1
  ct['surv'+str(j+1)]=len(P)
  if not P:break
 assert not P
 return dict(order=order,stats=dict(ct))
R=[dict(rep=i,iso_degree=z,**run(rep,z))for i,rep in enumerate(REPS)for z in ([5,6,7]if rep['isolated']else [7])]
raw=json.dumps(R,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),flush=True);assert R==json.load(open(sys.argv[2]));print('MATCH',flush=True)
