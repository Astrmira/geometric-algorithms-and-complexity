# Verified exact structural solver on a recovered finite Boolean latent CNF.
# Fails safely if expected local decomposition is absent; no hardcoded original labels.
import json,sys,itertools,collections,math,hashlib
D=json.load(open(sys.argv[1]));C=[tuple(c) for c in D['clauses']];n=D['stats']['latent_boolean_variables'];assert all(len(c)==len(set(map(abs,c)))==3 for c in C)
def sat(c,x):return any(bool(x[abs(l)])==(l>0) for l in c)
def save(status,**kwargs):
 out={'raw_sha256':D['raw_sha256'],'status':status,**kwargs};open(sys.argv[2],'w').write(json.dumps(out,indent=2)+'\n');print({k:v for k,v in out.items() if k not in ('pair_records','triple_records','clusters','joint_records','source_assignment','core_clauses')})
occ=collections.defaultdict(set)
for j,c in enumerate(C):
 for l in c:occ[abs(l)].add(j)
bins=collections.defaultdict(list)
for i in range(1,n+1):bins[tuple(sorted(occ[i]))].append(i)
pairs=[(k,vs) for k,vs in sorted(bins.items()) if len(vs)==2];private={v for _,vs in pairs for v in vs}
removed=set();pins={};pair_records=[]
for ix,(a,b) in pairs:
 if removed.intersection(ix):save('overlapping_pair_UNKNOWN');sys.exit()
 outside=sorted({abs(l) for j in ix for l in C[j] if abs(l) not in (a,b)})
 if len(outside)!=2 or private.intersection(outside):save('pair_boundary_UNKNOWN');sys.exit()
 table={}
 for z in itertools.product(range(2),repeat=2):
  good=[p for p in itertools.product(range(2),repeat=2) if all(sat(C[j],{a:p[0],b:p[1],**dict(zip(outside,z))}) for j in ix)]
  if good:table[z]=good
 fix=[(i,next(iter(table))[j]) for j,i in enumerate(outside) if table and all(x[j]==next(iter(table))[j] for x in table)]
 if len(fix)!=1 or len(table)!=2:save('nonunary_pair_UNKNOWN');sys.exit()
 u,v=fix[0]
 if u in pins and pins[u]!=v:save('exact_NO_inconsistent_units');sys.exit()
 pins[u]=v;removed.update(ix);pair_records.append({'owned_clause_ids':ix,'private':[a,b],'boundary':outside,'allowed':[{'boundary':k,'private_witnesses':p} for k,p in sorted(table.items())],'pin':[u,v]})
R=[tuple(l for l in c if abs(l) not in pins) for j,c in enumerate(C) if j not in removed and not any(abs(l) in pins and bool(pins[abs(l)])==(l>0) for l in c)]
if any(not c for c in R):save('exact_NO_empty_after_pin');sys.exit()
width1=collections.Counter(map(len,R));V1={abs(l) for c in R for l in c};binary_vars={abs(l) for c in R if len(c)==2 for l in c};pure3=[(j,c) for j,c in enumerate(R) if all(abs(l) not in binary_vars for l in c)]
G=collections.defaultdict(list)
for j,c in pure3:G[tuple(sorted(map(abs,c)))].append(j)
private3=set(v for vs in G for v in vs);ifsum=sum(len(vs) for vs in G)
if len(private3)!=ifsum:save('overlap_triple_groups_UNKNOWN');sys.exit()
triple_records=[];drop=set();partial={}
for vs,js in sorted(G.items()):
 if len(vs)!=3:save('triple_width_UNKNOWN');sys.exit()
 good=[z for z in itertools.product(range(2),repeat=3) if all(sat(R[j],dict(zip(vs,z))) for j in js)]
 ext=[(j,c) for j,c in enumerate(R) if j not in js and any(abs(l) in vs for l in c)]
 if len(ext)!=1:save('triple_boundary_UNKNOWN');sys.exit()
 j,c=ext[0];L=[l for l in c if abs(l) in vs]
 if len(L)!=1 or not good or not all(bool(z[vs.index(abs(L[0]))])!=(L[0]>0) for z in good):save('triple_literal_not_forced_false_UNKNOWN');sys.exit()
 partial.update(zip(vs,good[0]));drop.update(js);triple_records.append({'private':vs,'internal_clause_ids':js,'external_clause_id':j,'connector_literal':L[0],'local_allowed':good})
Q=[tuple(l for l in c if abs(l) not in partial) for j,c in enumerate(R) if j not in drop and not any(abs(l) in partial and bool(partial[abs(l)])==(l>0) for l in c)]
if any(not c for c in Q):save('exact_NO_empty_after_triple');sys.exit()
V2={abs(l) for c in Q for l in c};width2=collections.Counter(map(len,Q));adj=collections.defaultdict(set);bc=[(j,c) for j,c in enumerate(Q) if len(c)==2]
for j,c in bc:
 a,b=map(abs,c);adj[a].add(b);adj[b].add(a)
for v in V2:adj[v] # include isolated values
rem=set(adj);regs=[];clset=set()
while rem:
 w=[min(rem)];rem.remove(w[0])
 for i in w:
  for j in sorted(adj[i]):
   if j in rem:rem.remove(j);w.append(j)
 w=sorted(w);cs=[(j,c) for j,c in bc if abs(c[0]) in w];clset.update(j for j,c in cs)
 if len(w)>16:save('binary_component_cap_UNKNOWN');sys.exit()
 good=[p for p in itertools.product(range(2),repeat=len(w)) if all(sat(c,dict(zip(w,p))) for j,c in cs)]
 if not good:save('exact_NO_binary_component');sys.exit()
 regs.append({'variables':w,'binary_clause_ids':[j for j,c in cs],'allowed':good})
cross=[c for j,c in enumerate(Q) if j not in clset];joint_size=math.prod(len(r['allowed']) for r in regs)
if joint_size>2**18:save('joint_cap_UNKNOWN');sys.exit()
joint=[];sol=[]
for state in itertools.product(*(range(len(r['allowed'])) for r in regs)):
 x={v:b for r,k in zip(regs,state) for v,b in zip(r['variables'],r['allowed'][k])};bad=[j for j,c in enumerate(cross) if not sat(c,x)];joint.append({'slots':state,'bad_cross_clauses':bad})
 if not bad:sol.append(x)
res={'initial_vars':n,'initial_clauses':len(C),'pair_units':len(pins),'pair_removed_vars':len(private),'pair_removed_clauses':len(removed),'first_core_vars':len(V1),'first_core_width':dict(width1),'triple_removed_vars':len(partial),'triple_groups':len(triple_records),'final_core_vars':len(V2),'final_core_width':dict(width2),'binary_cluster_sizes':[len(r['variables']) for r in regs],'binary_cluster_states':[len(r['allowed']) for r in regs],'joint_trials':joint_size,'core_solutions':len(sol),'pair_records':pair_records,'triple_records':triple_records,'clusters':regs,'joint_records':joint,'core_clauses':Q}
if not sol:save('exact_NO',**res);sys.exit()
x={**sol[0],**pins,**partial}
for r in pair_records:
 z=tuple(x[i] for i in r['boundary']);w=next(a['private_witnesses'][0] for a in r['allowed'] if tuple(a['boundary'])==z);x.update(zip(r['private'],w))
for i in range(1,n+1):x.setdefault(i,0)
assert all(sat(c,x) for c in C)
save('exact_YES',**res,source_assignment=x)
