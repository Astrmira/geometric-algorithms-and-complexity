#!/usr/bin/env python3
"""Blind 48 local recirculation blocks with exposed terminal b_D and exact count constraints."""
import json,collections,sys,hashlib
X=json.load(open(sys.argv[1]));Z=json.load(open(sys.argv[2]));S=json.load(open(sys.argv[3]));R=json.load(open(sys.argv[4]))['rows']
zreg={z:i for i,r in enumerate(Z) for z in r['zero_ids']};C1={v:i for i,c in enumerate(X['graphs'][1]) for v in c['vertices']};C2={v:i for i,c in enumerate(X['graphs'][2]) for v in c['vertices']};T={s['H_component'] for g in S for s in g['segments']};tag={c:C2[u] for r,u,v,c in X['E2']}
G=collections.defaultdict(list)
for i,c in enumerate(X['graphs'][1]):
 if i not in T and len(c['vertices'])==len(c['rows']):G[tuple(sorted(set(tag[v] for v in c['vertices'])))].append(i)
assert len(G)==48 and all(len(k)==2 and sum(len(X['graphs'][1][h]['vertices']) for h in hs)==144 for k,hs in G.items())
gkeys=sorted(G);gmap={h:j for j,k in enumerate(gkeys) for h in G[k]}
B=collections.defaultdict(list);A=collections.defaultdict(list)
for r,u,v,b in X['E1']:B[b].append((C1[u],r));A[u].append((v,b,r));A[v].append((u,b,r))
isC={b:any(len(X['graphs'][1][c]['rows'])==72 for c,r in es) for b,es in B.items()}
for k,hs in G.items():
 for h in hs:
  for v in X['graphs'][1][h]['vertices']:
   assert sorted(isC[b] for u,b,r in A[v])==[False,True]
   assert all(tag[v]!=tag[u] for u,b,r in A[v])
J0=collections.Counter(v for r,u,w,b in X['E0'] for v in (u,w));links=collections.defaultdict(list)
for r,u,v,z in X['E0']:
 if J0[u]==1:
  cc,dd=(u,v) if isC[u] else (v,u);assert not isC[dd]
  h3=next(c for c,j in B[cc] if len(X['graphs'][1][c]['rows'])==72)
  hC=next(c for c,j in B[cc] if c!=h3);hD=next(c for c,j in B[dd] if c not in T)
  assert gmap[hC]==gmap[hD]
  links[zreg[z]].append((h3,gmap[hC],cc,dd,z,r))
blocks=[];allrows=set();allmat=set();bdreg={}
for i,es in sorted(links.items()):
 assert len(es)==72 and len(set((h,g) for h,g,*_ in es))==1
 h,g=es[0][:2];key=gkeys[g];hs=G[key];C=[cc for _,_,cc,dd,z,r in es];D=[dd for _,_,cc,dd,z,r in es]
 for b in D:bdreg[b]=i
 pairrows=[r for *_,r in es];twinrows=[r for x in Z[i]['E'] for u,v,r in x];hc=X['graphs'][1][h]['rows'];hn=[r for hh in hs for r in X['graphs'][1][hh]['rows']];jn=[r for j in key for r in X['graphs'][2][j]['rows']]
 rc=[r for r in hn if next(b for u,b,rr in A[R[r][0]] if rr==r) in C] if False else []
 # actual rows grouped by their boundary b label
 rc=[r for b in C for hh,r in B[b] if hh!=h];rd=[r for b in D for hh,r in B[b] if hh not in T]
 assert set(rc)|set(rd)==set(hn) and len(rc)==len(rd)==72
 rows=twinrows+pairrows+hc+hn+jn;assert len(rows)==len(set(rows))==576 and not set(rows)&allrows;allrows.update(rows)
 mat=collections.Counter(v for r in rows for v in R[r])
 assert len(mat)==600 and {v for v,d in mat.items() if d==2}==set(D) and all(d in (2,3) for d in mat.values()) and not set(mat)&allmat;allmat.update(mat)
 blocks.append(dict(region=i,zero_ids=Z[i]['zero_ids'],bC=C,bD=D,twin_rows=twinrows,pair_rows=pairrows,H_cubic_rows=hc,H_nonterminal_C_matching_rows=rc,H_nonterminal_D_matching_rows=rd,J_cubic_rows=jn,materials=sorted(mat),H_cubic_component=h,H_nonterminal_components=hs,J_pair_components=list(key)))
assert len(blocks)==48 and len(allrows)==27648 and len(allmat)==28800 and len(bdreg)==3456
# Every complement row incidence uses only outside labels except the one exposed bD port in terminal H edges.
terminal_H_edges=[(r,u,v,b) for r,u,v,b in X['E1'] if C1[u] in T]
assert len(terminal_H_edges)==3456 and set(b for r,u,v,b in terminal_H_edges)==set(bdreg)
rem=set(range(len(R)))-allrows
tmap={r:b for r,u,v,b in terminal_H_edges}
for r in rem:
 assert set(R[r])&allmat==({tmap[r]} if r in tmap else set())
res=dict(blocks=len(blocks),rows_per_block=576,materials_per_block=600,exposed_bD_per_block=72,all_blocks_material_row_disjoint=True,total_owned_rows=len(allrows),total_owned_materials=len(allmat),all_internal_degree3_exposed_degree2=True,external_occurrences_exposed=len(tmap),outside_rows=len(rem),two_nonterminal_perfect_matchings=True,J_tags_alternate=True,block_map_hash=hashlib.sha256(json.dumps(blocks,separators=(',',':'),sort_keys=True).encode()).hexdigest())
if '--output' in sys.argv:json.dump(blocks,open(sys.argv[sys.argv.index('--output')+1],'w'),separators=(',',':'))
print(json.dumps(res,sort_keys=True,indent=2))
