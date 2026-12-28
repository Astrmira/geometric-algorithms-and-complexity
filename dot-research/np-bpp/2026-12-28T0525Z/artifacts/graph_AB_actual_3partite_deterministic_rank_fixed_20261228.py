# Existing N45 physical stocks, exact 3partite chart from verified fine roles.
import itertools,json,random
import sympy as sp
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
  W=V[:];U=AA+BB
  S=sp.Matrix([[int(v in E[e][:2]) for e in F0] for v in U]);null=S.nullspace();K=sp.Matrix.hstack(*null) if null else sp.zeros(len(F0),0)
  Cmat=sp.Matrix([[int(E[e][2]==c) for e in F0] for c in W]);Dmat=Cmat*K
  base=sp.Matrix([sum(E[e][2]==c for e in P0[0]) for c in W]);actual=sp.Matrix.hstack(*[sp.Matrix([sum(E[e][2]==c for e in PP) for c in W])-base for PP in P0]);assert actual.rank()==Dmat.rank()==Dmat.row_join(actual).rank()
  deg={c:sum(E[e][2]==c for e in F0) for c in W};piv=[]
  for i in sorted(range(len(W)),key=lambda i:(deg[W[i]],W[i])):
   if Dmat[piv+[i],:].rank()>len(piv):piv.append(i)
  assert len(piv)==Dmat.rank();V=[W[i] for i in piv]
  Rmat=Dmat[piv,:] if piv else sp.zeros(0,Dmat.cols)
  found={};trials=collisions=matches=reject=0
  for sel in itertools.product(*[[None]+[e for e in F0 if E[e][2]==c] for c in V]):
   trials+=1;ed=[e for e in sel if e is not None];fa={E[e][0] for e in ed};fb={E[e][1] for e in ed}
   if len(fa)!=len(ed) or len(fb)!=len(ed):collisions+=1;continue
   F1=[e for e in F0 if E[e][2] not in V and E[e][0] not in fa and E[e][1] not in fb]
   pp=pm(set(AA)-fa,set(BB)-fb,F1)
   if not pp:continue
   matches+=1;P1=ed+list(pp[0]);assert len(P1)==len(AA)
   counts=tuple(sum(E[e][2]==c for e in P1) for c in W)
   z=tuple(int(e is not None) for e in sel);assert tuple(counts[i] for i in piv)==z
   if piv:
    delta=sp.Matrix(z)-sp.Matrix([base[i] for i in piv]);sol=Rmat.gauss_jordan_solve(delta,freevar=True)[0];sol=sol.subs({x:0 for x in sol.free_symbols});assert tuple(base+Dmat*sol)==counts
   else:assert tuple(base)==counts
   if any(x not in (0,1) for x in counts):reject+=1;continue
   assert all(sum(E[e][2]==c for e in P1)==1 for c in fixed if fixed[c]==j)
   found[frozenset(c for c,x in zip(W,counts) if x)]=P1
  true={frozenset(c for c in W if any(E[e][2]==c for e in PP)) for PP in P0 if all(sum(E[e][2]==c for e in PP)<=1 for c in W)};assert set(found)==true
  stats.append(dict(A=len(AA),PMs=len(P0),r=len(W),rank=len(V),trials=trials,collisions=collisions,matches=matches,reject=reject,modes=len(found)));menus.append(set(found))
 U=set(C)-set(fixed);count=0
 for combo in itertools.product(*menus):
  cover=set()
  for x in combo:
   if cover&set(x):break
   cover|=set(x)
  else:
   if cover==U:count+=1
 assert count==0 # existing mixed and allforced exact NO
 # Exact configuration incidence image HNF; all variables integer (unbounded) membership only.
 from sympy.matrices.normalforms import hermite_normal_form
 uu=sorted(U);cols=[(j,m) for j,mm in enumerate(menus) for m in sorted(mm,key=lambda x:tuple(sorted(x)))];Aconf=sp.Matrix([[int(j==i) for j,m in cols] for i in range(len(menus))]+[[int(c in m) for j,m in cols] for c in uu]);bb=sp.ones(Aconf.rows,1)
 def member(A,b):return hermite_normal_form(A)==hermite_normal_form(A.row_join(b))
 hnf=member(Aconf,bb);zero=[];one=[]
 for i in range(Aconf.cols):
  A0=Aconf[:,[j for j in range(Aconf.cols) if j!=i]]
  if not member(A0,bb):zero.append(i)
  if not member(A0,bb-Aconf[:,i]):one.append(i)
 config=dict(rows=Aconf.rows,cols=Aconf.cols,rank=Aconf.rank(),integer_feasible=hnf,zero_infeasible=len(zero),one_infeasible=len(one))
 # Simultaneous exact forced pin closure; all proof restrictions are original option labels.
 A0=Aconf;bt=bb;ids=list(range(Aconf.cols));stages=[];closed=False
 while True:
  if not member(A0,bt):closed=True;stages.append(dict(status='integer-infeasible',remaining=len(ids)));break
  Z=[];O=[]
  for i in range(A0.cols):
   B0=A0[:,[j for j in range(A0.cols) if j!=i]]
   if not member(B0,bt):O.append(i)
   if not member(B0,bt-A0[:,i]):Z.append(i)
  stages.append(dict(remaining=len(ids),pins0=[ids[i] for i in Z],pins1=[ids[i] for i in O]))
  if set(Z)&set(O):closed=True;break
  if not (Z or O):break
  for i in O:bt-=A0[:,i]
  keep=[i for i in range(len(ids)) if i not in set(Z+O)];A0=A0[:,keep];ids=[ids[i] for i in keep]
 config.update(closure=stages,closed_no=closed,A=[list(map(int,row)) for row in Aconf.tolist()],colors=uu,options=[(j,sorted(m)) for j,m in cols],rank_aug=Aconf.row_join(bb).rank())
 # Exact Farkas/rational inconsistency witness if present; normalize by bb dot.
 for w in Aconf.T.nullspace():
  if (w.T*bb)[0]:
   w=w/(w.T*bb)[0];assert w.T*Aconf==sp.zeros(1,Aconf.cols) and (w.T*bb)[0]==1;config['rational_inconsistency_witness']=[str(x) for x in w];break
 # Small prime modular left-witness Gaussian (independent of HNF) if present.
 for pp in [2,3,5,7]:
  M=[[int(x)%pp for x in row]+[0] for row in Aconf.T.tolist()]+[[1]*Aconf.rows+[1]];r=0;piv=[]
  for c in range(Aconf.rows):
   ii=next((i for i in range(r,len(M)) if M[i][c]),None)
   if ii is None:continue
   M[r],M[ii]=M[ii],M[r];iv=pow(M[r][c],-1,pp);M[r]=[x*iv%pp for x in M[r]]
   for i in range(len(M)):
    if i!=r and M[i][c]:
     a=M[i][c];M[i]=[(x-a*y)%pp for x,y in zip(M[i],M[r])]
   piv.append(c);r+=1
  if any(not any(row[:-1]) and row[-1] for row in M):continue
  w=[0]*Aconf.rows
  for i,c in enumerate(piv):w[c]=M[i][-1]
  assert all(sum(int(Aconf[i,j])*w[i] for i in range(len(w)))%pp==0 for j in range(Aconf.cols)) and sum(w)%pp==1
  config['modular_inconsistency_witness']={'p':pp,'w':w};break
 # Exact configuration LP vertex enumeration only this fixed low-nullity control.
 if config['rank_aug']>config['rank']:
  config['LP']={'feasible':False,'reason':'rational-inconsistent'}
 else:
  xx=Aconf.gauss_jordan_solve(bb)[0];ps=sorted(xx.free_symbols,key=str);dd=len(ps);x0=xx.subs({z:0 for z in ps});K0=xx.jacobian(ps) if ps else sp.zeros(Aconf.cols,0);vertices=set();tested=0
  for ii in itertools.combinations(range(Aconf.cols),dd):
   M=K0[list(ii),:];tested+=1
   if dd and M.det()==0:continue
   y=-M.inv()*x0[list(ii),:] if dd else sp.zeros(0,1);x=x0+K0*y
   if min(x)<0:continue
   assert Aconf*x==bb;vertices.add(tuple(x))
  positive=sorted(i for i in range(Aconf.cols) if any(v[i]>0 for v in vertices))
  config['LP']={'feasible':bool(vertices),'nullity':dd,'active_subsets_tested':tested,'vertices':[[str(x) for x in v] for v in sorted(vertices)],'positive':positive,'zero':[i for i in range(Aconf.cols) if i not in positive]}
  if st['types']==['Bf','Bf','Bg']:
   # Fixed independently obtained exact Farkas vector; checked against actual matrix.
   y=sp.Matrix([-1,0,0,0,0,0,0,-1,0,-1,0,1,1,0,0,0,0,0,0,0]);assert min(Aconf.T*y)>=0 and (bb.T*y)[0]==-1;config['LP']['farkas']=list(map(int,y));config['LP']['farkas_col']=list(map(int,Aconf.T*y))

 return dict(types=st['types'],iterations=iterations,deletions=deletions,components=stats,fixed=len(fixed),remaining_colors=len(U),bank_targets=count,config=config)
res=[run(st,d) for st,d in zip(raw['controls'],fine)]
json.dump(res,open('graph_AB_actual_3partite_deterministic_rank_fixed_20261228_result.json','w'),sort_keys=True,separators=(',',':'));print(res)
