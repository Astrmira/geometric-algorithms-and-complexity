# Exact local SCC menu acquisition with cap. No inference about unknown components.
import json,sys,collections,itertools
sys.setrecursionlimit(100000)
out=[]
for f in json.load(open(sys.argv[1]))['formulas']:
 C=f['clauses'];n=max(abs(l)for c in C for l in c);cnt=collections.Counter(l for c in C for l in c);minor={i:1 if cnt[i]<cnt[-i] else -1 for i in range(1,n+1)}
 rules=[[]for _ in range(n)];G=[set()for _ in range(n)];H=[set()for _ in range(n)]
 for c in C:
  A=[abs(l)-1 for l in c if l*minor[abs(l)]<0];B=[abs(l)-1 for l in c if l*minor[abs(l)]>0]
  if len(B)==2:
   rules[A[0]].append(tuple(B));G[A[0]].update(B)
   for b in B:H[b].add(A[0])
 seen=set();order=[]
 def dfs(v,A,out):
  if v in seen:return
  seen.add(v)
  for u in A[v]:dfs(u,A,out)
  out.append(v)
 for v in range(n):dfs(v,G,order)
 seen=set();SCC=[]
 for v in reversed(order):
  if v not in seen:
   a=[];dfs(v,H,a);SCC.append(a)
 M=[None]*n;cap=200000;candidates=0;fails=0
 for comp in reversed(SCC):
  S=sorted(comp);Sm=sum(1<<v for v in S)
  # Build union of independent child bundles per selected internal subset; all subsets considered.
  if len(S)>12:
   fails+=1;continue
  bank=set()
  for sub in range(1,1<<len(S)):
   T={v for j,v in enumerate(S)if sub>>j&1};t=sum(1<<v for v in T);opts=[];bad=False
   for v in T:
    for b in rules[v]:
     if any(u in T for u in b):continue
     U=[u for u in b if u not in S]
     if any(M[u] is None for u in U):bad=True;break
     A=set(m for u in U for m in M[u])
     if not A:bad=True;break
     opts.append(A)
    if bad:break
   if bad:
    # if all external children are impossible internal, subset truly infeasible;
    # unresolved downstream menus, however, invalidate complete acquisition for whole SCC.
    if any(M[u] is None for v in T for b in rules[v] if not any(u in T for u in b) for u in b if u not in S):
     bank=None;break
    continue
   prod=1
   for A in opts:prod*=len(A)
   if prod>cap or len(bank)+prod>cap:bank=None;break
   candidates+=prod
   for combo in itertools.product(*opts):
    z=t
    for a in combo:z|=a
    bank.add(z)
  if bank is None:fails+=1;continue
  for v in S:
   opts=sorted((a for a in bank if a>>v&1),key=lambda z:(z.bit_count(),z));res=[]
   for z in opts:
    if not any(z&m==m for m in res):res.append(z)
   assert res
   assert all(all(not(z>>w&1)or any(z>>u&1 for u in b)for w,bs in enumerate(rules)for b in bs)for z in res)
   M[v]=res
 # Small reach independent exhaustive check
 tested=0
 for i,opts in enumerate(M):
  if opts is None:continue
  seen=set();desc=[];dfs(i,G,desc);R=sorted(set(desc)-{i})
  if len(R)>12:continue
  bank=[]
  for k in range(len(R)+1):
   for sub in itertools.combinations(R,k):
    mask=(1<<i)|sum(1<<j for j in sub)
    if any(mask&m==m for m in bank):continue
    if all(not(mask>>w&1)or any(mask>>u&1 for u in b)for w,bs in enumerate(rules)for b in bs):bank.append(mask)
  assert set(opts)==set(bank);tested+=1
 r={'seed':f['seed'],'N':n,'max_SCC_size':max(map(len,SCC)),'SCC_histogram':dict(collections.Counter(map(len,SCC))),'unresolved_SCCs':fails,'exact_menu_variables':sum(m is not None for m in M),'distinct_bundle_count':len(set(z for m in M if m for z in m)),'max_menu':max((len(m)for m in M if m),default=0),'total_menus':sum(len(m)for m in M if m),'generated_candidate_count':candidates,'independent_small_reach_checks':tested}
 out.append(r);print(r,flush=True)
open(sys.argv[2],'w').write(json.dumps({'scope':'exact complete SCC-local menus when all downstream banks complete and cap not exceeded; independent small-reach replay; no universal small SCC/bank','records':out},indent=2)+'\n')
