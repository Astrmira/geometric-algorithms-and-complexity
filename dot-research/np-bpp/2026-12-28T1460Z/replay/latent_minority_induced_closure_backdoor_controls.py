# C7 clause-induced flip comparator: exact verified witness or UNKNOWN, not general SAT solver.
import json,sys,collections,itertools
D=json.load(open(sys.argv[1]));out=[]
for F in D['formulas']:
 C=F['clauses'];n=max(abs(l) for c in C for l in c);m=len(C);cnt=collections.Counter(l for c in C for l in c);minor={v:1 if cnt[v]<cnt[-v] else -1 for v in range(1,n+1)};Maj=[];Min=[];L=collections.defaultdict(set)
 for j,r in enumerate(C):
  a=[];b=[]
  for l in r:
   v=abs(l)
   if (1 if l>0 else -1)==minor[v]:b.append(v);L[v].add(j)
   else:a.append(v)
  Maj.append(a);Min.append(b)
 # maximal majority-autarky complement (known closure baseline)
 U=set();again=True
 while again:
  k=len(U)
  for j in range(m):
   if all(v in U for v in Maj[j]):U.update(Min[j])
  again=len(U)>k
 safe=set(range(1,n+1))-U;assert all(not any(abs(l) in safe for l in r) or any(abs(l) in safe and (1 if l>0 else -1)!=minor[abs(l)] for l in r) for r in C)
 def close(S):
  z=set(S);again=True
  while again:
   k=len(z)
   for j in range(m):
    if all(L[v]<=z for v in Maj[j]):z.add(j)
   again=len(z)>k
  return frozenset(z)
 root=close(set());isol=lambda Z:[j for j in Z if not any(L[v]<=Z for v in Min[j])];nodes=0;memo=set();best=None
 def solve(Z,cap):
  global nodes,best
  Z=close(Z);key=(Z,cap)
  if key in memo:return None
  memo.add(key);nodes+=1
  bad=isol(Z)
  if not bad:
   flip={v for v in range(1,n+1) if L[v]<=Z};x={v:int((minor[v]>0)==(v in flip)) for v in range(1,n+1)};assert all(any(bool(x[abs(l)])==(l>0) for l in r) for r in C);return {'covered_rows':len(Z),'flips':len(flip),'assignment':x}
  if cap==0:return None
  r=min(bad,key=lambda j:len(Min[j]));choices=sorted({next(iter(L[v]-Z)) for v in Min[r] if len(L[v]-Z)==1})
  for u in choices:
   a=solve(set(Z)|{u},cap-1)
   if a is not None:return a
  return None
 s=None;budget=None
 for k in range(9):
  s=solve(root,k)
  if s is not None:budget=k;break
 r={'seed':F['seed'],'majority_autarky_safe_variables':len(safe),'root_closed_rows':len(root),'root_isolated_rows':len(isol(root)),'nodes':nodes,'budget':budget,'status':'exact_SAT_induced_comparator' if s else 'UNKNOWN','witness':s};out.append(r);print({k:v for k,v in r.items() if k!='witness'})
open(sys.argv[2],'w').write(json.dumps({'scope':'fixed finite source-only induced flips / majority autarky closure; measured comparator only','records':out},indent=2)+'\n')
