# Fixed raw matrices from prior two actual K3,3 controls; Gaussian dictionary only.
import itertools,json,sys
from collections import Counter,defaultdict
src=sys.argv[1] if len(sys.argv)>1 else 'graph_AB_packing_requests_fixed_20261228_result.json'
out=sys.argv[2] if len(sys.argv)>2 else 'graph_AB_raw_quotient_packing_fixed_20261228_result.json'
raw=json.load(open(src));results=[]
def par(x):return x.bit_count()&1
for stock in raw['controls']:
 R=stock['row_masks'];N=len(R)
 B={}
 for v in R:
  while v:
   p=v.bit_length()-1
   if p in B:v^=B[p]
   else:B[p]=v;break
 K=[]
 for f in range(N):
  if f in B:continue
  v=1<<f
  for p,a in sorted(B.items()):
   if par(v&a):v^=1<<p
  assert all(not par(v&r) for r in R)
  K.append(v)
 norm=[sum((v>>a&1)<<i for i,v in enumerate(K)) for a in range(N)]
 S=set(norm);s0=min(S);E={s^s0 for s in S if {a^(s^s0) for a in S}==S}
 labels=[min(a^e for e in E) for a in norm];assert all(x in S for x in labels)
 scopes=[tuple(sorted(labels[i] for i in range(N) if r>>i&1)) for r in R]
 planes=Counter();repeat=Counter();zeros=0
 for s in scopes:
  if s==(0,0,0):zeros+=1
  elif len(set(s))==3 and s[0]:planes[s]+=1
  else:
   assert s[0]==0 and s[1]==s[2]!=0
   repeat[s[1]]+=1
 inc=defaultdict(list)
 for P in planes:
  for a in P:inc[a].append(P)
 active=[];private=[]
 for P,w in planes.items():
  leaf=[a for a in P if len(inc[a])==1]
  if not leaf:active.append(P)
  else:
   assert len(leaf)==2
   z=next(a for a in P if a not in leaf);assert not any(a in repeat for a in leaf)
   private.append((P,z,leaf))
 Ed=[]
 for a,P in inc.items():
  if len(P)==1:continue
  H=[p for p in P if p in active]
  assert len(H)==2
  if a not in repeat:Ed.append((a,active.index(H[0]),active.index(H[1])))
 # exhaustive weighted matching of tiny core proves exact label-class constant optimum
 best=(-1,())
 for j in range(1<<len(Ed)):
  take=[e for i,e in enumerate(Ed) if j>>i&1]
  vs=[v for a,p,q in take for v in (p,q)]
  if len(vs)!=len(set(vs)):continue
  val=sum(planes[active[v]] for v in vs)
  if val>best[0]:best=(val,tuple(a for a,p,q in take))
 val,match=best;bits={a:0 for a in set(labels)}
 if 0 in bits:bits[0]=int(not zeros)
 for a in match:bits[a]=1
 for P,z,leaf in private:
  if not bits[z]:bits[min(leaf)]=1
 word=sum(bits[a]<<i for i,a in enumerate(labels));counts=[(word&r).bit_count() for r in R]
 assert max(counts)<=1
 W=word.bit_count();D=sum(c==0 for c in counts)
 assert D==N-3*W
 pred=sum(planes[P] for P in active)-val+zeros*(1-bits.get(0,0))+sum(repeat.values())*(1-bits.get(0,0))
 assert pred==D
 # exhaustive every quotient-constant assignment independently, no use of graph criterion
 labs=sorted(set(labels));idx={a:i for i,a in enumerate(labs)}
 packed_scopes=[tuple(idx[a] for a in s) for s in scopes]
 freq=[labels.count(a) for a in labs]
 opt=-1
 for mask in range(1<<len(labs)):
  if any(sum(mask>>a&1 for a in s)>1 for s in packed_scopes):continue
  w=sum(freq[i] for i in range(len(labs)) if mask>>i&1)
  opt=max(opt,w)
 assert opt==W and D==6*stock['k']
 results.append(dict(types=stock['types'],raw_rank=len(B),d=len(K),support=len(S),E_size=len(E),quotient_labels=len(labs),active_planes=len(active),private_planes=len(private),forbidden_edges=len(repeat),allowed_edges=len(Ed),W=W,D=D,physical_word=word,all_label_words_checked=1<<len(labs),physical_full_pack=stock['max_packing']))
with open(out,'w') as f:json.dump(results,f,separators=(',',':'),sort_keys=True)
print(results)
