# Same two actual N45 base controls, no roles supplied to recovered raw dictionary.
import itertools,json,sys
from collections import Counter,defaultdict
src=sys.argv[1] if len(sys.argv)>1 else 'graph_AB_packing_requests_fixed_20261228_result.json'
out=sys.argv[2] if len(sys.argv)>2 else 'graph_AB_raw_fine_typed_deck_fixed_20261228_result.json'
raw=json.load(open(src));results=[]
def par(x):return x.bit_count()&1
Ae=[(0,2),(0,2),(0,3),(1,2),(1,3),(1,3)]
Be=[(0,4),(0,5),(0,5),(1,3),(1,4),(1,5),(2,3),(2,3),(2,4)]
types={'A':(Ae,[0,0,1,2,1,2],[0,1,2],[]),'Bg':(Be,[0,0,1,0,2,2,3,4,2],[1,3,4],[0,2]),'Bf':(Be,[0,0,1,1,2,3,0,4,1],[2,3,4],[0,1])}
for stock in raw['controls']:
 R=stock['row_masks'];N=len(R);rows=[tuple(i for i in range(N) if r>>i&1) for r in R];ir=[[j for j,r in enumerate(R) if r>>v&1] for v in range(N)]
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
  assert all(not par(v&r) for r in R);K.append(v)
 normal=[sum((v>>a&1)<<i for i,v in enumerate(K)) for a in range(N)]
 S=set(normal);s0=min(S);E={s^s0 for s in S if {a^(s^s0) for a in S}==S}
 label=[min(a^e for e in E) for a in normal]
 scope=[tuple(sorted(label[v] for v in r)) for r in rows]
 planes=Counter(s for s in scope if len(set(s))==3 and s[0]);repeat=Counter(s[1] for s in scope if s[0]==0 and s[1]==s[2]!=0)
 assert sum(planes.values())+sum(repeat.values())==N
 inc=defaultdict(list)
 for P in planes:
  for a in P:inc[a].append(P)
 core=[];private=[]
 for P in sorted(planes):
  leaf=[a for a in P if len(inc[a])==1]
  if not leaf:core.append(P)
  else:
   assert len(leaf)==2
   private.append((P,next(a for a in P if a not in leaf),leaf))
 L=min(planes[P] for P in core)//2;assert L>0
 shore={i:'A' if planes[P]==4*L else 'B' for i,P in enumerate(core)}
 assert all(planes[P] in (2*L,4*L) for P in core)
 edge={}
 for a,Ps in inc.items():
  if len(Ps)==1:continue
  C=[core.index(P) for P in Ps if P in core]
  assert len(C)==2 and shore[C[0]]!=shore[C[1]]
  edge[a]=tuple(sorted(C,key=lambda z:shore[z]))
 powner={P:i for i,P in enumerate(core)};pv={}
 for P,a,leaf in private:
  side='A' if planes[P]==3*L else 'B'
  assert planes[P] in (3*L,6*L)
  o=edge[a][0 if side=='A' else 1];assert o not in pv;powner[P]=o;pv[o]=(a,leaf)
 owners=[]
 for s in scope:
  if s in powner:owners.append(powner[s])
  else:
   assert s[0]==0 and s[1]==s[2] and s[1] in repeat
   owners.append(edge[s[1]][1])
 tags=[{owners[r] for r in ids} for ids in ir]
 singleton={};shared={}
 for a,(A,U) in edge.items():
  vs=[v for v in range(N) if label[v]==a and tags[v]=={A,U}]
  assert len(vs)==L;singleton[a]=set(vs)
  for v in vs:
   rr=[r for r in ir[v] if owners[r]==A];assert len(rr)==1 and rr[0] not in shared
   shared[rr[0]]=a
 role={};blocktype={};slots={}
 def assign(o,i,vs):
  vs=set(vs);assert len(vs)==L
  for v in vs:assert v not in role;role[v]=(o,i)
 def countN(v,X):return sum(any(j in X for j in rows[r]) for r in ir[v])
 for o,P in enumerate(core):
  if shore[o]=='A':
   blocktype[o]='A';e0,leaves=pv[o];e1,e2=sorted(set(P)-{e0});slots[o]=(e0,e1,e2)
   keys={(e,z):[] for e,z in [(e0,leaves[0]),(e0,leaves[1]),(e1,e0),(e2,e0),(e1,e2),(e2,e1)]}
   for v in range(N):
    if tags[v]!={o}:continue
    rr=[shared[r] for r in ir[v] if r in shared];assert len(rr)==1
    keys[rr[0],label[v]].append(v)
   for i,key in enumerate(keys):assign(o,i,keys[key])
  elif o in pv:
   blocktype[o]='Bg';e0,leaves=pv[o];e1,e2=sorted(set(P)-{e0});slots[o]=(e0,e1,e2)
   b2=singleton[e0];assign(o,2,b2);assign(o,6,singleton[e1]);assign(o,7,singleton[e2])
   xcls=None;ycls=None
   for z in leaves:
    vs={v for v in range(N) if label[v]==z and tags[v]=={o}}
    assert len(vs)==2*L
    c={countN(v,b2) for v in vs}
    if c=={1}:xcls=vs
    elif c=={0,2}:ycls=vs
    else:raise AssertionError(c)
   assert xcls and ycls
   b1={v for v in ycls if countN(v,b2)==2};b4=ycls-b1;assign(o,1,b1);assign(o,4,b4)
   b0={v for v in xcls if countN(v,b1)==2};b5=xcls-b0
   assert all(countN(v,b1)==1 for v in b5);assign(o,0,b0);assign(o,5,b5)
   rem={v for v in range(N) if tags[v]=={o} and label[v]==e0}
   b3={v for v in rem if countN(v,b1)==1};b8=rem-b3
   assert all(countN(v,b1)==0 for v in b8);assign(o,3,b3);assign(o,8,b8)
  else:
   blocktype[o]='Bf';e0set=set(P)-set(repeat);assert len(e0set)==1;e0=next(iter(e0set));assign(o,4,singleton[e0])
   e1=e2=None
   for z in set(P)-{e0}:
    vs={v for v in range(N) if tags[v]=={o} and label[v]==z}
    assert len(vs)==2*L
    cnt={v:sum(scope[r]==P for r in ir[v]) for v in vs}
    if set(cnt.values())=={0,1}:
     e1=z;b0={v for v in vs if cnt[v]};b1=vs-b0;assign(o,0,b0);assign(o,1,b1)
    elif set(cnt.values())=={1}:e2=z;rem=vs
    else:raise AssertionError(cnt)
   assert e1 is not None and e2 is not None
   slots[o]=(e0,e1,e2);b5=singleton[e1];assign(o,5,b5);assign(o,7,singleton[e2])
   b3={v for v in rem if any(scope[r]==P and any(w in b5 for w in rows[r]) for r in ir[v])};b8=rem-b3
   assert all(any(scope[r]==P and any(w in b0 for w in rows[r]) for r in ir[v]) for v in b8)
   assign(o,3,b3);assign(o,8,b8)
   Z={v for v in range(N) if tags[v]=={o} and label[v]==0}
   b2={v for v in Z if sum(scope[r]==(0,e1,e1) for r in ir[v])==2};b6=Z-b2
   assert all(sum(scope[r]==(0,e1,e1) for r in ir[v])==1 for v in b6)
   assign(o,2,b2);assign(o,6,b6)
 assert len(role)==N
 fibers=defaultdict(list)
 for v,a in role.items():fibers[a].append(v)
 assert all(len(V)==L for V in fibers.values()) and len(fibers)==N//L
 # row fiber keys, verify per incidence matching explicitly.
 RF=defaultdict(list)
 for r,s in enumerate(rows):RF[tuple(sorted(role[v] for v in s))].append(r)
 assert all(len(rs)==L and len(set(key))==3 for key,rs in RF.items())
 for key,rs in RF.items():
  for z in key:
   hits=[v for r in rs for v in rows[r] if role[v]==z]
   assert sorted(hits)==sorted(fibers[z])
 # independently build expected actual base A/B rows in recovered roles.
 expected=set()
 def add(o,indices):expected.add(tuple(sorted((o,i) for i in indices)))
 for o,ty in blocktype.items():
  T,C,act,privs=types[ty]
  for v in range(1+max(max(e) for e in T)):add(o,[i for i,e in enumerate(T) if v in e])
  for c in privs:add(o,[i for i,a in enumerate(C) if a==c])
 for e,(A,U) in edge.items():
  typ=blocktype[U];aa=types['A'][2][slots[A].index(e)];bb=types[typ][2][slots[U].index(e)]
  key=tuple(sorted([(A,i) for i,z in enumerate(types['A'][1]) if z==aa]+[(U,i) for i,z in enumerate(types[typ][1]) if z==bb]))
  expected.add(key)
 assert set(RF)==expected and len(RF)==N//L
 # exact previous request packing backfill, from recovered chart only
 Bs=sorted(o for o in blocktype if blocktype[o]!='A');As=sorted(o for o in blocktype if blocktype[o]=='A')
 modes=[[0,1,2,4] if blocktype[o]=='Bg' else [0,1,6] for o in Bs]
 def uses(ls):
  return [edge[e][0] for o,l in zip(Bs,ls) for j,e in enumerate(slots[o]) if l>>j&1]
 best=max((sum(bool(l) for l in ls),ls) for ls in itertools.product(*modes) if len(uses(ls))==len(set(uses(ls))))
 s,ls=best
 selB={e for o,l in zip(Bs,ls) for j,e in enumerate(slots[o]) if l>>j&1}
 masks={}
 for o in As:
  l=sum(1<<j for j in [j for j,e in enumerate(slots[o]) if e not in selB][:2])
  masks[o]=raw['local']['A'][str(l)][1]
 for o,l in zip(Bs,ls):masks[o]=raw['local'][blocktype[o]][str(l)][1]
 word=sum(((masks[o]>>i)&1)<<v for v,(o,i) in role.items())
 counts=[(word&r).bit_count() for r in R];assert max(counts)<=1 and word.bit_count()==stock['max_packing']*L
 results.append(dict(types=stock['types'],L=L,raw_rank=len(B),d=len(K),E_size=len(E),fine_material_fibers=len(fibers),fine_row_fibers=len(RF),cover_incidence_checks=3*len(RF),blocks=Counter(blocktype.values()),raw_W=word.bit_count(),D=sum(c==0 for c in counts),physical_word=word,role_map=sorted(role.items())))
with open(out,'w') as f:json.dump(results,f,separators=(',',':'),sort_keys=True)
print([{k:v for k,v in r.items() if k!='role_map'} for r in results])
