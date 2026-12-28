# Independent three-role color replay on same N45 and N135 logical ownership.
import itertools,random,json
from collections import defaultdict
from graph_AB_dirty_block_legal_fixed_20261228 import raw,fine,types,LR,P,clean
MOD=1000003
def inv(C):
 n=len(C);C=[list(row)+[int(i==j) for j in range(n)] for i,row in enumerate(C)]
 for j in range(n):
  i=next(i for i in range(j,n) if C[i][j]);C[i],C[j]=C[j],C[i];v=pow(C[j][j],-1,MOD);C[j]=[x*v%MOD for x in C[j]]
  for i in range(n):
   if i!=j:
    v=C[i][j];C[i]=[(x-v*y)%MOD for x,y in zip(C[i],C[j])]
 return [row[n:] for row in C]
def det(C):
 n=len(C);C=[list(x) for x in C];d=1
 for j in range(n):
  i=next((i for i in range(j,n) if C[i][j]),None)
  if i is None:return 0
  if i!=j:C[i],C[j]=C[j],C[i];d=-d
  v=C[j][j];d=d*v%MOD;u=pow(v,-1,MOD)
  for i in range(j+1,n):
   a=C[i][j]*u%MOD
   for k in range(j,n):C[i][k]=(C[i][k]-a*C[j][k])%MOD
 return d
def stock(st,deck):
 role={v:tuple(r) for v,r in deck['role_map']};own=sorted({o for o,i in role.values()});obs=defaultdict(set);cross=[]
 for row in st['row_masks']:
  V=[role[v] for v in role if row>>v&1];O={o for o,i in V}
  if len(O)==1:obs[next(iter(O))].add(sum(1<<i for o,i in V))
  else:cross.append(V)
 T={o:next(t for t in types if obs[o]==set(LR[t])) for o in own};A=[o for o in own if T[o]=='A'];B=[o for o in own if T[o]!='A'];E=[]
 for vs in cross:
  a=next(o for o,i in vs if o in A);b=next(o for o,i in vs if o in B)
  p=P['A'].index(sum(1<<i for o,i in vs if o==a));q=P[T[b]].index(sum(1<<i for o,i in vs if o==b));E.append((a,p,b,q))
 return T,E,st['s']-st['s0']
def solve(T,E,expected):
 own=sorted(T);A=[o for o in own if T[o]=='A'];B=[o for o in own if T[o]!='A']
 ES=[e for e in E if e[3] in clean[T[e[2]]]]
 M=max((M for z in range(len(B)+1) for M in itertools.combinations(ES,z) if len({v for a,p,b,q in M for v in (a,b)})==2*z),key=len)
 k=len(B)-len(M);S=sorted(set(A)-{a for a,p,b,q in M});TT=sorted(set(B)-{b for a,p,b,q in M})
 arcs=[(b,a) if e in M else (a,b) for e in ES for a,p,b,q in [e]]
 cand={}
 for b in B:
  if T[b]!='Bf':continue
  aa=tuple(sorted(a for a,p,bb,q in E if bb==b and q in (1,2)))
  if len(set(aa))==2:cand[b]=aa
 C=sorted(cand);I={v:i for i,v in enumerate(own)};n=len(own);rng=random.Random(20261228)
 K=[[int(i==j) for j in range(n)] for i in range(n)]
 for a,b in arcs:K[I[a]][I[b]]=(K[I[a]][I[b]]-rng.randrange(1,MOD))%MOD
 G=inv(K);R={(a,b):G[I[a]][I[b]] for a in own for b in own}
 checks=terms=elims=0;maxdeg=0
 permbank={}
 def value(dom,alpha,p,g,check=True):
  nonlocal checks,terms,elims,maxdeg
  m=len(dom);d=2*p+g;assert m==2*p+2*g
  if any(not D for D in dom):return 0
  if d not in permbank:permbank[d]=[(perm,(-1)**sum(perm[i]>perm[j] for i in range(d) for j in range(i+1,d))) for perm in itertools.permutations(range(d))]
  rr=list(range(d))
  cc=[(i,h) for i in range(p+g,d) for h in (0,1)]+[(i,-1) for i in range(d,m)]
  ans=0
  for perm,sgn in permbank[d]:
   terms+=1
   U=[{b:alpha[i,b] for b in D} for i,D in enumerate(dom)];F={};scalar=sgn
   for i,(j,y) in zip(rr,[cc[q] for q in perm]):
    def col(b):return b if y==-1 else cand[b][y]
    if i==j:
     for b in dom[i]:U[i][b]=U[i][b]*R[b,col(b)]%MOD
    else:
     u,v=sorted((i,j));H=F.setdefault((u,v),{(a,b):1 for a in dom[u] for b in dom[v]})
     for a,b in H:
      x1,x2=(a,b) if i==u else (b,a)
      H[a,b]=H[a,b]*R[x1,col(x2)]%MOD
   if not scalar:continue
   V=set(range(m))
   def factor(i,j,x,y):return F[i,j][x,y] if i<j else F[j,i][y,x]
   while V:
    adj={i:sorted(v if u==i else u for u,v in F if i in (u,v)) for i in V}
    i=min(V,key=lambda i:len(adj[i]));N=adj[i];assert len(N)<=2
    maxdeg=max(maxdeg,len(N));elims+=1
    if not N:scalar=scalar*sum(U[i].values())%MOD
    elif len(N)==1:
     j=N[0]
     for y in dom[j]:U[j][y]=U[j][y]*sum(U[i][x]*factor(i,j,x,y) for x in dom[i])%MOD
    else:
     j,h=N
     H=F.setdefault((j,h),{(y,z):1 for y in dom[j] for z in dom[h]})
     for y,z in H:H[y,z]=H[y,z]*sum(U[i][x]*factor(i,j,x,y)*factor(i,h,x,z) for x in dom[i])%MOD
    F={edge:H for edge,H in F.items() if i not in edge};V.remove(i)
   ans=(ans+scalar)%MOD
  if check:
   direct=0
   for bb in itertools.product(*dom):
    X=list(bb[:d]);Y=[a for b in bb[p+g:d] for a in cand[b]]+list(bb[d:])
    z=det([[R[a,b] for b in Y] for a in X])
    for i,b in enumerate(bb):z=z*alpha[i,b]%MOD
    direct=(direct+z)%MOD
   assert ans==direct;checks+=1
  return ans
 best=(0,None,None,None)
 # 32 predeclared trials for each (p,g); no retune if failure.
 for p in range(1,k):
  for g in range(1,min(p,k-p)+1):
   m=2*p+2*g;d=2*p+g
   for trial in range(32):
    dom=[[] for i in range(m)]
    for s in S:dom[rng.randrange(p+g)].append(s)
    for b in C:dom[p+g+rng.randrange(p)].append(b)
    for t in TT:dom[d+rng.randrange(g)].append(t)
    alpha={(i,b):rng.randrange(1,MOD) for i,D in enumerate(dom) for b in D}
    z=value(dom,alpha,p,g)
    if z and g>best[0]:best=g,p,[list(D) for D in dom],alpha
 gain,p,dom,alpha=best;chosen=[];ss=tt=None
 if gain:
  d=2*p+gain
  for i in range(len(dom)):
   found=False
   for b in dom[i]:
    trial=[list(D) for D in dom];trial[i]=[b]
    if value(trial,alpha,p,gain):dom=trial;chosen.append(b);found=True;break
   assert found
  ss=chosen[:p+gain];tt=chosen[d:];P0=chosen[p+gain:d]
  X=ss+P0;Y=[a for b in P0 for a in cand[b]]+tt
  assert len(set(X))==len(X) and len(set(Y))==len(Y) and det([[R[a,b] for b in Y] for a in X])
  chosen=P0
 else:X=Y=[]
 assert gain==expected
 def paths(s,t,V):
  def rec(u,P):
   if u==t:yield tuple(P);return
   for a,b in arcs:
    if a==u and b in V and b not in P:yield from rec(b,P+[b])
  return rec(s,[s]) if s in V and t in V else ()
 def link(X,Y,V):
  if not Y:return []
  for a in X:
   for path in paths(a,Y[0],V):
    if set(path[1:])&(set(X)-{a}) or set(path[:-1])&(set(Y)-{Y[0]}):continue
    z=link([x for x in X if x!=a],Y[1:],V-set(path))
    if z is not None:return [path]+z
  return None
 ps=link(X,Y,set(own));assert ps is not None;old=set();new=set()
 for path in ps:
  for a,b in zip(path,path[1:]):
   if a in A:new.add(next(e for e in ES if e[0]==a and e[2]==b and e not in M))
   else:old.add(next(e for e in M if e[0]==b and e[2]==a))
 for b in chosen:new.update(e for e in E if e[2]==b and e[3] in (1,2))
 O=(set(M)-old)|new;assert len({e[0] for e in O})==len(O)
 br={b:sum(1<<q for a,p,bb,q in O if b==bb) for b in B}
 assert all(l in ([0,1,6] if T[b]=='Bf' else [0,1,2,4]) for b,l in br.items()) and sum(bool(l) for l in br.values())==len(M)+gain
 return dict(k=k,gain=gain,chosen=chosen,S=ss,T=tt,paths=ps,actual_requests=br,det_sum_checks=checks,permutation_terms=terms,eliminations=elims,max_elimination_degree=maxdeg)
res=[solve(*stock(st,d)) for st,d in zip(raw['controls'],fine)]
T={a:'A' for a in range(9)}|{b:'Bf' for b in range(9,18)}
triples=[(2,5,6),(3,5,7),(4,6,8),(0,2,7),(0,3,7),(0,4,6),(1,2,5),(1,3,8),(1,4,8)]
E=[];ports=defaultdict(int)
for b,aa in zip(range(9,18),triples):
 for q,a in enumerate(aa):E.append((a,ports[a],b,q));ports[a]+=1
assert set(ports.values())=={3}
res.append(solve(T,E,1))
json.dump(res,open('graph_AB_three_role_color_determinant_pseudoforest_fixed_20261228_result.json','w'),sort_keys=True,separators=(',',':'));print(res)
