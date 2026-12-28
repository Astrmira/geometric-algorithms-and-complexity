# Independent GF2 local-Cech certificate acquisition for measured latent residual core.
# Only connected balanced generator subsets up to fixed k; failure UNKNOWN, never SAT.
import json,sys,collections,itertools,time
D=json.load(open(sys.argv[1]));C=[tuple(c) for c in D['core_clauses']];m=len(C);K=int(sys.argv[3]);vars=sorted(set(abs(l) for c in C for l in c));vi={v:i for i,v in enumerate(vars)}
neg=[];pos=[];adj=[]
for c in C:
 p=sum(1<<vi[abs(l)] for l in c if l>0);q=sum(1<<vi[abs(l)] for l in c if l<0);pos.append(p);neg.append(q)
for j in range(m):adj.append(sum(1<<i for i in range(m) if i!=j and (pos[i]|neg[i])&(pos[j]|neg[j])))
def iterbits(x):
 while x:
  b=x&-x;x^=b;yield b.bit_length()-1
def masks(S):
 p=q=0
 for j in iterbits(S):p|=pos[j];q|=neg[j]
 return p,q
# Exact balanced-root closure + balanced unions only (opposite-sign adjacency).
P=[0]*len(vars);N=[0]*len(vars)
for j,(p,q) in enumerate(zip(pos,neg)):
 for v in iterbits(p):P[v]|=1<<j
 for v in iterbits(q):N[v]|=1<<j
opp=[]
for j,(p,q) in enumerate(zip(pos,neg)):
 a=0
 for v in iterbits(p):a|=N[v]
 for v in iterbits(q):a|=P[v]
 opp.append(a)
closures=set();visited=set();stack=[1<<i for i in range(m)];capped=False
while stack:
 S=stack.pop()
 if S in visited:continue
 visited.add(S);p,q=masks(S)
 if p==q:closures.add(S);continue
 if S.bit_count()>=K or (p|q).bit_count()>K-1:continue
 choices=[]
 for v in iterbits(p^q):choices.append((N[v] if p>>v&1 else P[v])&~S)
 ch=min(choices,key=lambda x:x.bit_count())
 for j in iterbits(ch):stack.append(S|(1<<j))
 if len(visited)>3_000_000:capped=True;break
print('root closures',len(closures),'visited',len(visited),'cap',capped,flush=True)
# Every balanced connected target of size<=K, <=K-1 vars is a connected union of rooted closures.
Z=set(closures);queue=collections.deque(sorted(closures));bc=sorted(closures);cladj={S:0 for S in bc}
for S in bc:
 a=0
 for j in iterbits(S):a|=opp[j]
 cladj[S]=a|S
while queue and not capped:
 S=queue.popleft()
 for T in bc:
  if not(S&cladj[T]):continue
  U=S|T
  if U in Z or U.bit_count()>K:continue
  p,q=masks(U);assert p==q
  if p.bit_count()>K-1:continue
  Z.add(U);queue.append(U)
  if len(Z)>1_000_000:capped=True;break
counts=[];gens=[]
for k in range(1,K+1):
 W=[S for S in Z if S.bit_count()==k];g=[S for S in W if k-masks(S)[0].bit_count()==1];gens.extend(sorted(g));counts.append({'size':k,'balanced_connected_subsets':len(W),'balanced_deficiency1':len(g)})
print('balanced closure census',counts,flush=True)
out={'raw_sha256':D['raw_sha256'],'generators':[list(iterbits(S)) for S in gens],'counts':counts,'closure_visits':len(visited)};open(sys.argv[2],'w').write(json.dumps(out,indent=2)+'\n');print('complete bank',len(gens))
