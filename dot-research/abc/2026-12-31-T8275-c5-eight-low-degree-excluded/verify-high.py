import sys,json,itertools,collections,math,hashlib
C=itertools.combinations;L=range(8);H=range(8,16);V=range(16);allset=set(V);REPS=json.load(open(sys.argv[1]))
def run(rep):
 adj={i:set()for i in L}
 for a,b in rep['E']:adj[a].add(b);adj[b].add(a)
 d={i:len(adj[i])for i in L};order=[]
 while len(order)<8:
  order.append(sorted((i for i in L if i not in order),key=lambda i:(-len(adj[i]&set(order)),-d[i],i))[0])
 S={};ct=collections.Counter();witnesses=[]
 def test():
  cl=set();link=collections.defaultdict(set);high_edges=set()
  for a,b in C(sorted(S),2):
   l=adj[a]&adj[b];h=S[a]&S[b];c=len(l)+len(h);e=b in adj[a]
   if c>5 or (e and c!=3):return 'bad_common'
   if e:
    assert len(h)==3;R=frozenset(h)
    if R in link[a] or R in link[b]:return 'duplicate_link_triangle'
    link[a].add(R);link[b].add(R)
    high_edges.update(frozenset(x)for x in C(R,2))
   if e or c==5:
    W=frozenset(allset-{a,b}-adj[a]-adj[b]-S[a]-S[b]);assert len(W)==5;cl.add(W)
  cl=sorted(cl,key=lambda W:tuple(sorted(W)))
  for A,B in C(cl,2):
   if len(A&B)>=4:return 'repair_5_overlap'
  for W in cl:
   missing=[];cands=[]
   for u,v in C(sorted(W),2):
    e=frozenset((u,v));z=None
    if v<8:z=v in adj[u]
    elif u<8 and u in S:z=v in S[u]
    elif u>=8 and e in high_edges:z=True
    if z==False:missing.append(e)
    if z!=True:
     if all(not e<=T and (len(T&W)!=3 or len(e&T)==1)for T in cl if T!=W):cands.append(e)
   if len(missing)>1:return 'repair_two_known_nonedges'
   if missing:cands=[e for e in cands if e==missing[0]]
   if not cands:return 'repair_no_pair'
  return None
 def dfs(k):
  ct['nodes_'+str(k)]+=1
  if k==8:witnesses.append({i:sorted(x)for i,x in S.items()});return
  a=order[k]
  options=[tuple(range(8,15-d[a]))] if k==0 else C(H,7-d[a])
  for B in options:
   assert len(B)==7-d[a]
   S[a]=set(B);bad=test()
   if bad is None:dfs(k+1)
   else:ct[bad]+=1
   del S[a]
 dfs(0);assert not witnesses
 return dict(order=order,stats=dict(ct))
R=[run(x)for x in REPS]
raw=json.dumps(R,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),flush=True);assert R==json.load(open(sys.argv[2]));print('MATCH',flush=True)
