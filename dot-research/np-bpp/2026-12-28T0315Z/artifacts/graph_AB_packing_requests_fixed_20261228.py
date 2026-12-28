# Exact local packing tables and two analytic K3,3 request controls.
import itertools,json,sys
Ae=[(0,2),(0,2),(0,3),(1,2),(1,3),(1,3)]
Be=[(0,4),(0,5),(0,5),(1,3),(1,4),(1,5),(2,3),(2,3),(2,4)]
types={'A':(Ae,[0,0,1,2,1,2],[0,1,2],[]),'Bg':(Be,[0,0,1,0,2,2,3,4,2],[1,3,4],[0,2]),'Bf':(Be,[0,0,1,1,2,3,0,4,1],[2,3,4],[0,1])}
T={};rows0={};ports={}
for name,(E,col,act,priv) in types.items():
 R=[sum(1<<i for i,e in enumerate(E) if v in e) for v in range(1+max(max(e) for e in E))]
 R += [sum(1<<i for i,c in enumerate(col) if c==a) for a in priv]
 P=[sum(1<<i for i,c in enumerate(col) if c==a) for a in act];rows0[name]=R;ports[name]=P
 tab={}
 # enumerate true local material choices, also check active color count<=1, required of full packing.
 for x in range(1<<len(E)):
  if any((x&r).bit_count()>1 for r in R+P):continue
  l=sum(int(bool(x&p))<<j for j,p in enumerate(P));w=x.bit_count()
  if (w,-x)>tab.get(l,(-1,0)):tab[l]=(w,-x)
 T[name]={l:(w,-x) for l,(w,x) in tab.items()}
assert set(T['A'])==set(range(7))
assert {l:w for l,(w,x) in T['Bg'].items()}=={0:2,1:3,2:3,3:3,4:3,5:3}
assert {l:w for l,(w,x) in T['Bf'].items()}=={0:2,1:3,2:2,4:2,5:3,6:3}
def req(ls,typesB):
 used=set()
 for j,l in enumerate(ls):
  W={i for i in range(3) if l>>i&1}
  if used&W:return False
  used|=W
 return True
def test(typesB):
 specs=['A']*3+typesB
 R=[];off=[];o=0
 for name in specs:
  off.append(o);R += [r<<o for r in rows0[name]];o+=len(types[name][0])
 for i,j in itertools.product(range(3),repeat=2):
  R.append((ports['A'][j]<<off[i])|(ports[typesB[j]][i]<<off[j+3]))
 assert o==len(R)==45 and len(set(R))==45 and all(r.bit_count()==3 for r in R)
 assert all(sum(r>>i&1 for r in R)==3 for i in range(45))
 seen={0};todo=[0]
 while todo:
  i=todo.pop()
  for r in R:
   if r>>i&1:
    for j in range(45):
     if r>>j&1 and j not in seen:seen.add(j);todo.append(j)
 assert len(seen)==45
 modes=[[0,1,6] if b=='Bf' else [0,1,2,4] for b in typesB]
 full=list(itertools.product(*[list(T[b]) for b in typesB]))
 packopt=-1
 for ls in full:
  Wa=sum(min(2,3-sum(l>>i&1 for l in ls)) for i in range(3))
  Wb=sum(T[b][l][0] for b,l in zip(typesB,ls))
  packopt=max(packopt,Wa+Wb)
 mk=list(itertools.product(*modes))
 # exact deletion proof on every meaningful request vector, collision allowed:
 for ls0 in mk:
  ls=list(ls0)
  def score(q):return 12+sum(bool(l) for l in q)-sum(max(0,sum(l>>i&1 for l in q)-1) for i in range(3))
  orig=score(ls)
  while not req(ls,typesB):
   i=next(i for i in range(3) if sum(l>>i&1 for l in ls)>1)
   j=next(j for j in range(3) if ls[j]>>i&1);ls[j]=0
  assert score(ls)>=orig
 singles=[ls for ls in mk if all(l.bit_count()<=1 for l in ls) and req(ls,typesB)]
 s0=max(sum(bool(l) for l in ls) for ls in singles);k=3-s0
 opt=max((sum(bool(l) for l in ls),ls) for ls in mk if req(ls,typesB))
 s,ls=opt
 assert packopt==12+s and s<=(3+s0)//2
 # exact parameter enumeration at most k forced pairs, ordinary single matching finite control
 ans=-1;cases=0
 for m in range(1<<3):
  if m.bit_count()>k or any(m>>j&1 and typesB[j]!='Bf' for j in range(3)):continue
  fixed=[6 if m>>j&1 else 0 for j in range(3)]
  if not req(fixed,typesB):continue
  cases+=1
  for l2 in singles:
   if any(fixed[j] and l2[j] for j in range(3)):continue
   q=tuple(fixed[j]|l2[j] for j in range(3))
   if req(q,typesB):ans=max(ans,sum(bool(l) for l in q))
 assert ans==s
 # actual physical maximal packing witness: B table, A fill first two available
 x=[]
 for i in range(3):
  avail=[j for j,l in enumerate(ls) if not l>>i&1]
  mask=sum(1<<j for j in avail[:2]);x.append(T['A'][mask][1])
 x += [T[b][l][1] for b,l in zip(typesB,ls)]
 word=sum(x<<a for x,a in zip(x,off));counts=[(word&r).bit_count() for r in R]
 assert max(counts)<=1 and word.bit_count()==packopt
 return dict(types=typesB,row_masks=R,s0=s0,k=k,s=s,opt_requests=ls,max_packing=packopt,single_packing=12+s0,D=45-3*packopt,word=word,full_B_menu_profiles=len(full),meaningful_profiles=len(mk),parameter_cases=cases)
result=dict(local={n:{l:[w,x] for l,(w,x) in t.items()} for n,t in T.items()},controls=[test(['Bf','Bf','Bg']),test(['Bf']*3)])
with open(sys.argv[1] if len(sys.argv)>1 else 'graph_AB_packing_requests_fixed_20261228_result.json','w') as f:json.dump(result,f,separators=(',',':'),sort_keys=True)
print(result)
