# Same two frozen K3,3 raw packing controls; exact contracted localization check.
import itertools,json,sys
src=sys.argv[1] if len(sys.argv)>1 else 'graph_AB_packing_requests_fixed_20261228_result.json'
out=sys.argv[2] if len(sys.argv)>2 else 'graph_AB_packing_localization_fixed_20261228_result.json'
raw=json.load(open(src));results=[]
for stock in raw['controls']:
 ty=stock['types'];t=3
 G=[(i,3+j) for i,j in itertools.product(range(3),repeat=2) if ty[j]=='Bg' or i==0]
 # singleton components
 adj=[set() for _ in range(6)]
 for a,b in G:adj[a].add(b);adj[b].add(a)
 comps=[];seen=set()
 for v in range(6):
  if v in seen:continue
  S={v};todo=[v]
  while todo:
   u=todo.pop()
   for w in adj[u]-S:S.add(w);todo.append(w)
  seen|=S;comps.append(S)
 lab={v:i for i,S in enumerate(comps) for v in S}
 def matching():
  best=()
  for E in itertools.chain.from_iterable(itertools.combinations(G,j) for j in range(4)):
   if len({v for e in E for v in e})==2*len(E) and len(E)>len(best):best=E
  return best
 M=matching();k=t-len(M)
 holes=[a for a in range(3) if not any(a in e for e in M)]
 holecounts=[sum(a in C for a in holes) for C in comps]
 H={j:{lab[3+j],lab[1],lab[2]} for j in range(3) if ty[j]=='Bf'}
 delta=max((sum(i in S for S in H.values()) for i in range(len(comps))),default=0)
 accessible={i for i,c in enumerate(holecounts) if c}
 cand=set()
 for _ in range(k):
  add={j for j,S in H.items() if S&accessible};cand|=add
  accessible|={i for j in add for i in H[j]}
 # enumerate actual meaningful requests and check exact replacement on every collision-free profile
 modes=[[0,1,6] if q=='Bf' else [0,1,2,4] for q in ty]
 def good(ls):
  return all(sum((l>>i&1) for l in ls)<=1 for i in range(3))
 def val(ls):return sum(bool(l) for l in ls)
 def pair(ls):return {j for j,l in enumerate(ls) if l==6}
 def groups(P):
  P=set(P);out=[]
  while P:
   j=min(P);J={j};C=set(H[j]);P.remove(j)
   while any(H[a]&C for a in P):
    a=next(a for a in P if H[a]&C);P.remove(a);J.add(a);C|=H[a]
   out.append((J,C))
  return out
 checked=0;opt=[]
 for ls in itertools.product(*modes):
  if not good(ls):continue
  checked+=1
  for J,C in groups(pair(ls)):
   q=sum(holecounts[i] for i in C)
   if q>len(J):continue
   ns=list(ls)
   # all original requests whose B owner lies inside union singleton components removed
   for j in range(3):
    if lab[3+j] in C:ns[j]=0
   # pair endpoints of every such removed B inside C by selected hyperedge closure
   for a,b in M:
    if lab[a] in C:
     assert lab[b] in C
     ns[b-3]=1<<a
   assert good(ns) and val(ns)>=val(ls) and len(pair(ns))<len(pair(ls))
  if not opt or (val(ls),-len(pair(ls)))>(val(opt[0]),-len(pair(opt[0]))):opt=[ls]
  elif (val(ls),-len(pair(ls)))==(val(opt[0]),-len(pair(opt[0]))):opt.append(ls)
 assert val(opt[0])==stock['s']
 assert all(pair(x)<=cand for x in opt)
 assert all(sum(holecounts[i] for i in C)>len(J) for x in opt for J,C in groups(pair(x)))
 results.append(dict(types=ty,comps=[sorted(C) for C in comps],singleton_matching=M,k=k,holecounts=holecounts,pair_component_hyperedges={j:sorted(S) for j,S in H.items()},delta=delta,candidates=sorted(cand),collisionfree_checked=checked,min_pair_optima=opt))
with open(out,'w') as f:json.dump(results,f,sort_keys=True,separators=(',',':'))
print(results)
