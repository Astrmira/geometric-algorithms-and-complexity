import itertools,json,collections,hashlib
summary=[]
for code in (True,False):
 semantic=[];tag=[];nv=6
 if code:
  for bits in itertools.product((0,1),repeat=3):
   if sum(bits)%2:semantic.append(tuple((i,1-b) for i,b in enumerate(bits)));tag.append('xor')
 for a in range(3):
  for b in range(3,6):
   p=nv;nv+=1
   for v in (0,1):semantic.append(((a,1),(b,1),(p,v)));tag.append('binary')
 M=len(semantic);nclone=3*M;occ=[[] for _ in range(nv)];owner=[];rows=[]
 for i,row in enumerate(semantic):
  rr=[]
  for v,b in row:
   j=len(owner);owner.append(v);occ[v].append(j);rr.append((j,b))
  rows.append(tuple(rr))
 assert len(owner)==nclone
 n=nclone
 for L in occ:
  assert len(L)>=2
  for j,a in enumerate(L):
   b=L[(j+1)%len(L)];p=n;n+=1
   rows.extend([((a,0),(b,1),(p,0)),((a,0),(b,1),(p,1))])
 assert n==6*M and len(rows)==7*M
 count=collections.Counter(v for row in rows for v,b in row);spare=[]
 for v in range(n):
  for _ in range(5-count[v]):
   a=n+len(spare);b=a+1;spare.extend((a,b));rows.append(((v,0),(a,0),(b,0)))
 assert len(spare)==18*M;T=len(spare)//3;A,B,C=(spare[i*T:(i+1)*T] for i in range(3))
 for z in range(4):
  for i in range(T):rows.append(((A[i],0),(B[(i+z)%T],0),(C[(i+2*z)%T],0)))
 N=n+len(spare);assert N==24*M and len(rows)==40*M
 assert len({tuple(sorted(row)) for row in rows})==len(rows) and all(len({v for v,b in row})==3 for row in rows)
 count=collections.Counter(v for row in rows for v,b in row);assert len(count)==N and set(count.values())=={5}
 adj=[set() for _ in range(N)]
 for row in rows:
  vs={v for v,b in row}
  for v in vs:adj[v].update(vs-{v})
 seen={0};q=[0]
 for v in q:
  for w in adj[v]-seen:seen.add(w);q.append(w)
 assert len(seen)==N
 name='code' if code else 'no_affine';raw=f'graph_3740_actual_K33_{name}.json';json.dump(dict(n=N,rows=rows,semantic_rows=semantic,clone_semantic_owner=owner),open(raw,'w'));checks=0;ex=0;hist=collections.Counter();assigns=0
 for w in itertools.product((0,1),repeat=6):
  if code and sum(w[:3])%2:continue
  vals=list(w)+[0]*(nv-6);x=[vals[v] for v in owner]+[0]*(N-nclone);u=sum(not any(x[v]==b for v,b in row) for row in rows);expected=sum(not w[a] and not w[b] for a in range(3) for b in range(3,6));assert u==expected;checks+=len(rows);ex+=u==0;assigns+=1;hist[u]+=1
 assert ex==(4 if code else 15)
 ans=dict(name=name,semantic_proper_rows=M,physical_n=N,physical_rows=len(rows),semantic_affine_assignments=assigns,actual_row_checks=checks,exact_semantic_projections=ex,defect_hist=dict(hist),raw_path=raw,raw_sha256=hashlib.sha256(open(raw,'rb').read()).hexdigest());summary.append(ans);print(ans)
json.dump(summary,open('graph_3740_actual_K33_result.json','w'),indent=1)
