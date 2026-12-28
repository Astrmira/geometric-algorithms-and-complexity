# Exact dirty-block legal solver control using already reconstructed fine roles on N45.
import itertools,json,sys,math
from collections import defaultdict
src=sys.argv[1] if len(sys.argv)>1 else 'graph_AB_packing_requests_fixed_20261228_result.json'
deck=sys.argv[2] if len(sys.argv)>2 else 'graph_AB_raw_fine_typed_deck_fixed_20261228_result.json'
out=sys.argv[3] if len(sys.argv)>3 else 'graph_AB_dirty_block_legal_fixed_20261228_result.json'
raw=json.load(open(src));fine=json.load(open(deck))
Ae=[(0,2),(0,2),(0,3),(1,2),(1,3),(1,3)]
Be=[(0,4),(0,5),(0,5),(1,3),(1,4),(1,5),(2,3),(2,3),(2,4)]
types={'A':(Ae,[0,0,1,2,1,2],[0,1,2],[]),'Bg':(Be,[0,0,1,0,2,2,3,4,2],[1,3,4],[0,2]),'Bf':(Be,[0,0,1,1,2,3,0,4,1],[2,3,4],[0,1])}
LR={};P={};clean={}
for name,(E,col,act,priv) in types.items():
 LR[name]=[sum(1<<i for i,e in enumerate(E) if v in e) for v in range(1+max(max(e) for e in E))]+[sum(1<<i for i,z in enumerate(col) if z==c) for c in priv]
 P[name]=[sum(1<<i for i,z in enumerate(col) if z==c) for c in act]
 clean[name]={}
 for x in range(1<<len(E)):
  if any((x&r).bit_count()!=1 for r in LR[name]):continue
  cs=[(x&r).bit_count() for r in P[name]]
  desired=cs.index(0 if name=='A' else 1);clean[name][desired]=x
 assert set(clean[name])==({0} if name=='Bf' else {0,1,2})
def par(x):return x.bit_count()%2
def run(st,deck):
 rows=st['row_masks'];N=len(rows);cap=N//3;role={v:tuple(r) for v,r in deck['role_map']}
 own=sorted({v[0] for v in role.values()});mat={r:i for i,r in role.items()}
 LRobs=defaultdict(set);cross=[]
 for j,r in enumerate(rows):
  vs=[role[v] for v in range(N) if r>>v&1];O={o for o,i in vs}
  if len(O)==1:
   o=next(iter(O));LRobs[o].add(sum(1<<i for oo,i in vs))
  else:cross.append((j,vs))
 typ={o:next(name for name,r in LR.items() if set(r)==LRobs[o]) for o in own}
 edge=[]
 for j,vs in cross:
  A=next(o for o,i in vs if typ[o]=='A');B=next(o for o,i in vs if typ[o]!='A')
  p=P[typ[A]].index(sum(1<<i for o,i in vs if o==A));q=P[typ[B]].index(sum(1<<i for o,i in vs if o==B))
  edge.append((A,p,B,q,j))
 # singleton-only matching cardinality; actual edge IDs.
 H=[(a,b) for a,p,b,q,j in edge if q in clean[typ[b]]]
 s0=max((len(E) for l in range(4) for E in itertools.combinations(H,l) if len({v for e in E for v in e})==2*l))
 t=len(own)//2;k=t-s0;upper=2*k;Qcap=upper*3//2
 menu={}
 for name,(E,_,_,_) in types.items():
  tab=[{} for _ in range(8)]
  for x in range(1<<len(E)):
   counts=[(x&r).bit_count() for r in LR[name]];q=sum(v!=1 for v in counts);d=sum(v%2==0 for v in counts)
   if not 1<=q<=Qcap or d>upper:continue
   l=sum(par(x&r)<<i for i,r in enumerate(P[name]));w=x.bit_count()
   tab[l][w,q]=min(tab[l].get((w,q),(100,0)),(d,x))
  menu[name]=tab
 best=upper+1;bestword=None;best_masks=None;bestS=None;stats=defaultdict(int)
 # true clean-vertex factor matching and independent exhaustive small assignment comparison.
 def shared_opt(dirty):
  C=[v for v in own if v not in dirty];u={v:{p:0 for p in clean[typ[v]]} for v in C};const=0;mut=[]
  for a,p,b,q,j in edge:
   da=a in dirty;db=b in dirty
   if da and db:const+=int((dirty[a]>>p&1)==(dirty[b]>>q&1))
   elif da:
    bit=dirty[a]>>p&1;const+=1-bit
    if q in u[b]:u[b][q]+=2*bit-1
   elif db:
    bit=dirty[b]>>q&1;const+=bit
    if p in u[a]:u[a][p]+=1-2*bit
   else:
    if p in u[a]:u[a][p]+=1
    if q in u[b]:u[b][q]+=1
    if p in u[a] and q in u[b]:mut.append((a,p,b,q))
  m={v:min(u[v].values()) for v in C};base=const+sum(m.values())
  chosen=();cost=base
  for mask in range(1<<len(mut)):
   M=[e for i,e in enumerate(mut) if mask>>i&1];V=[v for a,p,b,q in M for v in (a,b)]
   if len(set(V))!=len(V):continue
   w=base+sum(u[a][p]+u[b][q]-2-m[a]-m[b] for a,p,b,q in M)
   if w<cost:cost=w;chosen=M
  d={v:min(u[v],key=lambda p:(u[v][p],p)) for v in C}
  for a,p,b,q in chosen:d[a]=p;d[b]=q
  def score(ds):
   total=0
   for a,p,b,q,j in edge:
    A=(dirty[a]>>p&1) if a in dirty else 1-int(ds[a]==p)
    B=(dirty[b]>>q&1) if b in dirty else int(ds[b]==q)
    total+=int(A==B)
   return total
  assert score(d)==cost
  exact=min(score(dict(zip(C,ls))) for ls in itertools.product(*[list(clean[typ[v]]) for v in C]))
  assert exact==cost
  stats['matching_profiles']+=1
  return cost,{v:clean[typ[v]][p] for v,p in d.items()}
 for z in range(min(Qcap,len(own))+1):
  for S in itertools.combinations(own,z):
   limit=cap-sum(2 if typ[v]=='A' else 3 for v in own if v not in S)
   if limit<0:continue
   stats['dirty_sets']+=1
   for ls in itertools.product(*[range(8) for v in S]):
    tab={(0,0):(0,())}
    for v,l in zip(S,ls):
     new={}
     for (w,q),(d,xs) in tab.items():
      for (W,Q),(D,x) in menu[typ[v]][l].items():
       if w+W>limit or q+Q>Qcap or d+D>upper:continue
       key=w+W,q+Q;val=d+D,xs+(x,)
       if val<new.get(key,(100,())):new[key]=val
     tab=new
     if not tab:break
    if not tab:continue
    stats['feasible_dirty_parity_profiles']+=1
    dloc,xs=min(tab.values())
    sh,cl=shared_opt(dict(zip(S,ls)))
    if dloc+sh<best:
     masks=cl|dict(zip(S,xs));word=sum(((masks[o]>>i)&1)<<v for v,(o,i) in role.items())
     counts=[(word&r).bit_count() for r in rows];D=sum(c%2==0 for c in counts)
     assert D==dloc+sh and word.bit_count()<=cap
     best=D;bestword=word;best_masks=masks;bestS=S
 assert best<=upper
 return dict(types=st['types'],k=k,Qcap=Qcap,D_upper=upper,actual_legal_D=best,W=bestword.bit_count(),word=bestword,dirty_set=bestS,masks=best_masks,stats=dict(stats))
results=[run(st,d) for st,d in zip(raw['controls'],fine)]
with open(out,'w') as f:json.dump(results,f,separators=(',',':'),sort_keys=True)
print(results)
