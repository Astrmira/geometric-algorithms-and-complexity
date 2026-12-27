import itertools,random,json,collections,hashlib

def basis(vs):
 d={}
 for v in vs:
  while v:
   i=v.bit_length()-1
   if i in d:v^=d[i]
   else:d[i]=v;break
 return list(d.values())
def rank(vs):return len(basis(vs))
def syndrome(A,x):return sum(((r&x).bit_count()%2)<<j for j,r in enumerate(A))
def grank(mat):
 mat=[r.copy() for r in mat];n=len(mat);m=len(mat[0]) if n else 0;h=0
 for j in range(m):
  i=next((i for i in range(h,n) if mat[i][j]),None)
  if i is None:continue
  mat[h],mat[i]=mat[i],mat[h];a=inv[mat[h][j]];mat[h]=[mul[a][v] for v in mat[h]]
  for i in range(h+1,n):
   a=mat[i][j]
   if a:mat[i]=[u^mul[a][v] for u,v in zip(mat[i],mat[h])]
  h+=1
  if h==n:break
 return h
def mm(a,b):
 z=0
 for _ in range(8):
  if b&1:z^=a
  b>>=1;a=((a<<1)^ (0x11b if a&128 else 0))&255
 return z
mul=[[mm(a,b) for b in range(256)] for a in range(256)];inv=[0]+[next(b for b in range(1,256) if mul[a][b]==1) for a in range(1,256)]
rng=random.Random(3740);cases=[]
def add(name,n,A,x0,E,b=None):cases.append((name,n,A,syndrome(A,x0) if b is None else b,E))
add('single-free',1,[],0,[]);add('single-fixed',1,[1],1,[]);add('zero-dim',4,[1,2,4,8,0,1],11,[(0,1),(2,3),(0,3)]);add('all-equal',4,[3,6,12],15,[(0,1),(2,3)]);add('no-affine-K33',6,[],0,[(i,j) for i in range(3) for j in range(3,6)]);add('code-K33',6,[7],0,[(i,j) for i in range(3) for j in range(3,6)]);add('affine-shift-K33',6,[7],1,[(i,j) for i in range(3) for j in range(3,6)]);add('redundant-shift',5,[7,7,0,24],9,[(0,1),(0,4),(1,3),(2,4)]);add('inconsistent-zero',3,[0],0,[(0,1)],1)
for n in range(3,7):
 for i in range(4):
  A=[rng.randrange(1<<n) for _ in range(rng.randrange(n+3))];E=[e for e in itertools.combinations(range(n),2) if rng.randrange(2)];add(f'random-{n}-{i}',n,A,rng.randrange(1<<n),E)
out=[]
for name,n,A,b,E in cases:
 words=[x for x in range(1<<n) if syndrome(A,x)==b]
 if not words:
  assert name=='inconsistent-zero';out.append(dict(name=name,n=n,inconsistent=True));continue
 K=basis(x^words[0] for x in words);d=len(K);assert len(words)==1<<d;orth=basis(A);assert len(orth)==n-d
 f=[sum(((v>>i)&1)<<j for j,v in enumerate(K)) for i in range(n)];assert rank(f)==d
 cols=[sum(((r>>i)&1)<<j for j,r in enumerate(A)) for i in range(n)];Ra=rank(cols);allmask=(1<<n)-1;kap=[];cuts=cover_checks=part_checks=state_checks=0
 for S in range(1<<n):
  T=allmask^S;Is=[i for i in range(n) if S>>i&1];It=[i for i in range(n) if T>>i&1];US=[f[i] for i in Is];UT=[f[i] for i in It];L=basis(sum((((r&v&S).bit_count())%2)<<j for j,v in enumerate(K)) for r in A);lam=len(L)
  assert rank(US+L)==rank(US) and rank(UT+L)==rank(UT);assert lam==rank(US)+rank(UT)-d==rank([cols[i] for i in Is])+rank([cols[i] for i in It])-Ra
  edges=[(i,j) if S>>i&1 else (j,i) for i,j in E if ((S>>i)&1)!=((S>>j)&1)];kmin=n+1;guess=None
  for C in range(1<<n):
   if not all(C>>i&1 or C>>j&1 for i,j in edges):continue
   U=[f[i] for i in range(n) if C>>i&1];rs=rank(L+[f[i] for i in Is if C>>i&1])-lam;rt=rank(L+[f[i] for i in It if C>>i&1])-lam;rr=rank(L+U)-lam
   assert rr==rs+rt
   states={(x&C,syndrome(A,x&S)) for x in words};assert len(states)==1<<(lam+rr);cover_checks+=1;state_checks+=len(words)
   if rr<kmin:kmin=rr;guess=C
  assert guess is not None
  best=0;dual=n+1
  for X in range(1<<len(edges)):
   l=[f[i] for j,(i,t) in enumerate(edges) if X>>j&1];rr=[f[t] for j,(i,t) in enumerate(edges) if X>>j&1];rrc=[f[t] for j,(i,t) in enumerate(edges) if not(X>>j&1)];rl=rank(L+l)-lam;rt=rank(L+rr)-lam;rc=rank(L+rrc)-lam
   dual=min(dual,rl+rc)
   if rl==rt==X.bit_count():best=max(best,rl)
   part_checks+=1
  assert kmin==best==dual;kap.append(lam+kmin);cuts+=1
 for S in range(1<<n):
  assert kap[S]==kap[allmask^S]
  for T in range(1<<n):assert kap[S]+kap[T]>=kap[S&T]+kap[S|T]
 # Independent finite-field evaluations of grouped projection rank; fixed five draws, generic rank proof separate.
 mx=[-1]*(1<<n);eval_low=0
 for j in range(5):
  G=[[0]*n for _ in range(n)]
  for a,c in E:G[a][c]=G[c][a]=rng.randrange(1,256)
  M=[]
  for v in K:
   y=[__import__('functools').reduce(lambda a,b:a^b,(G[i][j] for j in range(n) if v>>j&1),0) for i in range(n)];M.append([v>>i&1 for i in range(n)]+y)
  for v in orth:M.append([0]*n+[v>>i&1 for i in range(n)])
  assert grank(M)==n
  for S in range(1<<n):
   I=[i for i in range(n) if S>>i&1];C=I+[n+i for i in I];r=grank([[v[i] for i in C] for v in M]);assert r<=len(I)+kap[S];mx[S]=max(mx[S],r)
   if r<len(I)+kap[S]:eval_low+=1
 unattained=sum(mx[S]!=S.bit_count()+kap[S] for S in range(1<<n))
 out.append(dict(name=name,n=n,rank_A=Ra,dim_K=d,affine_words=len(words),cuts=cuts,cover_checks=cover_checks,state_word_checks=state_checks,edge_partition_checks=part_checks,submodular_checks=1<<(2*n),finite_field_evaluations=5,lower_than_generic_evaluations=eval_low,unattained_cuts_after_fixed_five=unattained,max_kappa=max(kap)));print(out[-1],flush=True)
json.dump(out,open('graph_3740_affine_rank_cover_connectivity_verify_result.json','w'),indent=1)
