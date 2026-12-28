import itertools,json,random,sys
from collections import defaultdict
# Reuse frozen physical control and exact local chart, not a fresh stock.
from graph_AB_dirty_block_legal_fixed_20261228 import raw,fine,types,LR,P,clean
st=raw['controls'][1]; deck=fine[1];rows=st['row_masks']; N=len(rows)
role={v:tuple(r) for v,r in deck['role_map']}; own=sorted({o for o,i in role.values()})
typ={o:('Bf' if max(i for oo,i in role.values() if oo==o)==8 else 'A') for o in own}
A=[o for o in own if typ[o]=='A']; B=[o for o in own if typ[o]=='Bf']
edges=[]
for r in rows:
 vs=[role[v] for v in role if r>>v&1]
 if len({o for o,i in vs})==1:continue
 a=next(o for o,i in vs if o in A);b=next(o for o,i in vs if o in B)
 p=P['A'].index(sum(1<<i for o,i in vs if o==a));q=P['Bf'].index(sum(1<<i for o,i in vs if o==b))
 edges.append((a,p,b,q))
stars={a:[e for e in edges if e[0]==a] for a in A}
ge={tuple(sorted((a,b))) for a,p,b,q in edges}
for a in A:
 for b,c in itertools.combinations(sorted({e[2] for e in stars[a]}),2):ge.add((b,c))
ge=sorted(ge);nb={v:{b if a==v else a for a,b in ge if v in (a,b)} for v in own}
def score(a,am,bm):
 return sum(int((am&P['A'][p]).bit_count()%2==(bm[b]&P['Bf'][q]).bit_count()%2) for _,p,b,q in stars[a])
bm0={b:clean['Bf'][0] for b in B}
am0={a:min(clean['A'].values(),key=lambda m:(score(a,m,bm0),m)) for a in A}
base=bm0|am0;ds0={a:score(a,am0[a],bm0) for a in A};D0=sum(ds0.values());k=D0//2
assert D0==4 and N==45
M={}
for t in types:
 T={}
 for m in range(1<<len(types[t][0])):
  cs=[(m&r).bit_count() for r in LR[t]];q=sum(c!=1 for c in cs);d=sum(c%2==0 for c in cs)
  if not 1<=q<=3*k or d>D0:continue
  l=sum(((m&r).bit_count()%2)<<i for i,r in enumerate(P[t]));w=m.bit_count()
  key=l,w,q
  T[key]=min(T.get(key,(100,0)),(d,m))
 M[t]=T
options=[];connected=0;profiles=0
for s in range(1,len(own)+1):
 for S in itertools.combinations(own,s):
  S=set(S);C={min(S)}
  while True:
   D=C|set.union(*(nb[v]&S for v in C))
   if D==C:break
   C=D
  if C!=S:continue
  connected+=1;S=sorted(S);aff={a for a in A if a in S or any(b in S for _,p,b,q in stars[a])}
  # local true dirty tables keyed by parity profile, weight, and failed rows
  T={((),0,0):(0,())}
  for v in S:
   U={}
   for (ls,w,q),(d,ms) in T.items():
    for (l,w1,q1),(d1,m) in M[typ[v]].items():
     if q+q1>3*k or d+d1>D0:continue
     key=ls+(l,),w+w1,q+q1;val=d+d1,ms+(m,)
     if val<U.get(key,(100,())):U[key]=val
   T=U
  best={}
  for (ls,w,q),(d,ms) in T.items():
   profiles+=1;masks=dict(zip(S,ms));bm=bm0|{b:masks[b] for b in B if b in masks}
   for a in aff:
    if a not in masks:masks[a]=min(clean['A'].values(),key=lambda m:(score(a,m,bm),m))
   dw=w-sum(base[v].bit_count() for v in S)
   dd=d+sum(score(a,masks[a],bm)-ds0[a] for a in aff)
   val=dd,tuple(sorted(masks.items()))
   if val<best.get(dw,(100,())):best[dw]=val
  fp=sum(1<<own.index(v) for v in S)+sum(1<<(len(own)+i) for i,e in enumerate(ge) if set(e)&set(S))
  for dw,(dd,ms) in best.items():options.append((fp,len(S),dw,dd,ms,tuple(S)))
def solve(colors=None):
 opts=[]
 for opt in options:
  fp,s,w,d,ms,S=opt
  if colors is not None:
   ids=[colors[i] for i in range(len(colors)) if fp>>i&1]
   if len(set(ids))!=len(ids):continue
   fp=sum(1<<i for i in ids)
  opts.append((fp,s,w,d,ms,S))
 T={(0,0,0):(0,())}
 for ix,opt in enumerate(opts):
  fp,s,w,d,ms,S=opt
  for (F,z,W),(D,chosen) in list(T.items()):
   if F&fp or z+s>3*k:continue
   key=F|fp,z+s,W+w;val=D+d,chosen+(ix,)
   if val<T.get(key,(100,())):T[key]=val
 (D,chosen),_=min((val,key) for key,val in T.items() if key[2]<=0)
 masks=base.copy();dirty=[]
 for i in chosen:masks.update(dict(opts[i][4]));dirty.extend(opts[i][5])
 word=sum(((masks[o]>>j)&1)<<v for v,(o,j) in role.items())
 cs=[(word&r).bit_count() for r in rows];assert word.bit_count()<=N//3
 assert sum(c%2==0 for c in cs)==D0+D
 return dict(D=D0+D,W=word.bit_count(),word=word,dirty=dirty,states=len(T),options=len(opts))
rng=random.Random(20261228)
uncolored=solve();colored=[solve([rng.randrange(30*k) for _ in range(len(own)+len(ge))]) for i in range(4)]
assert uncolored['D']==2 and all(c['D']>=2 for c in colored)
res=dict(N=N,k=k,graph_edges=ge,connected_sets=connected,local_profiles=profiles,options=len(options),uncolored=uncolored,colored=colored)
json.dump(res,open('graph_AB_allforced_color_patch_fixed_20261228_result.json','w'),sort_keys=True,separators=(',',':'))
print(res)
