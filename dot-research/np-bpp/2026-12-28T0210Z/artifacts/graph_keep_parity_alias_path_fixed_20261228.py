import itertools,json
from collections import defaultdict
# Fixed a=3, path 6 vertices, duplicated sheets
A=3;n=2*A;ne=n-1
half=[[(e,s) for s in (0,1)] for e in range(ne)]
labels=[f't{e}_{s}' for e in range(ne) for s in (0,1)]+['F','E']+[f'S3_{i}' for i in range(n)]
R=[[],[],[]];baseline={}
for part in (0,1):
 for s in (0,1):
  for v in range(part,n,2):
   r=[]
   if v>0:r.append(f't{v-1}_{s}')
   if v<ne:r.append(f't{v}_{s}')
   root=0 if s==0 else ne
   if v==root:r.append('F'); sel='F'
   else:sel=f't{v-1}_{s}' if s==0 else f't{v}_{s}'
   if len(r)==1:r.append('E')
   i=len(R[part]);r.append(f'S3_{i}');R[part].append(r);baseline[(part,i)]=sel
for e in range(ne):R[2].append([f't{e}_0',f't{e}_1',f'S3_{e}'])
R[2].append(['F','E',f'S3_{ne}']);rows=sum(R,[])
assert len(rows)==len(labels)==6*A and all(len(set(r))==3 for r in rows)
assert len(set(tuple(sorted(r)) for r in rows))==len(rows)
assert all(sum(t in r for r in P)==1 for P in R for t in labels)
assert all(sel in R[p][i] for (p,i),sel in baseline.items())
assert all(sum(t==sel for sel in baseline.values())==(2 if t=='F' else 1 if t.startswith('t') else 0) for t in labels)
assert all(sum(t.startswith('S3_') for t in r)==1 for r in rows)
forms=[];weights=[1+r%5 for r in range(2*n)]
for row in rows[:2*n]:
 mask=0;b=1
 for t in row:
  if t=='F':b^=1
  elif t.startswith('t'):
   e,s=map(int,t[1:].split('_'));mask^=1<<e;b^=s
 forms.append((mask,b))
groups=defaultdict(list)
for i,(mask,b) in enumerate(forms):groups[mask].append((i,b))
assert len(groups)==n and all(len(g)==2 for g in groups.values())
normal=sorted(groups);edges=[tuple(i for i,m in enumerate(normal) if m>>e&1) for e in range(ne)];assert all(len(ed)==2 for ed in edges)
adj=defaultdict(list)
for e,(u,v) in enumerate(edges):adj[u].append((v,e));adj[v].append((u,e))
def graphsolve(w):
 c=[[sum(w[i] for i,b in groups[m] if b^h) for h in (0,1)] for m in normal]
 h=[int(a[1]<a[0]) for a in c]
 if sum(h)%2:
  i=min(range(n),key=lambda i:c[i][1-h[i]]-c[i][h[i]]);h[i]^=1
 vals=[0]*ne
 def dfs(u,p):
  b=h[u]
  for v,e in adj[u]:
   if v!=p:vals[e]=dfs(v,u);b^=vals[e]
  return b
 assert dfs(0,-1)==0
 assert all((sum(vals[e] for v,e in adj[u])%2)==h[u] for u in range(n))
 return sum(c[i][h[i]] for i in range(n)),vals

def direct(z,w):
 p={t:(1 if t=='F' else 0) for t in labels}
 for e,s in itertools.product(range(ne),(0,1)):p[f't{e}_{s}']=z[e]^s
 counts=[sum(p[t] for t in row) for row in rows];assert counts[2*n:]==[1]*n and sum(p.values())==n
 assert all(c<=2 for c in counts)
 return sum(w[i] for i,c in enumerate(counts[:2*n]) if c%2==0),counts
out=[]
for w in ([1]*(2*n),weights):
 opt,z=graphsolve(w);ex=min(direct(bits,w)[0] for bits in itertools.product((0,1),repeat=ne));actual,cnt=direct(z,w);assert opt==ex==actual
 out.append(dict(weights=w,opt=opt,phase=z,physical_counts=cnt))
print(json.dumps(dict(rows=rows,baseline={str(k):v for k,v in baseline.items()},normal_classes=[groups[m] for m in normal],edges=edges,result=out),sort_keys=True,separators=(',',':')))
