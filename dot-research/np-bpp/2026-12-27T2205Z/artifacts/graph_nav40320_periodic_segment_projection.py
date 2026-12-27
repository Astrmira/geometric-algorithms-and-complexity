#!/usr/bin/env python3
"""Actual H cycle periodic segments and 8-way J common cut projection; no source labels."""
import json,collections,sys
X=json.load(open(sys.argv[1]));R=json.load(open(sys.argv[2]))['rows'];TL={v for r in X['terminal'] for v in R[r]}
C3={v:i for i,c in enumerate(X['graphs'][3]) for v in c['vertices']};D=collections.defaultdict(list)
for r,u,v,b in X['E3']:D[b].append(C3[u])
C1={v:i for i,c in enumerate(X['graphs'][1]) for v in c['vertices']};col={v:0 for c in X['graphs'][1] for v in c['shore0']};col.update({v:1 for c in X['graphs'][1] for v in c['shore1']})
C2={v:i for i,c in enumerate(X['graphs'][2]) for v in c['vertices']};mods=collections.defaultdict(list);JG=collections.defaultdict(list);tag={}
for r,u,v,c in X['E2']:
 if len(X['graphs'][2][C2[u]]['vertices'])==2:
  d,e=(u,v) if u in TL else (v,u);t=D[d][0];mods[t].append((C1[c],c));tag[c]=('T',t)
 else:
  i=C2[u];JG[i].append((r,u,v,c));tag[c]=('J',i)
groups=collections.defaultdict(list)
for t,rows in mods.items():groups[tuple(sorted(set(h for h,c in rows)))].append(t)
A=collections.defaultdict(list)
for r,u,v,b in X['E1']:A[u].append((v,r,b));A[v].append((u,r,b))
res=[];segdata=[];total_edge_load=collections.Counter()
for g,(hs,ts) in enumerate(sorted(groups.items())):
 ref=('T',min(ts));Jg=sorted(i for i,E in JG.items() if set(C1[c] for r,u,v,c in E)&set(hs));assert len(Jg)==8
 expected=set(('T',t) for t in ts)|set(('J',i) for i in Jg);assert len(expected)==16
 segs=[];lookup={};signs=collections.defaultdict(set);cycles=[]
 for h in hs:
  vs=X['graphs'][1][h]['vertices'];assert all(len(A[v])==2 for v in vs)
  start=min(v for v in vs if tag[v]==ref);prev=None;cur=start;word=[];edge=[]
  while True:
   word.append(cur);opts=[z for z in A[cur] if z[0]!=prev];assert opts
   nxt,r,b=min(opts);edge.append((r,b));prev,cur=cur,nxt
   if cur==start:break
  assert len(word)==len(vs) and len(set(word))==len(vs) and len(word)%16==0
  cycles.append((h,len(word),[tag[v] for v in word[:16]]))
  for j in range(0,len(word),16):
   vv=word[j:j+16];assert tag[vv[0]]==ref and set(tag[v] for v in vv)==expected
   s=len(segs);ss=col[vv[0]]
   for v in vv:lookup[v]=s;signs[tag[v]].add(col[v]^ss)
   segs.append(dict(H_component=h,vertices=vv,internal_rows=[r for r,b in edge[j:j+15]],internal_b=[b for r,b in edge[j:j+15]]))
 assert len(segs)==72 and all(len(s)==1 for s in signs.values())
 # Every internal segment H row owned at most once; actual alignment comparison
 # uses paths from first vertex along segment and can charge at most15 per bad edge.
 for seg in segs:
  for j,r in enumerate(seg['internal_rows']):total_edge_load[r]+=15-j
 # Each J cubic comp gets exactly one label per segment, and fixed global orientation.
 # Its necessary parity-cut constraints on the common segment pattern.
 rows=[];provs=[]
 for i in Jg:
  E=JG[i];assert len(E)==72 and set(lookup[c] for r,u,v,c in E)==set(range(72))
  AA=collections.defaultdict(list)
  for r,u,v,c in E:AA[u].append((v,lookup[c],r));AA[v].append((u,lookup[c],r))
  path={min(AA):0};pr={min(AA):0};q=[min(AA)];tree=set()
  for u in q:
   for v,k,r in AA[u]:
    if v not in path:path[v]=path[u]^(1<<k);pr[v]=pr[u]^(1<<r);tree.add(r);q.append(v)
  for u in AA:
   for v,k,r in AA[u]:
    if u<v and r not in tree:rows.append(path[u]^path[v]^(1<<k));provs.append(pr[u]^pr[v]^(1<<r))
 piv={}
 for x in rows:
  while x:
   k=x.bit_length()-1
   if k in piv:x^=piv[k]
   else:piv[k]=x;break
 res.append(dict(group=g,cycles=len(hs),segments=len(segs),segment_length=16,terminal_modules=len(ts),J_modules=len(Jg),module_signs=[[list(k),next(iter(v))] for k,v in sorted(signs.items())],J_cycle_equations=len(rows),common_cut_rank=len(piv),common_cut_nullity=72-len(piv),each_J_one_label_per_segment=True,segment_module_tags_distinct=True))
 segdata.append(dict(group=g,segments=segs,reference_module=ref,terminal_modules=ts,J_modules=Jg))
assert max(total_edge_load.values())==15 and len(total_edge_load)==3*72*15
out=dict(groups=res,total_segments=sum(x['segments'] for x in res),segment_internal_rows=len(total_edge_load),max_all_module_alignment_path_load=max(total_edge_load.values()),proof_scope_actual_primitive_segment_path=True)
if '--output' in sys.argv:json.dump(segdata,open(sys.argv[sys.argv.index('--output')+1],'w'),separators=(',',':'))
print(json.dumps(out,sort_keys=True,indent=2))
