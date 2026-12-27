import collections,json,sys,itertools,hashlib
def run(p,prior=None):
 C=json.load(open(p));R=[tuple(r) for r,w in C['residual_rows'] if set(r)<=set(C['high'])];F=collections.defaultdict(set)
 for i,r in enumerate(R):
  for v in r:F[v].add(i)
 J={v for v in F if len(F[v])>=3};L=set(F)-J;adj=[set() for r in R]
 for v in L:
  if len(F[v])==2:a,b=F[v];adj[a].add(b);adj[b].add(a)
 seen=set();regions=[];protected=set()
 for i,r in enumerate(R):
  if i in seen:continue
  S=[i];seen.add(i)
  for a in S:
   for b in sorted(adj[a]-seen):seen.add(b);S.append(b)
  B=sorted(set().union(*(set(R[a]) for a in S))&J)
  if not any(set(R[a])&L for a in S) or any(len(set(R[a])&J)>1 for a in S):protected.update(B);continue
  vs=sorted(v for v in L if F[v]<=set(S));table=set()
  for c in range(1<<len(vs)):
   sel=[v for i,v in enumerate(vs) if c>>i&1];U=set().union(*(F[v] for v in sel))
   if len(U)==sum(len(F[v]) for v in sel):table.add(frozenset(U))
  regions.append((S,B,table))
 P=J-protected;Z=set(P);rounds=[]
 def relation(S,B,tab,Z):
  own=sorted(Z.intersection(B));rest=sorted(set(B)-Z);feas=[]
  for code in range(1<<len(own)):
   pin={v for i,v in enumerate(own) if code>>i&1}
   for act in range(1<<len(rest)):
    sel=pin|{v for i,v in enumerate(rest) if act>>i&1};need=frozenset(i for i in S if not sel.intersection(R[i]))
    if need not in tab:break
   else:feas.append(code)
  return own,feas
 while True:
  restore=set();fail=0;tested=0;rels=[]
  for S,B,tab in regions:
   if not Z.intersection(B):continue
   tested+=1;own,feas=relation(S,B,tab,Z)
   if not feas:restore.update(own);fail+=1
   else:rels.append((own,feas))
  rounds.append(dict(tested=tested,failed=fail,restore=sorted(restore)))
  if not restore:break
  Z-=restore
 # Exact check relation is 2CNF by complete pair forbidden profiles.
 clauses=[];nonbij=0;hist=collections.Counter()
 for own,feas in rels:
  fs=set(feas);k=len(own);local=[]
  for i in range(k):
   for a in (0,1):
    if not any(w>>i&1==a for w in fs):local.append(((i,a),))
  for i,j in itertools.combinations(range(k),2):
   for a,b in itertools.product((0,1),repeat=2):
    if not any(w>>i&1==a and w>>j&1==b for w in fs):local.append(((i,a),(j,b)))
  good={w for w in range(1<<k) if all(any(w>>i&1!=a for i,a in c) for c in local)}
  ok=(good==fs);nonbij+=not ok;hist[(k,len(fs),ok)]+=1
  if ok:clauses.extend(tuple((own[i],a) for i,a in c) for c in local)
 # deterministic standard 2SAT feasibility via implication closure, one assignment by repeated test.
 V=sorted(Z);idx={v:i for i,v in enumerate(V)}
 def test(extra):
  n=len(V);A=[1<<i for i in range(2*n)]
  for c in clauses+[((v,1-b),) for v,b in extra.items()]:
   lits=[2*idx[v]+(1-a) for v,a in c] # literal desired value
   if len(lits)==1:a=b=lits[0]
   else:a,b=lits
   A[a^1]|=1<<b;A[b^1]|=1<<a
  for k in range(2*n):
   for i in range(2*n):
    if A[i]>>k&1:A[i]|=A[k]
  return all(not((A[2*i]>>(2*i+1)&1) and (A[2*i+1]>>(2*i)&1)) for i in range(n))
 pin={}
 if nonbij==0 and test({}):
  for v in V:
   pin[v]=0
   if not test(pin):pin[v]=1;assert test(pin)
  assert all(sum((pin[v]<<i) for i,v in enumerate(own)) in feas for own,feas in rels)
  status='certified'
 else:status='UNKNOWN'
 out=dict(name=C['name'],normalization_sha=hashlib.sha256(open(p,'rb').read()).hexdigest(),initial_pool=sorted(P),final_pool=sorted(Z),restoration=rounds,local_relations=[dict(labels=own,valid_masks=feas) for own,feas in rels],all_bijunctive=nonbij==0,status=status,defaults=sorted(pin.items()))
 if prior:
  old=json.load(open(prior));assert old['normalization_sha']==out['normalization_sha'];same=(set(old['final_pool'])==Z and all(b==0 for b in pin.values()) and len(pin)==len(Z))
  out.update(same_as_prior_zero=same,prior_result_sha=hashlib.sha256(open(prior,'rb').read()).hexdigest())
  if same:out.update(prior_verified_high_rank=old['new_high_rank'],prior_verified_exact=old['exact'],prior_physical_checks=old.get('physical_row_checks',0),prior_physical_W=old.get('physical_W'),prior_physical_D=old.get('physical_D'))
 print(json.dumps(out))
if __name__=='__main__':run(*sys.argv[1:])
