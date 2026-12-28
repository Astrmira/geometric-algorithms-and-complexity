# Target-safe conflict-pin branch on actual residual false literal, recompute dual-Horn
# envelope and valid bundles after each pin. Finite ordinary source control only.
import json,sys,collections
out=[]
for f in json.load(open(sys.argv[1]))['formulas']:
 C=f['clauses'];n=max(abs(l)for c in C for l in c);cnt=collections.Counter(l for c in C for l in c);minor={i:1 if cnt[i]<cnt[-i] else -1 for i in range(1,n+1)}
 T=[(set(abs(l)-1 for l in c if l*minor[abs(l)]<0),set(abs(l)-1 for l in c if l*minor[abs(l)]>0)) for c in C]
 rules=[[]for _ in range(n)]
 for a,b in T:
  if len(b)==2:rules[next(iter(a))].append(b)
 roots=[b for a,b in T if not a];allv=set(range(n))
 valid=lambda S:all(v not in S or b&S for v,rs in enumerate(rules)for b in rs)
 def envelope(F):
  U=allv-set(F)
  while True:
   k=len(U);U={v for v in U if all(b&U for b in rules[v])}
   if len(U)==k:return U
 def bundle(i,U):
  # start from selected seed and recursively pick one child per actual obligation
  S={i};todo=[i]
  while todo:
   v=todo.pop()
   for b in rules[v]:
    if b&S:continue
    w=min(b&U,key=lambda u:(len(rules[u]),u))
    S.add(w);todo.append(w)
  assert valid(S)and S<=U
  return S
 def incumbent(P,F):
  U=envelope(F)
  if not P<=U or any(not b&U for b in roots):return None
  S=set()
  for i in sorted(P):S|=bundle(i,U)
  for b in roots:
   if S&b:continue
   choices=[bundle(i,U)for i in sorted(b&U)]
   S|=min(choices,key=lambda s:(len(s),tuple(sorted(s))))
  assert valid(S)and P<=S and not S&F and all(b&S for b in roots)
  bad=[k for k,(a,b)in enumerate(T)if a<=S and not b&S]
  return S,bad
 nodes=0;closed=0;best=n+1;bestS=None;bestdepth=None;memo=set()
 def solve(P,F,left,depth):
  global nodes,closed,best,bestS,bestdepth
  key=(frozenset(P),frozenset(F),left)
  if key in memo:return None
  memo.add(key);nodes+=1
  u=incumbent(P,F)
  if u is None:closed+=1;return None
  S,bad=u
  if len(bad)<best:best=len(bad);bestS=S;bestdepth=depth
  if not bad:return S,depth
  if not left:return None
  a,b=T[bad[0]]
  # Choose a true literal of violated residual row. All branches target-safe.
  for i,p in [(v,1)for v in sorted(b)]+[(v,0)for v in sorted(a)]:
   if (p and i in F)or(not p and i in P):continue
   if p:sol=solve(P|{i},F,left-1,depth+1)
   else:sol=solve(P,F|{i},left-1,depth+1)
   if sol is not None:return sol
  return None
 u=incumbent(set(),set());initial=None if u is None else len(u[1])
 # Single deterministic max-depth 16, node cap not used. Stop after first verified SAT.
 ans=solve(set(),set(),16,0)
 S=ans[0]if ans else bestS
 if S is not None:
  x=[int((minor[i+1]>0)==(i in S))for i in range(n)]
  assert sum(not any(bool(x[abs(l)-1])==(l>0)for l in c)for c in C)==best
 else:x=None
 r={'seed':f['seed'],'N':n,'initial_unsat':initial,'best_unsat':best if S is not None else None,'status':'exact_SAT'if ans else 'UNKNOWN_capped','nodes':nodes,'closed_dual_horn_infeasible':closed,'depth':ans[1]if ans else bestdepth,'assignment':x}
 out.append(r);print({k:v for k,v in r.items()if k!='assignment'},flush=True)
open(sys.argv[2],'w').write(json.dumps({'scope':'ordinary actual source conflict-pin exact comparator with depth16; branch cap failure UNKNOWN','records':out},indent=2)+'\n')
