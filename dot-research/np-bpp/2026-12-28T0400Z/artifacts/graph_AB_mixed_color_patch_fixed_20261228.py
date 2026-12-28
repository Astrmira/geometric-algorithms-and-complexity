# Same two fixed N45 stocks; finite replay, no new sampling beyond colors.
import itertools,random,json
from collections import defaultdict
from graph_AB_dirty_block_legal_fixed_20261228 import raw,fine,types,LR,P,clean
def run(st,deck,seed):
 rows=st['row_masks'];N=len(rows);role={v:tuple(r) for v,r in deck['role_map']};own=sorted({o for o,i in role.values()})
 LRobs=defaultdict(set);cross=[]
 for r in rows:
  vs=[role[v] for v in role if r>>v&1];owners={o for o,i in vs}
  if len(owners)==1:LRobs[next(iter(owners))].add(sum(1<<i for o,i in vs))
  else:cross.append(vs)
 typ={o:next(t for t in types if LRobs[o]==set(LR[t])) for o in own}
 A=[o for o in own if typ[o]=='A'];B=[o for o in own if typ[o]!='A'];G=[o for o in B if typ[o]=='Bg'];F=[o for o in B if typ[o]=='Bf']
 edges=[]
 for vs in cross:
  a=next(o for o,i in vs if o in A);b=next(o for o,i in vs if o in B)
  p=P['A'].index(sum(1<<i for o,i in vs if o==a));q=P[typ[b]].index(sum(1<<i for o,i in vs if o==b))
  edges.append((a,p,b,q))
 adj={v:set() for v in A+G}
 for a,p,b,q in edges:
  if b in G:adj[a].add(b);adj[b].add(a)
 comp={};C=[]
 for v in A+G:
  if v in comp:continue
  S={v};stack=[v]
  for z in stack:
   for u in adj[z]-S:S.add(u);stack.append(u)
  for z in S:comp[z]=len(C)
  C.append(S)
 deps={v:({comp[v]} if v in comp else {comp[a] for a,p,b,q in edges if b==v}) for v in own}
 nb={v:{u for u in own if u!=v and deps[u]&deps[v]} for v in own}
 Cedges=[[e for e in edges if comp[e[0]]==i] for i in range(len(C))]
 bfix={v:clean['Bf'][0] for v in F}
 # actual matching formula with unary costs and optional mutual reward; exhaustive check each query
 checked=0
 def optimize(i,dirty):
  nonlocal checked
  V=sorted(C[i]-set(dirty));u={v:{p:0 for p in clean[typ[v]]} for v in V};const=0;mut=[]
  for a,p,b,q in Cedges[i]:
   da=a in dirty;db=b in dirty or b in bfix
   ba=(dirty[a]&P['A'][p]).bit_count()%2 if da else None
   bb=((dirty[b] if b in dirty else bfix[b])&P[typ[b]][q]).bit_count()%2 if db else None
   if da and db:const+=int(ba==bb)
   elif da:
    const+=1-ba;u[b][q]+=2*ba-1
   elif db:
    const+=bb;u[a][p]+=1-2*bb
   else:u[a][p]+=1;u[b][q]+=1;mut.append((a,p,b,q))
  m={v:min(u[v].values()) for v in V};base=const+sum(m.values());cost=base;best=[]
  for z in range(1<<len(mut)):
   M=[e for j,e in enumerate(mut) if z>>j&1];VV=[x for a,p,b,q in M for x in (a,b)]
   if len(set(VV))!=len(VV):continue
   val=base+sum(u[a][p]+u[b][q]-2-m[a]-m[b] for a,p,b,q in M)
   if val<cost:cost=val;best=M
  out={v:min(u[v],key=lambda p:(u[v][p],p)) for v in V}
  for a,p,b,q in best:out[a]=p;out[b]=q
  X={v:clean[typ[v]][p] for v,p in out.items()}
  def score(Y):
   Z=bfix|dirty|Y
   return sum(int((Z[a]&P['A'][p]).bit_count()%2==(Z[b]&P[typ[b]][q]).bit_count()%2) for a,p,b,q in Cedges[i])
  assert score(X)==cost
  assert min(score(dict(zip(V,ms))) for ms in itertools.product(*[clean[typ[v]].values() for v in V]))==cost
  checked+=1
  return cost,X
 base=bfix.copy();basecost=[]
 for i in range(len(C)):
  c,x=optimize(i,{});basecost.append(c);base.update(x)
 D0=sum(basecost);k=D0//2;assert k in (1,2)
 menu={}
 for t in types:
  T={}
  for m in range(1<<len(types[t][0])):
   cs=[(m&r).bit_count() for r in LR[t]];q=sum(c!=1 for c in cs);d=sum(c%2==0 for c in cs)
   if not 1<=q<=3*k or d>D0:continue
   l=sum(((m&r).bit_count()%2)<<j for j,r in enumerate(P[t]));w=m.bit_count();key=l,w,q
   T[key]=min(T.get(key,(100,0)),(d,m))
  menu[t]=T
 opts=[];csn=prof=0
 for s in range(1,min(len(own),3*k)+1):
  for S in itertools.combinations(own,s):
   ss=set(S);V={S[0]}
   while True:
    U=V|set.union(*(nb[v]&ss for v in V))
    if U==V:break
    V=U
   if V!=ss:continue
   csn+=1;dep=set.union(*(deps[v] for v in S));T={((),0,0):(0,())}
   for v in S:
    U={}
    for (ls,w,q),(d,ms) in T.items():
     for (l,w1,q1),(d1,m) in menu[typ[v]].items():
      if q+q1>3*k or d+d1>D0:continue
      key=ls+(l,),w+w1,q+q1;val=d+d1,ms+(m,)
      if val<U.get(key,(100,())):U[key]=val
    T=U
   best={};cache={}
   for (ls,w,q),(d,ms) in T.items():
    prof+=1;dirty=dict(zip(S,ms));dw=w-sum(base[v].bit_count() for v in S)
    if ls not in cache:
     delta=0;back={}
     for i in dep:
      c,Y=optimize(i,dirty);delta+=c-basecost[i];back.update(Y)
     cache[ls]=delta,back
    delta,back=cache[ls];dd=d+delta
    val=dd,tuple(sorted((back|dirty).items()))
    if val<best.get(dw,(100,())):best[dw]=val
   fp=sum(1<<own.index(v) for v in S)+sum(1<<(len(own)+i) for i in dep)
   for dw,(dd,ms) in best.items():opts.append((fp,s,dw,dd,ms,S))
 def solve(colors=None):
  O=[]
  for fp,s,w,d,ms,S in opts:
   if colors is not None:
    V=[colors[i] for i in range(len(colors)) if fp>>i&1]
    if len(set(V))!=len(V):continue
    fp=sum(1<<i for i in V)
   O.append((fp,s,w,d,ms,S))
  T={(0,0,0):(0,())}
  for i,(fp,s,w,d,ms,S) in enumerate(O):
   for (B,z,W),(D,P0) in list(T.items()):
    if B&fp or z+s>3*k:continue
    key=B|fp,z+s,W+w;val=D+d,P0+(i,)
    if val<T.get(key,(100,())):T[key]=val
  (d,b),_=min((v,key) for key,v in T.items() if key[2]<=0)
  masks=base.copy();dirty=[]
  for i in b:masks.update(dict(O[i][4]));dirty.extend(O[i][5])
  word=sum(((masks[o]>>j)&1)<<v for v,(o,j) in role.items());W=word.bit_count()
  assert W<=N//3 and sum((word&r).bit_count()%2==0 for r in rows)==D0+d
  return dict(D=D0+d,W=W,word=word,dirty=dirty,states=len(T),options=len(O))
 R=random.Random(seed);plain=solve();colored=[solve([R.randrange(12*k) for _ in range(len(own)+len(C))]) for _ in range(4)]
 assert plain['D']==2 and all(x['D']>=2 for x in colored)
 return dict(k=k,baseD=D0,components=[sorted(c) for c in C],deps={v:sorted(x) for v,x in deps.items()},max_degree=max(map(len,nb.values())),connected=csn,profiles=prof,matching_responses=checked,options=len(opts),uncolored=plain,colored=colored)
res=[run(st,d,20261228) for st,d in zip(raw['controls'],fine)]
json.dump(res,open('graph_AB_mixed_color_patch_fixed_20261228_result.json','w'),sort_keys=True,separators=(',',':'))
print(res)
