import collections,itertools,json,hashlib
# fixed two-side semantic exact-one AND gadget, no hidden target.
sem=[]
for side in ('L','R'):
 f=lambda n:side+'_'+n
 sem.extend([(f('r'),f('s'),f('p')),(f('r'),f('s'),f('q')),(f('p'),f('q'),f('e')),(f('e'),f('f'),f('g')),('x',f('xb'),f('f')),('y',f('yb'),f('f')),(f('z'),f('zb'),f('f')),(f('z'),f('xb'),f('sx')),(f('z'),f('yb'),f('sy')),(f('h1'),f('h2'),f('h3')),(f('h1'),'x',f('u1')),(f('h2'),'y',f('u2')),(f('h3'),f('zb'),f('u3'))])
M=len(sem);occ=collections.defaultdict(list)
for i,row in enumerate(sem):
 for j,v in enumerate(row):occ[v].append((i,j))
links=[]
for v,L in sorted(occ.items()):
 for a,b in zip(L,L[1:]):links.append((v,a,b))
# deterministic two-forest coloring by fixed-order backtracking; no outcome tuning.
def acyclic(edges,a,b):
 adj=collections.defaultdict(list)
 for u,v in edges:adj[u].append(v);adj[v].append(u)
 seen={a};q=[a]
 for u in q:
  for v in adj[u]:
   if v not in seen:seen.add(v);q.append(v)
 return b not in seen
F=[[],[]];colors=[];nodes=0
def dfs(i):
 global nodes
 nodes+=1
 if i==len(links):return True
 _,(a,_),(b,_)=links[i]
 for c in (0,1):
  if acyclic(F[c],a,b):
   F[c].append((a,b));colors.append(c)
   if dfs(i+1):return True
   F[c].pop();colors.pop()
 return False
assert dfs(0)
t=11;B=3*t;local=[(i,t+(i+j)%t,2*t+(i+2*j)%t) for j in range(3) for i in range(t)];rows=[[B*k+v for v in row] for k in range(M) for row in local];used=collections.defaultdict(list);ports=[]
def choose(mod,part,typ):
 for i in range(t):
  r=B*mod+typ*t+i;v=rows[r][part]
  if any(v in rr or vv in rows[r] for rr,vv in used[mod]):continue
  assert v//B==mod;used[mod].append((tuple(rows[r]),v));return r,v
 raise AssertionError('no separated port')
# choose all separated ports prior to swaps.
for (lab,a,b),c in zip(links,colors):
 r,u=choose(a[0],a[1],c);s,v=choose(b[0],b[1],c);ports.append((lab,c,r,s,u,v,a[1],b[1]))
for lab,c,r,s,u,v,p,q in ports:assert rows[r][p]==u and rows[s][q]==v;rows[r][p],rows[s][q]=v,u
n=len(rows);assert all(len(set(r))==3 for r in rows) and len({tuple(sorted(r)) for r in rows})==n;deg=collections.Counter(v for r in rows for v in r);assert len(deg)==n and set(deg.values())=={3};edges=collections.Counter(tuple(sorted(p)) for r in rows for p in itertools.combinations(r,2));assert max(edges.values())==1;adj=[set() for _ in range(n)]
for a,b in edges:adj[a].add(b);adj[b].add(a)
seen={0};Q=[0]
for a in Q:
 for b in adj[a]-seen:seen.add(b);Q.append(b)
assert len(seen)==n
rep={v:B*L[0][0]+t*L[0][1] for v,L in occ.items()};A=[sum(1<<v for v in row) for row in rows];rhs=(1<<n)-1

def basis(vs):
 B={}
 for v in vs:
  while v:
   j=v.bit_length()-1
   if j in B:v^=B[j]
   else:B[j]=v;break
 return list(B.values())
def rank(vs):return len(basis(vs))
def solve(A,rhs):
 R=[r|(((rhs>>i)&1)<<n) for i,r in enumerate(A)];k=0;p=[]
 for j in range(n):
  i=next((i for i in range(k,len(R)) if R[i]>>j&1),None)
  if i is None:continue
  R[k],R[i]=R[i],R[k];v=R[k]
  for i in range(len(R)):
   if i!=k and R[i]>>j&1:R[i]^=v
  p.append(j);k+=1
 assert all(r!=(1<<n) for r in R);x0=sum(((R[i]>>n)&1)<<j for i,j in enumerate(p));K=[]
 for v in range(n):
  if v in p:continue
  x=1<<v
  for i,j in enumerate(p):
   if R[i]>>v&1:x|=1<<j
  K.append(x)
 return x0,K
x0,K=solve(A,rhs);assert len(K)==14
# True local f pins certified by primitive semantic gadget, independently raw signature propagation below.
for side in ('L','R'):
 p,q,e,f,g=[rep[side+'_'+v] for v in ('p','q','e','f','g')]
 assert all((z>>p&1)==(z>>q&1) for z in K) and (x0>>p&1)==(x0>>q&1);assert x0>>e&1 and all(not(z>>e&1) for z in K)
 # actual row with equal p,q and another with e, f representative readouts, not semantic assumption
 def sig(v):return (x0>>v&1,tuple(z>>v&1 for z in K))
 assert any(sum(sig(v)==sig(p) for v in row)>=2 for row in rows)
 assert any(sorted(map(sig,row))==sorted([sig(e),sig(f),sig(g)]) for row in rows)
A1=A+[1<<rep['L_f'],1<<rep['R_f']];x1,K1=solve(A1,rhs);assert len(K1)==12
S=(1<<(13*B))-1
def lam(K):return rank(sum(((z>>v)&1)<<i for i,z in enumerate(K)) for v in range(n) if S>>v&1)+rank(sum(((z>>v)&1)<<i for i,z in enumerate(K)) for v in range(n) if not(S>>v&1))-len(K)
assert lam(K)==lam(K1)==2
sol=[];hist=collections.Counter()
for b in range(1<<len(K1)):
 x=x1
 for j,z in enumerate(K1):
  if b>>j&1:x^=z
 ct=[sum(x>>v&1 for v in row) for row in rows];assert all(c in (1,3) for c in ct);d=ct.count(3);hist[(x.bit_count(),d)]+=1
 if not d:
  assert x.bit_count()==n//3;sol.append(x);u=x>>rep['x']&1;v=x>>rep['y']&1;assert (x>>rep['L_z']&1)==(x>>rep['R_z']&1)==(u&v)
H=basis(z^sol[0] for z in sol);assert lam(H)>=3
raw='graph_3742_native_maximal_hull_AND_raw.json';json.dump(dict(n=n,rows=rows,semantic=sem,representative=rep,ports=ports),open(raw,'w'));ans=dict(n=n,semantic_rows=M,semantic_vars=len(occ),links=len(links),forest_search_nodes=nodes,colors=collections.Counter(colors),raw_rank=n-len(K),raw_dim=len(K),local_pin_dim=len(K1),raw_lambda=lam(K),local_pin_lambda=lam(K1),exact_words=len(sol),hull_dim=len(H),hull_lambda=lam(H),affine_words=1<<len(K1),actual_row_checks=n*(1<<len(K1)),raw_sha=hashlib.sha256(open(raw,'rb').read()).hexdigest(),particular=hex(x1),basis=[hex(z) for z in K1],exact_hull_basis=[hex(z) for z in H],exact_reference=hex(sol[0]));print({k:v for k,v in ans.items() if k not in ('basis','exact_hull_basis','particular','exact_reference')});json.dump(ans,open('graph_3742_native_maximal_hull_AND_result.json','w'),indent=1)
