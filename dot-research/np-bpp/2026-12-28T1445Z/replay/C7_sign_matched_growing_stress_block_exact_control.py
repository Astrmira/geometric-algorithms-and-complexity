# C7 predeclared mathematical analytic construction, no raw physical source.
import itertools,collections,json,sys
A=lambda i:i+1;B=lambda i:i+7;C=lambda i:i+16
rows=[];weights=[]
def add(c,w):rows.append(c);weights.append(w)
add([A(0),A(1),A(2)],4);add([A(3),A(4),A(5)],4)
add([C(0),C(1),-B(0)],2)
for j in range(4):add([C(j+2),-B(2*j+1),-B(2*j+2)],2)
for r,(x,y) in enumerate([(B(0),B(1)),(B(2),B(3)),(B(4),B(5)),(B(6),B(7)),(B(8),C(0))]):add([x,y,-A(r%6)],1)
for i in range(9):r=5+i;add([B(i),-B((i+1)%9),-A(r%6)],1)
for i,c in enumerate([0,1,2,3,4,5,0,1,2]):r=14+i;add([B(i),-C(c),-A(r%6)],1)
add([C(1),-C(3),-A(5)],1)
for v,(u,w) in zip(range(2,6),[(0,4),(1,5),(2,5),(3,4)]):add([C(v),-C(u),-C(w)],1)
assert len(rows)==35 and collections.Counter(weights)=={1:28,2:5,4:2}
basis=[0,8,9,1,10,11,2,3,19,4,14,5,15,16,17,6,21,22,23,18,25];assert not set(basis)&{7,20,13,12}
def rank(rs,n,p=1000003):
 mat=[]
 for r in rs:
  v=[0]*n
  for l in r:v[abs(l)-1]=(1 if l>0 else -1)%p
  mat.append(v)
 k=0
 for j in range(n):
  a=next((i for i in range(k,len(mat)) if mat[i][j]),None)
  if a is None:continue
  mat[k],mat[a]=mat[a],mat[k];u=pow(mat[k][j],-1,p);mat[k]=[(x*u)%p for x in mat[k]]
  for i in range(k+1,len(mat)):
   if mat[i][j]:c=mat[i][j];mat[i]=[(x-c*y)%p for x,y in zip(mat[i],mat[k])]
  k+=1
  if k==len(mat):break
 return k
assert rank([rows[i] for i in basis],21)==21
out=[]
for t in [1,2,8]:
 V=21*t;R=[[((abs(l)+21*j) if l>0 else -(abs(l)+21*j)) for l in r] for j in range(t) for r in rows];w=weights*t
 for j in range(t-1):
  for a,b,sign,i,k in [(13,7,1,B(1),B(0)),(12,20,-1,B(1),B(0))]:
   l=sign*(i+21*j);q=sign*(k+21*(j+1));U=R[35*j+a];W=R[35*(j+1)+b];assert l in U and q in W;U[U.index(l)]=q;W[W.index(q)]=l
 assert all(len(set(map(abs,c)))==3 and any(l>0 for l in c) for c in R) and len({tuple(sorted(c)) for c in R})==len(R)
 cnt=collections.Counter(l for c in R for l in c);assert all(cnt[v]+cnt[-v]==5 for v in range(1,V+1));assert collections.Counter(min(cnt[v],cnt[-v]) for v in range(1,V+1))=={1:6*t,2:15*t}
 for j in range(t):
  z=collections.Counter()
  for a in range(35):
   for l in R[35*j+a]:z[abs(l)]+=w[35*j+a]*(1 if l>0 else -1)
  assert not any(z.values())
  for a in basis:assert all(21*j<abs(l)<=21*(j+1) for l in R[35*j+a])
  assert rank([[l-21*j if l>0 else l+21*j for l in R[35*j+a]] for a in basis],21)==21
 adj=collections.defaultdict(set);occ=collections.defaultdict(list);lit=collections.defaultdict(list)
 for j,c in enumerate(R):
  for l in c:adj[-j-1].add(abs(l));adj[abs(l)].add(-j-1);occ[abs(l)].append(j);lit[l].append(j)
 seen={1};stack=[1]
 for v in stack:
  for z in adj[v]:
   if z not in seen:seen.add(z);stack.append(z)
 assert len(seen)==V+len(R);twins=sum(k*(k-1)//2 for k in collections.Counter(tuple(v) for v in occ.values()).values());sup=collections.Counter(tuple(sorted(map(abs,c))) for c in R);assert twins==0 and max(sup.values())<4
 assert all(any(len(set(z))==3 for z in itertools.product(*(lit[-l] for l in c))) for c in R)
 out.append({'copies':t,'variables':V,'clauses':len(R),'split1_4':6*t,'split2_3':15*t,'exact_independent_basis_per_block':basis,'actual_disjoint_stress_count':t,'strict_or_weak_actual_clause_exclusion_lower_bound':t,'same_occurrence_twins':twins,'max_same_support':max(sup.values()),'universal_peel_stalled':True,'allpositive_SAT':True,'source_rows':R,'row_weights':w})
open(sys.argv[1],'w').write(json.dumps({'scope':'pure analytic sign-matched source control; no raw B2, method-specific geometric exclusion rank lower only','records':out},separators=(',',':'))+'\n');print([{k:v for k,v in a.items() if k not in ('source_rows','row_weights')} for a in out])
