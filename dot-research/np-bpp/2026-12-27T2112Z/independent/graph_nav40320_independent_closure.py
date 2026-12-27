#!/usr/bin/env python3
"""Independent raw-row projection and original-clause-trail proof verifier.
Inputs: raw rows JSON, decoded actual CNF artifact, proof JSON. Optional post-lattice chart JSON.
No source labels or target word. Chart necessity verified separately by saturation replay.
"""
import json,sys,itertools,hashlib
R=json.load(open(sys.argv[1]))['rows']; A=json.load(open(sys.argv[2]))['giant']; P=json.load(open(sys.argv[3]))
sha=lambda x:hashlib.sha256(json.dumps(x,separators=(',',':'),sort_keys=True).encode()).hexdigest()
norms=[int(s,16) for s in A['root_normals']]; assert len(norms)==len(set(norms))==243 and 0 not in norms
read={}
for v,i,b in A['physical_giant_readouts']:
 assert v not in read and 1<=i<=len(norms) and b in (0,1);read[v]=(i,b)
assert len(read)==11520
# Every row incident to a giant material is a giant row; no omitted physical row.
rows=[r for r,q in enumerate(R) if any(v in read for v in q)]
assert rows==A['physical_giant_rows']
const={};truth=0;bad=0;prov={};clauses=set();rowpatterns={}
for r in rows:
 q=R[r];known=[v for v in q if v in read];unknown=[v for v in q if v not in read]
 assert len(known) in (2,3)
 nx=0;ox=0
 for v in known:
  i,b=read[v];nx^=norms[i-1];ox^=b
 assert nx==0
 if unknown:
  assert len(unknown)==1
  v=unknown[0];b=1^ox
  assert const.setdefault(v,b)==b
 else:assert ox==1
 # Any exact physical target in verified affine chart must obey this row truth table,
 # even if the giant roots are relaxed to independent Boolean variables.
 ids=sorted({read[v][0] for v in known});badpat={}
 for z in itertools.product((0,1),repeat=len(ids)):
  truth+=1;a=dict(zip(ids,z))
  t=sum((a[read[v][0]]^read[v][1]) if v in read else const[v] for v in q)
  if t!=1:
   bad+=1;c=tuple(i if a[i]==0 else -i for i in ids);pat=sum(a[i]<<j for j,i in enumerate(ids))
   clauses.add(c);badpat[pat]=c
  else:
   # In parity chart, good rows have exactly one selected.
   assert t==1
 rowpatterns[r]=badpat
C=tuple(sorted(clauses,key=lambda c:(len(c),c)))
assert sha(C)==A['cnf_hash']
claimed=[]
for c,r,z in A['clauses_with_actual_provenance']:
 c=tuple(c);assert rowpatterns[r][z]==c;claimed.append(c)
assert tuple(claimed)==C
# Check optional chart recovered independently; accepted format norm/off arrays.
if len(sys.argv)>4:
 Q=json.load(open(sys.argv[4]));n=Q['norm'];o=Q['off'];assert len(n)==len(o)==len(R)
 n=[int(a,16) if isinstance(a,str) else a for a in n]
 for v,(i,b) in read.items():assert n[v]==norms[i-1] and o[v]==b
 for v,b in const.items():assert n[v]==0 and o[v]==b
 assert {v for v,a in enumerate(n) if a in set(norms)}==set(read)
# Original-clause assignment-trail verifier; no inherited residual-clause simplifier.
stats=dict(nodes=0,branches=0,conflicts=0,unit_steps=0,max_depth=0,unit_clause_scans=0,branch_clause_scans=0,conflict_clause_scans=0)
def status(c,a):
 un=[]
 for l in c:
  v=abs(l)
  if v not in a:un.append(l)
  elif a[v]==(l>0):return None
 return un
def verify(t,a,depth):
 assert isinstance(t,list) and isinstance(t[1],list);stats['nodes']+=1;stats['max_depth']=max(stats['max_depth'],depth)
 local=dict(a)
 for l in t[1]:
  assert l and 1<=abs(l)<=243 and abs(l) not in local
  witness=False
  for c in C:
   stats['unit_clause_scans']+=1
   if status(c,local)==[l]:witness=True;break
  assert witness
  local[abs(l)]=(l>0);stats['unit_steps']+=1
 if t[0]=='C':
  assert len(t)==2
  for c in C:
   stats['conflict_clause_scans']+=1
   if status(c,local)==[]:break
  else:raise AssertionError('unjustified conflict')
  stats['conflicts']+=1;return
 assert t[0]=='B' and len(t)==5
 l=t[2];assert l and 1<=abs(l)<=243 and abs(l) not in local
 occurs=False
 for c in C:
  stats['branch_clause_scans']+=1;u=status(c,local)
  assert u!=[]
  if u is not None and (l in u or -l in u):occurs=True
 assert occurs
 stats['branches']+=1
 for x,child in ((l,t[3]),(-l,t[4])):
  b=dict(local);b[abs(x)]=(x>0);verify(child,b,depth+1)
assert sha(P['proof'])==P['proof_hash'];verify(P['proof'],{},0)
assert stats['nodes']==P['verified_nodes']==133 and stats['branches']+1==stats['conflicts']
result=dict(N=len(R),giant_materials=len(read),giant_rows=len(rows),roots=len(norms),constants_adjacent=len(const),constant_zero=sum(v==0 for v in const.values()),constant_one=sum(v==1 for v in const.values()),truth_patterns=truth,bad_patterns=bad,unique_clauses=len(C),physical_provenance_verified=len(claimed),cnf_hash=A['cnf_hash'],tree_hash=P['proof_hash'],stats=stats,chart_necessity_separate=True,optional_post_chart_checked=len(sys.argv)>4,exact_no_only=True)
print(json.dumps(result,sort_keys=True,indent=2))
