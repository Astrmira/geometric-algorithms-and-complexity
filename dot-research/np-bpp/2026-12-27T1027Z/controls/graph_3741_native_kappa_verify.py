import json,collections,itertools,hashlib

def echelon(vs):
 B={}
 for v in vs:
  while v:
   k=v.bit_length()-1
   if k in B:v^=B[k]
   else:B[k]=v;break
 return B
rank=lambda vs:len(echelon(vs))
def check(A,rhs,ev,rows):
 n=len(rows);K=[int(x,16) for x in ev['basis']];x0=int(ev['x0'],16);assert rank(A)==ev['rank'] and rank(K)==len(K)==n-rank(A);assert all(not((r&v).bit_count()&1) for r in A for v in K);assert all(((r&x0).bit_count()&1)==(rhs>>i&1) for i,r in enumerate(A));sol=[];hist=collections.Counter()
 for T in itertools.product((0,1),repeat=len(K)):
  x=x0
  for t,v in zip(T,K):
   if t:x^=v
  ct=[sum(x>>i&1 for i in r) for r in rows];assert all(c in (1,3) for c in ct);d=ct.count(3);hist[(x.bit_count(),d)]+=1
  if d==0:sol.append(x)
 assert len(sol)==ev['exact'] and rank([x^sol[0] for x in sol])==ev['exact_hull_dim'];assert sorted((w,d,c) for (w,d),c in hist.items())==[tuple(t) for t in ev['hist']]
 return x0,K,sol

def mi(U,V):
 n=len(U);I=set();tr=0
 def ind(W,J):return rank(W[j] for j in J)==len(J)
 while True:
  outside=sorted(set(range(n))-I);src=[v for v in outside if ind(U,I|{v})];sink={v for v in outside if ind(V,I|{v})};par={v:-1 for v in src};q=list(src);end=None
  for v in q:
   if v in sink:end=v;break
   if v in I:adj=[u for u in outside if ind(U,(I-{v})|{u})]
   else:adj=[u for u in sorted(I) if ind(V,(I-{u})|{v})]
   for u in adj:
    if u not in par:par[u]=v;q.append(u)
  if end is None:break
  v=end
  while v!=-1:
   if v in I:I.remove(v)
   else:I.add(v)
   v=par[v]
  assert ind(U,I) and ind(V,I);tr+=1
 return len(I),tr

def checkcut(A,K,n,edges,S,rec):
 L=echelon([sum(((r&v&S).bit_count()%2)<<j for j,v in enumerate(K)) for r in A]);lam=len(L);f=[sum(((v>>i)&1)<<j for j,v in enumerate(K)) for i in range(n)]
 def red(v):
  for j in sorted(L,reverse=True):
   if v>>j&1:v^=L[j]
  return v
 U=[];V=[]
 for a,b in edges:
  if (S>>a&1)==(S>>b&1):continue
  if not(S>>a&1):a,b=b,a
  U.append(red(f[a]));V.append(red(f[b]))
 nu,tr=mi(U,V);assert (lam,nu,lam+nu,len(U))==(rec['lambda_'],rec['nu'],rec['kappa'],rec['cross_edges']);return tr

out=[]
for o in json.load(open('graph_3741_native_kappa_families_result.json')):
 raw=json.load(open(o['raw_path']));assert hashlib.sha256(open(o['raw_path'],'rb').read()).hexdigest()==o['raw_sha'];R=raw['rows'];n=raw['n'];assert n==len(R) and len({tuple(sorted(r)) for r in R})==n;deg=collections.Counter(v for r in R for v in r);assert len(deg)==n and set(deg.values())=={3};E=collections.Counter(tuple(sorted(p)) for r in R for p in itertools.combinations(r,2));assert all(v==1 for v in E.values());adj=[set() for _ in range(n)]
 for a,b in E:adj[a].add(b);adj[b].add(a)
 q=[0];seen={0}
 for v in q:
  for w in adj[v]-seen:seen.add(w);q.append(w)
 assert len(seen)==n
 A=[sum(1<<v for v in r) for r in R];rhs=(1<<n)-1;x0,K,sol=check(A,rhs,o['evaluation'],R);name=o['name'];passes=tr=0
 if name in ('low','high'):
  for r in o['tree_records']:tr+=checkcut(A,K,n,E,int(r['mask'],16),r);passes+=1
 elif name=='gadget':
  c=o['pin_c'];assert all(not(x>>c&1) for x in sol);assert any(any((x0>>u&1)==(x0>>v&1) and all((z>>u&1)==(z>>v&1) for z in K) and (x0>>u&1)==(x0>>c&1) and all((z>>u&1)==(z>>c&1) for z in K) for u,v in itertools.combinations(row,2)) for row in R)
  S=(1<<9)-1;tr+=checkcut(A,K,n,E,S,o['raw_cut']);A1=A+[1<<c];_,K1,ss=check(A1,rhs,o['pinned'],R);assert set(ss)==set(sol);tr+=checkcut(A1,K1,n,E,S,o['pinned_cut']);passes=2
 else:
  c=o['pin_c_left'];d=o['pin_c_right'];assert all(not(x>>c&1) and not(x>>d&1) for x in sol);S=(1<<27)-1;tr+=checkcut(A,K,n,E,S,o['raw_cut']);A1=A+[(1<<c)|(1<<d)];_,K1,ss=check(A1,rhs,o['cross_eq'],R);assert set(ss)==set(sol);tr+=checkcut(A1,K1,n,E,S,o['cross_eq_cut']);A2=A+[1<<c,1<<d];_,K2,ss=check(A2,rhs,o['both_pin'],R);assert set(ss)==set(sol);tr+=checkcut(A2,K2,n,E,S,o['both_pin_cut']);passes=3
 ans=dict(name=name,n=n,raw_rank=rank(A),exact=len(sol),cut_checks=passes,matroid_intersection_augmentations=tr,verified=True);out.append(ans);print(ans)
json.dump(out,open('graph_3741_native_kappa_verify_result.json','w'),indent=1)
