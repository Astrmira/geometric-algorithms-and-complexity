# Independent explicit deletion-path/face expansion for recorded tiny 3-mode topology witness.
import json,sys,itertools,collections
D=json.load(open(sys.argv[1]));R=json.load(open(sys.argv[2]));C=D['core_clauses'];n=3;assert R['status']=='exact_UNSAT_topological_cycle';assert D['raw_sha256']==R['raw_sha256']
# Vertex states: -1 empty,id0 false,id1 true. Falsifying signs are 0 for positive,1 for negative.
def allowed(Q):
 a=[{0,1} for _ in range(n)]
 for j in Q:
  for l in C[j]:a[abs(l)-1]&={0 if l>0 else 1}
 return a
def balanced(Q):
 a=allowed(Q);return all(len(t)!=1 for t in a)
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
def xor(c,k):c[k]^=1
allbd=collections.Counter();facets=collections.Counter()
for rec in R['cycle']:
 S=tuple(rec['clauses']);assert balanced(S);assert len(S)-sum(not a for a in allowed(S))==1
 bd=collections.Counter();fa=collections.Counter()
 def visit(Q,w):
  if len(Q)==1:
   if -1 not in w:xor(fa,w)
   return
  for j in Q:
   T=tuple(k for k in Q if k!=j);a=allowed(T)
   if balanced(T) and len(T)-sum(not g for g in a)==0:
    if all((x==-1 if not g else x==1) for g,x in zip(a,w)):xor(bd,T)
   for ww in H(T,w):visit(T,ww)
 visit(S,(-1,)*n)
 assert {k for k,v in bd.items() if v}==set(map(tuple,rec['boundary']));assert fa[(0,0,0)]==rec['facet_zero_eval']
 for k,v in bd.items():allbd[k]^=v
 for k,v in fa.items():facets[k]^=v
assert not any(allbd.values()) and all(facets[x]==1 for x in itertools.product((0,1),repeat=n))
assert all(any(all(bool(x[abs(l)-1])!=(l>0) for l in c) for c in C) for x in itertools.product((0,1),repeat=n))
print(json.dumps({'cycle_generators':len(R['cycle']),'boundary_zero':True,'full_oriented_mod2_facets':8,'exact_UNSAT_on_3mode_derived_core':True}))
