"""Exact dual GF(2) cycles, bridges, and repair-pair matchings on verified physical inverse triangulations."""
import sys,json,collections,itertools,hashlib,gzip,base64
from pathlib import Path
C=itertools.combinations
def comp(n, E):
 A=[set()for _ in range(n)]
 for u,v in E:A[u].add(v);A[v].add(u)
 U=set(range(n));O=[]
 while U:
  stack=[U.pop()];S=set(stack)
  while stack:
   a=stack.pop()
   for b in A[a]&U:U.remove(b);S.add(b);stack.append(b)
  O.append(S)
 return O
def rank(A):
 R={}
 for x in A:
  while x:
   i=x.bit_length()-1
   if i in R:x^=R[i]
   else:R[i]=x;break
 return len(R)
def local(row,oldhull):
 a=row['core'];hull=bool(row['boundary']);tet=sorted(set(map(tuple,row['new_deletion_cells']))|{tuple(sorted((a,*t)))for t in row['new_visible_hull_facets']});n=len(tet);Ve={i for J in tet for i in J};assert Ve==set(row['extreme'])
 F=collections.defaultdict(list);E=set()
 for j,T in enumerate(tet):
  for t in C(T,3):F[t].append(j)
  E.update(C(T,2))
 assert {len(v)for v in F.values()}<={1,2}
 FB={T for T,v in F.items()if len(v)==1};FI={T for T,v in F.items()if len(v)==2};EB={p for T in FB for p in C(T,2)};EI=sorted(E-EB);assert {i for T in FB for i in T}==Ve
 D=[tuple(F[T])for T in sorted(FI)];assert len(set(D))==len(D) and len(comp(n,D))==1
 FI=sorted(FI);st=collections.Counter()
 basis=[];cycles=[]
 for e in EI:
  II={i for i,T in enumerate(tet)if set(e)<=set(T)};js=[j for j,T in enumerate(FI)if set(e)<=set(T)];J=[D[j]for j in js];S=collections.Counter(k for z in J for k in z)
  assert II==set(S) and set(S.values())=={2}
  ix={x:j for j,x in enumerate(sorted(II))}
  assert len(comp(len(II),[(ix[i],ix[j])for i,j in J]))==1 and len(II)==len(J)>=3
  basis.append(sum(1<<j for j in js));cycles.append(II);st['dual_cycle_edges']+=len(js)
 assert rank(basis)==len(EI)==len(D)-n+1;st['independent_cycle_rank']+=len(EI)
 bridge=[j for j in range(len(D))if len(comp(n,D[:j]+D[j+1:]))>1]
 bridge2=[j for j,T in enumerate(FI)if not any(p in EI for p in C(T,2))];assert bridge==bridge2;st['graph_bridges']+=len(bridge)
 actualp={T for T in EI if a not in T};actualt={FI[j]for j in bridge if a not in FI[j]}
 assert actualp=={tuple(T)for T in row['repair_targets']if len(T)==2}
 assert actualt=={tuple(T)for T in row['repair_targets']if len(T)==3}
 m=len(actualp);t=len(actualt);v=row['v'];assert v==len(Ve)-hull
 h=sum(a in T for T in EB);j={next(i for i in e if i!=a)for e in EI if a in e}
 visible={i for T in row['new_visible_hull_facets']for i in T}
 assert j==visible-oldhull
 if hull:
  assert h>=3 and len(visible)==h+len(j)
  assert len(row['new_visible_hull_facets'])==h+2*len(j)-2
  assert len(row['new_deletion_cells'])==m+v-h-len(j)
 else:
  assert h==0 and not visible and not j
  assert len(row['new_deletion_cells'])==m+v-3
 st.update(dict(repaired_pairs=m,repaired_triples=t,extra_origin_cycles=len(j),old_hull_neighbors=h,actual_new_hull_facets=len(row['new_visible_hull_facets']),actual_new_full_cells=len(row['new_deletion_cells']),true_dual_graphs=1,dual_nodes=n,dual_edges=len(D)))
 # Bridge blocks: each nontrivial component has >=1 independent cycle.
 blocks=comp(n,[D[j]for j in range(len(D))if j not in bridge]);rank1=0
 for B in blocks:
  es=sum(u in B and v in B for u,v in D);rk=es-len(B)+1
  J=[i for i,z in enumerate(cycles)if z<=B];assert len(J)==rk
  if rk==1:
   assert cycles[J[0]]==B and all(set(EI[J[0]])<=set(tet[i])for i in B);rank1+=1
 st.update(dict(true_bridge_blocks=len(blocks),rank_one_pole_fans=rank1))
 # When every interior edge is mutually disjoint, their tetra stars form a cactus.
 matched=len({i for e in EI for i in e})==2*len(EI)
 if matched:
  I=[(i,j)for i,j in C(range(len(EI)),2)if cycles[i]&cycles[j]]
  assert all(len(cycles[i]&cycles[j])==1 for i,j in I)
  assert all(set(EI[i]+EI[j])==set(tet[next(iter(cycles[i]&cycles[j]))])for i,j in I)
  assert len(I)==len(EI)-len(comp(len(EI),I))
  assert all(not basis[i]&basis[j]for i,j in C(range(len(EI)),2))
  st.update(dict(matching_cactus_stocks=1,matching_repair_graphs_with_two_cycles=int(len(EI)>=2),matching_adjacencies=len(I),nontrivial_matching_adjacent=int(bool(I))))
 # General intersection graph cycles can overlap but dual cycle rank is always exact.
 st['nonmatching_dual_cycle_stocks']+=not matched
 return dict(a=a,v=v,h=h,j=sorted(j),interior_edges=EI,bridge_triangles=[FI[i]for i in bridge],stats=dict(st),matching=matched)
def audit(Q):
 stats=collections.Counter();O=[]
 for x in Q['stocks']:
  if x['d']!=3:continue
  old={r['core']for r in x['rows']if r['boundary']};L=[];S=collections.Counter()
  e=x['stats']['true_pairs'];tr=x['stats']['true_triples'];h=len(old);n=x['n']
  E3=0
  for row in x['rows']:
   z=local(row,old);S.update(z['stats']);L.append(z)
  # Sum exact deletion formula, and original tetrahedron Euler relationship.
  assert sum(r['v']for r in x['rows'])==2*e
  assert S['old_hull_neighbors']==6*h-12
  m=S['repaired_pairs'];assert tr==2*e-2*n-h+4+m
  assert S['actual_new_full_cells']==m+2*e-3*n-3*h+12-S['extra_origin_cycles']
  assert x['stats']['old_cells_surviving']==(n-4)*(e-n-h+3)
  assert x['stats']['ordinary_deletion_full_cells']==x['stats']['old_cells_surviving']+S['actual_new_full_cells']
  stats.update(S);O.append(dict(name=x['name'],stats=dict(S),rows=L));print(x['name'],dict(S),flush=True)
 return dict(total=dict(stats),stocks=O)
def main():
 Q=json.load(open(sys.argv[1]));R=audit(Q);s=json.dumps(R,sort_keys=True,separators=(',',':'))+'\n';print('TOTAL',R['total']);print('SIZE',len(s),'SHA',hashlib.sha256(s.encode()).hexdigest());print('GZ',base64.b64encode(gzip.compress(s.encode(),mtime=0)).decode())
if __name__=='__main__':main()
