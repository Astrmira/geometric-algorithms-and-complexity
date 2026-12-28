# Independent literal deletion-path expansion on the selected 22 local generators only.
# All outside untouched variables factor as v0+v1; reference facet allzero sufficient by top-cycle theorem.
import json,sys,itertools,collections
D=json.load(open(sys.argv[1]));R=json.load(open(sys.argv[2]));C=D['core_clauses'];assert R['status']=='exact_UNSAT_topological_cycle' and D['raw_sha256']==R['raw_sha256'];allbd=collections.Counter();allf=0;paths=0
for rec in R['cycle']:
 S=tuple(rec['clauses']);V=sorted({abs(l) for j in S for l in C[j]});vi={v:i for i,v in enumerate(V)};n=len(V);cache={}
 def allowed(Q):
  if Q in cache:return cache[Q]
  a=[{0,1} for _ in V]
  for j in Q:
   for l in C[j]:a[vi[abs(l)]]&={0 if l>0 else 1}
  cache[Q]=a;return a
 def balanced(Q):return all(len(t)!=1 for t in allowed(Q))
 def H(Q,w):
  a=allowed(Q);out=[]
  for j in range(n):
   if w[j]!=-1 or not a[j]:continue
   pre=[[]]
   for i in range(j):
    if len(a[i])==2 and w[i]==1:pre=[p+[v] for p in pre for v in (0,1)]
    elif not a[i] and w[i]==-1:pre=[p+[-1] for p in pre]
    else:pre=[];break
   for p in pre:out.append(tuple(p+[min(a[j])]+list(w[j+1:])))
  return out
 assert balanced(S) and len(S)-sum(not a for a in allowed(S))==1
 bd=collections.Counter();f=0
 def visit(Q,w):
  global paths,f
  paths+=1
  if len(Q)==1:
   if w==(0,)*n:f^=1
   return
  for j in Q:
   T=tuple(k for k in Q if k!=j);a=allowed(T)
   if balanced(T) and len(T)-sum(not g for g in a)==0 and all((x==-1 if not g else x==1) for g,x in zip(a,w)):bd[T]^=1
   for ww in H(T,w):visit(T,ww)
 visit(S,(-1,)*n)
 assert {k for k,v in bd.items() if v}==set(map(tuple,rec['boundary'])) and f==rec['facet_zero_eval']
 for k,v in bd.items():allbd[k]^=v
 allf^=f
assert not any(allbd.values()) and allf==1
print(json.dumps({'cycle_generators':len(R['cycle']),'literal_deletion_path_chain_states':paths,'exact_boundary_zero':True,'reference_facet_coeff':allf,'source_core_vars':len(set(abs(l) for c in C for l in c)),'exact_UNSAT_via_top_cycle':True}))
