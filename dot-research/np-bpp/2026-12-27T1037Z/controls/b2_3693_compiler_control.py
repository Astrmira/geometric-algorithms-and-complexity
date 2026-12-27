import itertools,random,json,collections
R=random.Random(3693)
def comps(n, clauses):
 adj=[set() for _ in range(n)]
 for row in clauses:
  ids=[v for v,s in row]
  for v in ids:adj[v].update(ids)
 seen=set();out=[]
 for v in range(n):
  if v in seen:continue
  stack=[v];seen.add(v);part=[]
  while stack:
   u=stack.pop();part.append(u)
   for j in adj[u]-seen:seen.add(j);stack.append(j)
  out.append(part)
 return out
def compile(n, original):
 parts=comps(n,original);clauses=list(original)
 for a,b in zip(parts,parts[1:]):
  clauses.append([(a[0],1),(b[0],1),(n,1)]);n+=1
 rows=[];labels=[];owners=[];forces=[];occ=collections.defaultdict(list);clinfo=[]
 def new():labels.append(len(labels));return labels[-1]
 def add(r,owner):rows.append(tuple(r));owners.append(owner);return len(rows)-1
 def zero(v):
  z,p,r,s,t=[new() for _ in range(5)]
  add((p,r,z),('v',v));add((p,r,s),('v',v));add((z,s,t),('v',v));forces.append((z,p,r,s,t));return z
 for ci,c in enumerate(clauses):
  ss=[]
  for v,bit in c:
   a,b,h,s=new(),new(),new(),new()
   z=zero(v);add((a,b,z),('v',v))
   add((h,b if bit else a,s),('c',ci));ss.append((v,bit,a,b,h,s));occ[v].append((a,b))
  add(tuple(q[4] for q in ss),('c',ci));clinfo.append(ss)
 for v,g in occ.items():
  for (a,b),(a2,b2) in zip(g,g[1:]+g[:1]):
   z=zero(v);add((a,b2,z),('v',v))
 V=len(labels);T=len(rows);assert V==42*len(clauses) and T==28*len(clauses)
 deg=collections.Counter(i for row in rows for i in row);assert max(deg.values())<=3
 out=[tuple(i+copy*V for i in row) for copy in range(3) for row in rows];padding=[];nv=3*V
 for i in range(V):
  for _ in range(3-deg[i]):
   a,b=nv,nv+1;nv+=2;padding.append((i,a,b))
   out.extend((i+copy*V,a,b) for copy in range(3))
 assert nv==len(out)==210*len(clauses)
 assert len({tuple(sorted(r)) for r in out})==len(out) and all(len(set(r))==3 for r in out)
 assert set(collections.Counter(i for r in out for i in r).values())=={3}
 assert len(comps(nv,[[ (i,1) for i in r] for r in out]))==1
 return dict(n=n,original=original,clauses=clauses,N=nv,V=V,T=T,raw=out,partial=rows,owners=owners,forces=forces,occ=dict(occ),clinfo=clinfo,padding=padding)
def extend(C,source):
 n,N,V=C['n'],C['N'],C['V'];x=[0]*V;src=list(source)+[1]*(n-len(source))
 for v,group in C['occ'].items():
  for a,b in group:x[a]=src[v];x[b]=1-src[v]
 for z,p,r,s,t in C['forces']:x[z]=0;x[p]=1;x[r]=0;x[s]=0;x[t]=1
 for info in C['clinfo']:
  choice=next((j for j,(v,b,*_) in enumerate(info) if src[v]==b),0)
  for j,(v,b,a,bar,h,s) in enumerate(info):x[h]=int(j==choice);x[s]=max(0,int(src[v]==b)-x[h])
 X=x*3+[0]*(N-3*V)
 for i,a,b in C['padding']:X[a]=1-x[i];X[b]=0
 return X
def check(C,X):
 V,T=C['V'],C['T'];orig=C['original'];N=C['N'];raw=C['raw']
 B=sum(sum(X[i] for i in r)!=1 for r in raw); total=0
 for copy in range(3):
  xx=X[copy*V:(copy+1)*V];bad=[own for r,own in zip(C['partial'],C['owners']) if sum(xx[i] for i in r)!=1]
  bdv={i for typ,i in bad if typ=='v'};bdc={i for typ,i in bad if typ=='c'}
  assign={v:xx[g[0][0]] for v,g in C['occ'].items()}
  unsat=[ci for ci,row in enumerate(orig) if not any(assign[v]==b for v,b in row)]
  assert all(ci in bdc or any(v in bdv for v,b in orig[ci]) for ci in unsat)
  assert len(unsat)<=5*len(bad);total+=len(bad)
 assert B>=total
 q=[0]*4
 for r in raw:q[sum(X[i] for i in r)]+=1
 if sum(X)<=N//3:assert 3*(q[0]+q[2])>=2*B
 return B
cases=[];checks=0
for n in (3,6,9,12):
 for j in range(5):
  orig=[]
  if j==0:
   for start in range(0,n,3):
    for _ in range(5):orig.append([(v,R.randrange(2)) for v in range(start,start+3)])
  else:
   for _ in range(5):
    p=R.sample(range(n),n)
    for start in range(0,n,3):orig.append([(v,R.randrange(2)) for v in p[start:start+3]])
  C=compile(n,orig);sat=0;num=0;bads=0
  words=list(itertools.product((0,1),repeat=n));words=words if n<=9 else R.sample(words,300)
  for a in words:
   X=extend(C,a);u=sum(not any(a[v]==b for v,b in r) for r in orig);B=check(C,X);assert B==3*u;num+=1;sat+=int(u==0)
   if R.random()<.08:
    for p in R.sample(range(C['N']),R.randrange(1,9)):X[p]^=1
    check(C,X);bads+=1
  for _ in range(8):
   X=[0]*C['N']
   for k in R.sample(range(C['N']),C['N']//3):X[k]=1
   check(C,X);bads+=1
  cases.append(dict(n=n,m=len(orig),mprime=len(C['clauses']),N=C['N'],original=orig,assignments=num,sat=sat,arbitrary_checks=bads));checks+=num+bads
print(json.dumps(dict(cases=len(cases),checks=checks,source_assignments=sum(c['assignments'] for c in cases),source_sat=sum(c['sat'] for c in cases),arbitrary_checks=sum(c['arbitrary_checks'] for c in cases),bridged=sum(c['mprime']>c['m'] for c in cases),maxN=max(c['N'] for c in cases),data=cases),indent=1))
