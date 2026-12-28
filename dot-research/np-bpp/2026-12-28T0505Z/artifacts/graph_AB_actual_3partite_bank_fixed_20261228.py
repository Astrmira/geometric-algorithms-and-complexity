# Existing N45 physical stocks, exact 3partite chart from verified fine roles.
import itertools,json,random
from collections import defaultdict,Counter
from graph_AB_dirty_block_legal_fixed_20261228 import raw,fine,types,LR,P,clean
MOD=1000003
def det(C):
 C=[list(x) for x in C];n=len(C);d=1
 for j in range(n):
  i=next((i for i in range(j,n) if C[i][j]),None)
  if i is None:return 0
  if i!=j:C[i],C[j]=C[j],C[i];d=-d
  v=C[j][j];d=d*v%MOD;u=pow(v,-1,MOD)
  for i in range(j+1,n):
   a=C[i][j]*u%MOD
   for k in range(j,n):C[i][k]=(C[i][k]-a*C[j][k])%MOD
 return d
def inv(C):
 n=len(C);C=[list(x)+[int(i==j) for j in range(n)] for i,x in enumerate(C)]
 for j in range(n):
  i=next(i for i in range(j,n) if C[i][j]);C[i],C[j]=C[j],C[i];v=pow(C[j][j],-1,MOD);C[j]=[x*v%MOD for x in C[j]]
  for i in range(n):
   if i!=j:
    v=C[i][j];C[i]=[(x-v*y)%MOD for x,y in zip(C[i],C[j])]
 return [row[n:] for row in C]
def run(st,deck):
 R=st['row_masks'];N=len(R);role={v:tuple(r) for v,r in deck['role_map']};own=sorted({o for o,i in role.values()});obs=defaultdict(set);mat={r:v for v,r in role.items()}
 for r in R:
  V=[role[v] for v in role if r>>v&1];O={o for o,i in V}
  if len(O)==1:obs[next(iter(O))].add(sum(1<<i for o,i in V))
 typ={o:next(t for t in types if set(LR[t])==obs[o]) for o in own};rowmap={r:i for i,r in enumerate(R)};A=[];B=[]
 for o,t in typ.items():
  E=types[t][0];nv=1+max(max(e) for e in E)
  for v in range(nv):
   mask=sum(1<<mat[o,i] for i,e in enumerate(E) if v in e)
   (A if v<(2 if t=='A' else 3) else B).append(rowmap[mask])
 C=sorted(set(range(N))-set(A+B));A=sorted(A);B=sorted(B)
 E={}
 for i in range(N):
  x=[a for a in A if R[a]>>i&1];y=[b for b in B if R[b]>>i&1];z=[c for c in C if R[c]>>i&1]
  assert len(x)==len(y)==len(z)==1;E[i]=(x[0],y[0],z[0])
 assert len(A)==len(B)==len(C)==15
 # all x=1/3 feasible so maximal target LP support is every edge.
 def pm(A0,B0,F):
  A0=sorted(A0)
  def rec(i,used,ed):
   if i==len(A0):yield tuple(ed);return
   a=A0[i]
   for e in F:
    x,b,c=E[e]
    if x==a and b in B0 and b not in used:yield from rec(i+1,used|{b},ed+[e])
  return list(rec(0,set(),[]))
 def comps(F):
  # actual graph connected components first (tiny), enumerate all PMs and prune nonallowed, then SCC
  adj={a:set() for a in A+B}
  for e in F:
   a,b,c=E[e];adj[a].add(b);adj[b].add(a)
  todo=set(adj);out=[]
  while todo:
   x=min(todo);V={x};stack=[x]
   for u in stack:
    for v in adj[u]-V:V.add(v);stack.append(v)
   todo-=V;AA=V&set(A);BB=V&set(B);FF={e for e in F if E[e][0] in AA}
   if len(AA)!=len(BB):return None
   PP=pm(AA,BB,FF)
   if not PP:return None
   allow=set.union(*(set(x) for x in PP));M=PP[0];idx={E[e][0]:i for i,e in enumerate(M)}|{E[e][1]:i for i,e in enumerate(M)}
   arcs=defaultdict(set)
   for e in allow:
    a,b,c=E[e];arcs[idx[a]].add(idx[b])
   reach={}
   for i in range(len(M)):
    v={i};q=[i]
    for u in q:
     for y in arcs[u]-v:v.add(y);q.append(y)
    reach[i]=v
   left=set(range(len(M)))
   while left:
    i=min(left);S={j for j in left if j in reach[i] and i in reach[j]};left-=S
    Xa={E[M[j]][0] for j in S};Xb={E[M[j]][1] for j in S}
    Y=[e for e in allow if E[e][0] in Xa and E[e][1] in Xb];out.append((sorted(Xa),sorted(Xb),sorted(Y),pm(Xa,Xb,Y)))
  return out
 F=set(E);iterations=0;deletions=0;no=None
 while True:
  D=comps(F)
  if D is None:no='AB-infeasible';break
  F=set(e for a,b,Y,P0 in D for e in Y);fixed={};bad=False
  for j,(a,b,Y,P0) in enumerate(D):
   for c in C:
    ns=[sum(E[e][2]==c for e in P1) for P1 in P0]
    if min(ns)>=2:no='min>=2';bad=True;break
    if min(ns)==max(ns)==1:
     if c in fixed:no='double-invariant';bad=True;break
     fixed[c]=j
   if bad:break
  if bad:break
  X={e for j,(a,b,Y,P0) in enumerate(D) for e in Y if E[e][2] in fixed and fixed[E[e][2]]!=j}
  if not X:break
  F-=X;iterations+=1;deletions+=len(X)
 if no:return dict(types=st['types'],no=no,iterations=iterations,deletions=deletions)
 rng=random.Random(20261228);alpha={e:rng.randrange(1,MOD) for e in F};menus=[];stats=[]
 for j,(AA,BB,F0,P0) in enumerate(D):
  V=sorted({E[e][2] for e in F0 if E[e][2] not in fixed})
  # Fixed actual B=3; interpolation exact in every varying color coordinate.
  deg=[sum(E[e][2]==c for e in F0) for c in V];grids=[list(range(d+1)) for d in deg]
  Vinv=[inv([[pow(x,i,MOD) for i in G] for x in G]) for G in grids]
  table={}
  for z in itertools.product(*grids):
   val=dict(zip(V,z));M=[[sum(alpha[e]*val.get(E[e][2],1) for e in F0 if E[e][:2]==(a,b))%MOD for b in BB] for a in AA]
   table[z]=det(M)
  for dim,G in enumerate(grids):
   new={}
   for idx in itertools.product(*[range(len(g)) for g in grids]):
    new[idx]=sum(Vinv[dim][idx[dim]][i]*table[idx[:dim]+(i,)+idx[dim+1:]] for i in range(len(G)))%MOD
   table=new
  direct=defaultdict(list)
  for P1 in P0:
   co=tuple(sum(E[e][2]==c for e in P1) for c in V)
   direct[co].append(P1)
  # independent permutation signed coefficient actual PM via row order
  for co,got in table.items():
   expected=0
   for P1 in direct[co]:
    bb=[BB.index(E[e][1]) for e in P1];a=(-1)**sum(bb[i]>bb[j] for i in range(len(bb)) for j in range(i+1,len(bb)))
    for e in P1:a=a*alpha[e]%MOD
    expected=(expected+a)%MOD
   assert got==expected
  true={frozenset(c for c,x in zip(V,z) if x) for z in direct if direct[z] and all(x<=1 for x in z)}
  found={frozenset(c for c,x in zip(V,z) if x) for z,v in table.items() if v and all(x<=1 for x in z)}
  assert found==true
  stats.append(dict(A=len(AA),PMs=len(P0),r=len(V),grid=len(table),modes=len(found)));menus.append(found)
 U=set(C)-set(fixed);count=0
 for combo in itertools.product(*menus):
  cover=set()
  for x in combo:
   if cover&set(x):break
   cover|=set(x)
  else:
   if cover==U:count+=1
 assert count==0 # existing mixed and allforced exact NO
 return dict(types=st['types'],iterations=iterations,deletions=deletions,components=stats,fixed=len(fixed),remaining_colors=len(U),bank_targets=count)
res=[run(st,d) for st,d in zip(raw['controls'],fine)]
json.dump(res,open('graph_AB_actual_3partite_bank_fixed_20261228_result.json','w'),sort_keys=True,separators=(',',':'));print(res)
