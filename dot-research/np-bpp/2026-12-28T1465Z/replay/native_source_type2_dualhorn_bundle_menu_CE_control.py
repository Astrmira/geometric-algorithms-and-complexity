# Source-only fixed control: actual ordinary formulas, not a universal SAT algorithm.
import sys,json,collections,itertools,math
data=json.load(open(sys.argv[1]));out=[]
for f in data['formulas']:
 C=f['clauses'];N=max(abs(l) for c in C for l in c)
 cnt=collections.Counter(l for c in C for l in c)
 minor={i:1 if cnt[i]<cnt[-i] else -1 for i in range(1,N+1)}
 assert all(1<=cnt[minor[i]*i]<=2 and cnt[i]+cnt[-i]==5 for i in minor)
 T=[(frozenset(abs(l)-1 for l in c if l*minor[abs(l)]<0),frozenset(abs(l)-1 for l in c if l*minor[abs(l)]>0)) for c in C]
 rules=[(next(iter(a)),tuple(sorted(b))) for a,b in T if len(b)==2];R=[set() for i in range(N)]
 for v,b in rules:R[v].update(b)
 Reach=[]
 for i in range(N):
  reach={i};stack=[i]
  while stack:
   v=stack.pop()
   for u in R[v]-reach:reach.add(u);stack.append(u)
  Reach.append(reach)
 forced=[{i} for i in range(N)]
 for j in range(N):
  bad={j}
  while True:
   a=len(bad);bad.update(v for v,b in rules if set(b)<=bad)
   if len(bad)==a:break
  for i in bad:forced[i].add(j)
 valid=lambda s:all(v not in s or any(u in s for u in b) for v,b in rules)
 good=[valid(s) for s in forced]
 M=[];fallback=0
 for i,S in enumerate(Reach):
  if good[i]:M.append([sum(1<<j for j in forced[i])]);continue
  if len(S)>18:M.append([sum(1<<j for j in S)]);fallback+=1;continue
  # enumerate by cardinality, keeping inclusion-minimal valid models
  rem=sorted(S-{i});opts=[]
  for k in range(len(rem)+1):
   for sub in itertools.combinations(rem,k):
    s=set(sub)|{i};mask=sum(1<<j for j in s)
    if any(mask&o==o for o in opts):continue
    if valid(s):opts.append(mask)
  assert opts;M.append(opts)
 roots=[b for a,b in T if not a];opts=[sorted(set(o for i in b for o in M[i])) for b in roots];res=[(a,b) for a,b in T if len(b)<=1]
 terms=[]
 for a,b in res:
  terms.extend(((-1)**k,sum(1<<i for i in b|frozenset(J))) for k in range(len(a)+1) for J in itertools.combinations(a,k))
 # Group repeated IE masks across actual owners. Count expected bad rows exactly using common denominator.
 tc=collections.Counter()
 for sign,mask in terms:tc[mask]+=sign
 tc={m:s for m,s in tc.items() if s}
 masks=list(tc);coef=[tc[m] for m in masks]
 avoid=[[sum((o&m)==0 for o in q) for m in masks] for q in opts]
 def expected_num(sel):
  # exact integer numerator, denominator product of menu lengths for unfixed roots
  den=math.prod(len(q) for i,q in enumerate(opts) if i not in sel)
  num=0
  for j,m in enumerate(masks):
   if any(o&m for o in sel.values()):continue
   num+=coef[j]*math.prod(a[j] for i,a in enumerate(avoid) if i not in sel)
  return num,den
 initial=expected_num({});selected={}
 for i,q in enumerate(opts):
  selected[i]=min(q,key=lambda o:expected_num({**selected,i:o})[0])
 U=0
 for o in selected.values():U|=o
 flips={i for i in range(N) if U>>i&1};assert valid(flips)
 bad=[j for j,(a,b) in enumerate(T) if a<=flips and not b&flips]
 final=expected_num(selected);assert final==(len(bad),1)
 assert len(bad)*initial[1]<=initial[0]
 x=[int((minor[i+1]>0)==(i in flips)) for i in range(N)];assert len(bad)==sum(not any(bool(x[abs(l)-1])==(l>0) for l in c) for c in C)
 r={'seed':f['seed'],'N':N,'type_counts':[sum(len(b)==k for a,b in T) for k in range(4)],'max_reach':max(map(len,Reach)),'unique_minimal_bundles':sum(good),'fallback_full_reach':fallback,'max_menu':max(map(len,M)),'max_root_menu':max(map(len,opts),default=0),'initial_expectation_num':initial[0],'initial_expectation_den':initial[1],'actual_unsat':len(bad),'flips':len(flips),'assignment':x}
 out.append(r);print({k:v for k,v in r.items() if k!='assignment'},flush=True)
open(sys.argv[2],'w').write(json.dumps({'scope':'fixed source-only exact conditional expectation with verified bundle menus; fallback uses just full reachable bundle if >18; no distribution or worst-case claim','records':out},indent=2)+'\n')
