import collections,itertools,json,hashlib
BASE=[(i,3+(i+j)%3,6+(i+2*j)%3) for j in range(3) for i in range(3)]
def fresh(M):return [[9*k+v for v in row] for k in range(M) for row in BASE]
def swap(rows,k1,j1,i1,part1,k2,j2,i2,part2):
 r=9*k1+3*j1+i1;s=9*k2+3*j2+i2;u=rows[r][part1];v=rows[s][part2];assert u//9==k1 and v//9==k2;rows[r][part1],rows[s][part2]=v,u;return (r,s,u,v)
def low(m):
 R=fresh(m);links=[]
 for i in range(m-1):links.append(swap(R,i,0,1,0,i+1,0,0,0))
 return R,links

def high(m):
 R=fresh(m*m);links=[]
 for i in range(m):
  for j in range(m-1):links.append(swap(R,i*m+j,0,1,0,i*m+j+1,0,0,0))
 for j in range(m):
  for i in range(m-1):links.append(swap(R,i*m+j,1,1,1,(i+1)*m+j,1,0,1))
 return R,links

def gadget(k):
 R=fresh(3*k);links=[]
 for j in range(k):
  a=3*j;b=a+1;c=a+2
  links.append(swap(R,a,0,0,0,b,0,0,0));links.append(swap(R,a,1,1,1,b,1,1,1));links.append(swap(R,a,0,2,2,c,0,0,0));links.append(swap(R,b,1,2,2,c,1,1,1))
 if k==2:links.append(swap(R,2,2,0,2,5,2,0,2))
 return R,links

def basis(vs):
 B={}
 for x in vs:
  while x:
   j=x.bit_length()-1
   if j in B:x^=B[j]
   else:B[j]=x;break
 return list(B.values())
def rank(vs):return len(basis(vs))
def affine(A,b,n):
 # RREF with explicit augmented RHS, no supplied target.
 R=[r|(((b>>i)&1)<<n) for i,r in enumerate(A)];piv=[];k=0
 for j in range(n):
  i=next((i for i in range(k,len(R)) if R[i]>>j&1),None)
  if i is None:continue
  R[k],R[i]=R[i],R[k];v=R[k]
  for i in range(len(R)):
   if i!=k and R[i]>>j&1:R[i]^=v
  piv.append(j);k+=1
 assert all(r!=(1<<n) for r in R);x0=sum(((R[i]>>n)&1)<<j for i,j in enumerate(piv));K=[]
 for v in range(n):
  if v in piv:continue
  x=1<<v
  for i,j in enumerate(piv):
   if R[i]>>v&1:x|=1<<j
  K.append(x)
 assert all((r&x0).bit_count()%2==(b>>i&1) for i,r in enumerate(A));assert all(not(r&z).bit_count()%2 for r in A for z in K)
 return x0,K

def verify_rows(R):
 n=len(R);assert all(len(set(r))==3 and all(0<=v<n for v in r) for r in R);assert len({tuple(sorted(r)) for r in R})==n
 f=collections.Counter(v for r in R for v in r);assert len(f)==n and set(f.values())=={3}
 pair=collections.Counter(tuple(sorted((x,y))) for r in R for x,y in itertools.combinations(r,2));assert max(pair.values())==1
 adj=[set() for _ in range(n)]
 for a,b in pair:adj[a].add(b);adj[b].add(a)
 q=[0];seen={0}
 for v in q:
  for w in adj[v]-seen:seen.add(w);q.append(w)
 assert len(seen)==n
 return sorted(pair)

def evaluate(R,A,rhs,words=True):
 n=len(R);x0,K=affine(A,rhs,n);out=dict(n=n,rank=n-len(K),dim=len(K),x0=hex(x0),basis=[hex(v) for v in K]);norm=[sum(((z>>i)&1)<<j for j,z in enumerate(K)) for i in range(n)]
 if words:
  sol=[];hist=collections.Counter()
  for t in range(1<<len(K)):
   z=x0
   for j,v in enumerate(K):
    if t>>j&1:z^=v
   counts=[sum(z>>v&1 for v in r) for r in R];assert all(c in (1,3) for c in counts);w=z.bit_count();bad=sum(c==3 for c in counts);assert 3*w-n==2*bad
   hist[(w,bad)]+=1
   if not bad:assert w==n//3;sol.append(z)
  hull=rank([z^sol[0] for z in sol]) if sol else -1
  out.update(exact=len(sol),exact_hull_dim=hull,affine_words=1<<len(K),actual_row_checks=n*(1<<len(K)),hist=[(w,d,c) for (w,d),c in sorted(hist.items())],first_exact=hex(sol[0]) if sol else None)
 return out,norm,K,x0

def cut_kappa(A,K,norm,edges,S):
 n=len(norm);L=basis(sum(((row&v&S).bit_count()%2)<<i for i,v in enumerate(K)) for row in A);lam=len(L)
 # reduce projected normals modulo syndrome basis; actual edge rank-cover via exact small branch.
 B={v.bit_length()-1:v for v in L}
 def red(x):
  for j in sorted(B,reverse=True):
   if x>>j&1:x^=B[j]
  return x
 f=list(map(red,norm));E=[(a,b) for a,b in edges if (S>>a&1)!=(S>>b&1)];pairs=sorted({tuple(sorted((f[a],f[b]))) for a,b in E if f[a] and f[b]})
 def canon(vs):
  b={}
  for v in vs:
   for j in sorted(b,reverse=True):
    if v>>j&1:v^=b[j]
   if v:
    j=v.bit_length()-1
    for k in list(b):
     if b[k]>>j&1:b[k]^=v
    b[j]=v
  return tuple(b[j] for j in sorted(b,reverse=True))
 def inspan(x,W):
  for v in W:
   if x>>(v.bit_length()-1)&1:x^=v
  return x==0
 memo={}
 def go(W):
  if W in memo:return memo[W]
  e=next(((a,b) for a,b in pairs if not inspan(a,W) and not inspan(b,W)),None)
  if e is None:r=len(W)
  else:r=min(go(canon(W+(e[0],))),go(canon(W+(e[1],))))
  memo[W]=r;return r
 nu=go(())
 # raw bipartite crossing matching (actual edges), independent bound
 T={}
 def aug(a,adj,seen):
  for b in adj[a]:
   if b in seen:continue
   seen.add(b)
   if b not in T or aug(T[b],adj,seen):T[b]=a;return True
  return False
 adj=collections.defaultdict(list)
 for a,b in E:
  if not(S>>a&1):a,b=b,a
  adj[a].append(b)
 for a in adj:aug(a,adj,set())
 return dict(lambda_=lam,nu=nu,kappa=lam+nu,mu=len(T),cross_edges=len(E),rank_search_nodes=len(memo))

def cuts_tree(N,groups):
 Q=[]
 def rec(V):
  if not V:return
  S=sum(1<<v for group in V for v in group);Q.append(S)
  if len(V)>1:k=len(V)//2;rec(V[:k]);rec(V[k:])
  elif len(V[0])>1:
   a=V[0];k=len(a)//2;rec([a[:k]]);rec([a[k:]])
 rec(groups);assert all(v.bit_length()<=N for v in Q);return Q

out=[]
for name,build,sz in [('low',low,8),('high',high,4),('gadget',gadget,1),('double',gadget,2)]:
 R,links=build(sz);E=verify_rows(R);n=len(R);A=[sum(1<<v for v in r) for r in R];rhs=(1<<n)-1;ev,norm,K,x0=evaluate(R,A,rhs)
 assert ev['dim']==({'low':9,'high':8,'gadget':2,'double':4}[name]);assert ev['exact']==({'low':257,'high':31,'gadget':2,'double':4}[name]);assert ev['exact_hull_dim']==({'low':9,'high':8,'gadget':1,'double':2}[name])
 if name in ('low','high'):
  cuts=cuts_tree(n,[list(range(i,i+9)) for i in range(0,n,9)]);cs=[cut_kappa(A,K,norm,E,S) for S in cuts];extra=dict(tree_cuts=len(cuts),max_kappa=max(q['kappa'] for q in cs),max_lambda=max(q['lambda_'] for q in cs),max_mu=max(q['mu'] for q in cs),tree_records=[dict(mask=hex(S),**q) for S,q in zip(cuts,cs)])
 elif name=='gadget':
  # third semantic row physical A-part C and B-part D coincide in raw affine chart.
  c=18;d=21;assert norm[c]==norm[d] and ((x0>>c)&1)==((x0>>d)&1);assert all(z.bit_count()>=0 for z in K)
  S=(1<<9)-1;v0=cut_kappa(A,K,norm,E,S);A1=A+[1<<c];e1,n1,K1,z1=evaluate(R,A1,rhs);v1=cut_kappa(A1,K1,n1,E,S);assert e1['exact']==ev['exact'] and e1['dim']==1 and v0['kappa']==2 and v1['kappa']==1;extra=dict(pin_c=c,raw_cut=v0,pinned_cut=v1,pinned=e1)
 else:
  c=18;d=45;S=(1<<27)-1;v0=cut_kappa(A,K,norm,E,S);A1=A+[(1<<c)|(1<<d)];e1,n1,K1,z1=evaluate(R,A1,rhs);v1=cut_kappa(A1,K1,n1,E,S);A2=A+[1<<c,1<<d];e2,n2,K2,z2=evaluate(R,A2,rhs);v2=cut_kappa(A2,K2,n2,E,S);assert v0['kappa']==0 and v1['kappa']==1 and v2['kappa']==0;assert e1['exact']==e2['exact']==ev['exact'];extra=dict(pin_c_left=c,pin_c_right=d,raw_cut=v0,cross_eq_cut=v1,both_pin_cut=v2,cross_eq=e1,both_pin=e2)
 path=f'graph_3741_native_{name}_raw.json';json.dump(dict(n=n,rows=R,links=links),open(path,'w'));ans=dict(name=name,sz=sz,raw_path=path,raw_sha=hashlib.sha256(open(path,'rb').read()).hexdigest(),links=len(links),evaluation=ev,**extra);out.append(ans);print({k:v for k,v in ans.items() if k not in ('evaluation','tree_records','pinned','cross_eq','both_pin')},{k:ev[k] for k in ['n','rank','dim','exact','exact_hull_dim','affine_words','actual_row_checks']},flush=True)
json.dump(out,open('graph_3741_native_kappa_families_result.json','w'),indent=1)
