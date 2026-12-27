#!/usr/bin/env python3
"""Blind actual layered count graph ownership and quotient GF3 affine consistency."""
import json,collections,sys,hashlib
R=json.load(open(sys.argv[1]))['rows'];raw=open(sys.argv[1],'rb').read();a=json.load(open(sys.argv[2]))['read'];X=json.load(open(sys.argv[3]));N=len(R)
def sha(x):return hashlib.sha256(json.dumps(x,separators=(',',':'),sort_keys=True).encode()).hexdigest()
def graph(edges):
 A=collections.defaultdict(list)
 for r,u,v,b in edges:A[u].append((v,b,r));A[v].append((u,b,r))
 comp={};color={};data=[]
 for u in sorted(A):
  if u in comp:continue
  q=[u];ci=len(data);comp[u]=ci;color[u]=0
  for v in q:
   for w,b,r in A[v]:
    if w not in comp:comp[w]=ci;color[w]=1-color[v];q.append(w)
    else:assert color[w]!=color[v] and comp[w]==ci
  rr=sorted({r for v in q for w,b,r in A[v]})
  data.append(dict(vertices=sorted(q),rows=rr,shore0=sorted(v for v in q if color[v]==0),shore1=sorted(v for v in q if color[v]==1)))
 return A,comp,data
def hist(xs):return dict(sorted(collections.Counter(xs).items()))
Z={v for v,(k,o) in enumerate(a) if k<0};assert len(Z)==3456 and all(a[v][1]==1 for v in Z)
E0=[];rest=[]
for r,row in enumerate(R):
 z=[v for v in row if v in Z]
 if z:
  assert len(z)==1;b=z[0];u,v=[v for v in row if v!=b];E0.append((r,u,v,b))
 else:rest.append(r)
A0,C0,G0=graph(E0);D0={v:len(t) for v,t in A0.items()}
B={v for v,d in D0.items() if d==1};assert len(B)==6912 and set(D0.values())=={1,3}
twins=[e for e in E0 if D0[e[1]]==3];pairs=[e for e in E0 if D0[e[1]]==1]
assert all(D0[u]==D0[v] for r,u,v,b in E0)
Zown=collections.defaultdict(list)
for r,u,v,z in E0:Zown[z].append((r,u,v))
assert all(sorted(D0[u] for r,u,v in es)==[1,3,3] for es in Zown.values())
E1=[];rest1=[]
for r in rest:
 row=R[r];q=[v for v in row if v in B]
 if q:
  assert len(q)==1;b=q[0];u,v=[v for v in row if v!=b];E1.append((r,u,v,b))
 else:rest1.append(r)
A1,C1,G1=graph(E1);D1={v:len(t) for v,t in A1.items()};Bown=collections.defaultdict(list)
for r,u,v,b in E1:Bown[b].append((r,u,v))
assert set(Bown)==B and all(len(es)==2 and C1[es[0][1]]!=C1[es[1][1]] for es in Bown.values())
bt={b:tuple(sorted(D1[u] for r,u,v in es)) for b,es in Bown.items()};assert all(D1[u]==D1[v] for r,u,v,b in E1)
assert all(sorted([bt[u],bt[v]])==[(2,2),(2,3)] for r,u,v,z in pairs)
C={v for v,d in D1.items() if d==2};E2=[];rest2=[]
for r in rest1:
 row=R[r];q=[v for v in row if v in C]
 if q:
  assert len(q)==1;b=q[0];u,v=[v for v in row if v!=b];E2.append((r,u,v,b))
 else:rest2.append(r)
assert len(set(b for r,u,v,b in E2))==len(E2)==len(C)
A2,C2,G2=graph(E2);D2={v:len(t) for v,t in A2.items()};D={v for v,d in D2.items() if d==1};assert set(D2.values())=={1,3}
E3=[];term=[]
for r in rest2:
 row=R[r];q=[v for v in row if v in D]
 if len(q)==1:
  b=q[0];u,v=[v for v in row if v!=b];E3.append((r,u,v,b))
 else:assert len(q)==3;term.append(r)
A3,C3,G3=graph(E3);assert all(len(t)==3 for t in A3.values())
Down=collections.defaultdict(list)
for r,u,v,b in E3:Down[b].append((r,u,v))
term_labels=[v for r in term for v in R[r]]
assert len(term_labels)==len(set(term_labels))==1728
TL=set(term_labels);assert all(sum(v in TL for v in (u,w))==1 for r,u,w,b in E2 if D2[u]==1);assert set(Down)==D and all(len(es)==(1 if b in TL else 2) for b,es in Down.items())
Kpairs=collections.Counter();KT=collections.defaultdict(list)
for b,es in Down.items():
 if len(es)==2:
  u,v=(C3[e[1]] for e in es);assert u!=v;Kpairs[tuple(sorted((u,v)))]+=1
 else:KT[C3[es[0][1]]].append(b)
assert len(Kpairs)==24 and set(Kpairs.values())=={72} and len({c for p in Kpairs for c in p})==48
assert len(KT)==24 and all(len(v)==72 for v in KT.values()) and not set(KT)&{c for p in Kpairs for c in p}
terminal_groups=collections.defaultdict(list)
for r in term:
 q=tuple(sorted(C3[Down[b][0][1]] for b in R[r]));assert len(set(q))==3;terminal_groups[q].append(r)
assert len(terminal_groups)==8 and all(len(rs)==72 for rs in terminal_groups.values()) and len({c for q in terminal_groups for c in q})==24
# Physical row ownership exhausts original matrix exactly once.
owned=[r for E in (E0,E1,E2,E3) for r,u,v,b in E]+term
assert len(owned)==len(set(owned))==N and set(owned)==set(range(N))
# Independent exact GF3 affine solution on verified quotient with raw repeated row checks.
piv={}
for row in X['quotient_rows']:
 d={v:1 for v in row};rhs=1
 while d:
  k=min(d);c=d[k]
  if k not in piv:
   inv=pow(c,-1,3);piv[k]=({j:z*inv%3 for j,z in d.items()},rhs*inv%3);break
  e,b=piv[k];rhs=(rhs-c*b)%3
  for j,z in e.items():
   v=(d.get(j,0)-c*z)%3
   if v:d[j]=v
   else:d.pop(j,None)
 else:assert rhs==0
y=[0]*1680
for k in sorted(piv,reverse=True):
 d,b=piv[k];y[k]=(b-sum(z*y[j] for j,z in d.items() if j!=k))%3
assert all(sum(y[v] for v in row)%3==1 for row in X['quotient_rows'])
z=[y[c] for c in X['material_types']];assert all(sum(z[v] for v in row)%3==1 for row in R)
def graphstats(G):return hist(f"{len(x['vertices'])},{len(x['rows'])}" for x in G)
res=dict(N=N,raw_sha256=hashlib.sha256(raw).hexdigest(),zero_labels=len(Z),layer0_rows=len(E0),layer0_pair_rows=len(pairs),layer0_twin_rows=len(twins),layer0_components=graphstats(G0),layer1_rows=len(E1),layer1_vertices=len(A1),layer1_components=graphstats(G1),layer1_b_owner_types=hist(str(v) for v in bt.values()),layer2_rows=len(E2),layer2_vertices=len(A2),layer2_components=graphstats(G2),layer3_rows=len(E3),layer3_vertices=len(A3),layer3_components=graphstats(G3),layer3_paired_component_groups=len(Kpairs),layer3_terminal_components=len(KT),terminal_rows=len(term),isolated_J_pairs_one_terminal_one_nonterminal=True,terminal_groups=[dict(component_ids=list(k),rows=len(v)) for k,v in sorted(terminal_groups.items())],row_ownership_complete=True,all_layer_graphs_bipartite=True,actual_G3_affine_quotient_rank=len(piv),actual_G3_affine_solution_count_by_residue=hist(z),all40320_G3_affine_rows_verified=True,layer_edges_hash=sha([E0,E1,E2,E3]),terminal_rows_hash=sha(term),no_source_labels=True)
if '--output' in sys.argv:
 json.dump(dict(E0=E0,E1=E1,E2=E2,E3=E3,terminal=term,graphs=[G0,G1,G2,G3],terminal_groups=[[list(k),v] for k,v in sorted(terminal_groups.items())]),open(sys.argv[sys.argv.index('--output')+1],'w'),separators=(',',':'))
print(json.dumps(res,sort_keys=True,indent=2))
