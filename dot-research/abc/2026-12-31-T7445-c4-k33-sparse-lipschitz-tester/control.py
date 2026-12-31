from itertools import combinations
import collections
from itertools import permutations,product
def nonstar(G):
 m=len(G)
 used=[]; old=set(); order=[]; left=set(G); oldnbrs=[]
 while left:
  v=max(left,key=lambda v:(len(set(G[v])&set(order)),len(G[v]),-v))
  oldnbrs.append([order.index(j) for j in G[v] if j in order]);order.append(v);left.remove(v)
 def visit(i,h,common):
  if i==m:return list(used) if not common else None
  for a,b in combinations(range(h+2),2):
   if b==h+1 and a!=h:continue
   e=(a,b)
   if e in old:continue
   if any(a not in used[j] and b not in used[j] for j in oldnbrs[i]):continue
   ncommon=common&set(e) if i else set(e)
   used.append(e);old.add(e)
   w=visit(i+1,max(h,b+1),ncommon)
   if w is not None:return w
   used.pop();old.remove(e)
  return None
 return visit(0,0,set())

def canonical(A):
 n=len(A);colors=[len(x) for x in A]
 while True:
  keys=[(colors[i],tuple(sorted(colors[j] for j in A[i]))) for i in range(n)]
  vals={k:i for i,k in enumerate(sorted(set(keys)))};C=[vals[k] for k in keys]
  if len(set(C))==len(set(colors)):break
  colors=C
 parts=[[i for i,c in enumerate(C) if c==z] for z in sorted(set(C))]
 best=None
 for blocks in product(*(list(permutations(p)) for p in parts)):
  order=sum(blocks,());score=0
  for j in range(n):
   for i in range(j):score=score*2+int(order[i] in A[order[j]])
  if best is None or score<best:best=score
 return best
def augment(graphs):
 out={}
 for A in graphs:
  n=len(A)
  for mask in range(1<<n):
   S={i for i in range(n) if mask>>i&1};B=[s|({n} if i in S else set()) for i,s in enumerate(A)]+[S]
   k=canonical(B)
   if k not in out:out[k]=B
 return list(out.values())
def bic(A):
 for p in range(len(A)):
  u=int(p==0);seen={u,p};q=[u]
  while q:
   for v in A[q.pop()]:
    if v not in seen:seen.add(v);q.append(v)
  if len(seen)!=len(A):return False
 return True
graphs=[[]]
for m in range(1,8):
 graphs=augment(graphs)
 if m<4:continue
 stats=collections.Counter();sol={}
 for A in graphs:
  if min(map(len,A))<3 or not bic(A):continue
  G={i:A[i] for i in range(m)}
  if nonstar(G) is None:
   edges=sum(map(len,A))//2;stats[edges]+=1;sol[edges]=A
 b=min(stats);print('graphs',m,len(graphs),'star tests by count',dict(sorted(stats.items())),'minimum',b,[(i,j) for i in range(m) for j in sol[b][i] if i<j],flush=True)

from fractions import Fraction as F
from collections import deque,Counter
def tile(m):
 n=4 if (m//2)%2==0 else 6
 if n==4:
  E=set(combinations(range(4),2));ports=deque(((0,1),(2,3)))
 else:
  E={(i,j) for i in range(3) for j in range(3,6)};ports=deque(((0,3),(1,4),(2,5)))
 while n+4<=m:
  a,b=ports.popleft();u,v,w,z=range(n,n+4)
  for i in (a,u,v):
   for j in (b,w,z):E.add(tuple(sorted((i,j))))
  ports.extend(((u,w),(v,z)));n+=4
 deg=Counter(i for e in E for i in e)
 if n<m:
  low=[i for i in range(n) if deg[i]==3];assert len(low)>=3
  E.update((i,n) for i in low[:3]);n+=1
 assert n==m and len(E)==2*m-(2,1,3,2)[m%4]
 A=[set() for i in range(m)]
 for i,j in E:A[i].add(j);A[j].add(i)
 assert min(map(len,A))>=3 and max(map(len,A))<=5 and bic(A)
 return E,A
def after_delete_diam(A):
 m=len(A);D=0
 for p in range(m):
  for v in range(m):
   if v==p:continue
   dist={v:0};todo=deque([v])
   while todo:
    u=todo.popleft()
    for j in A[u]:
     if j!=p and j not in dist:dist[j]=dist[u]+1;todo.append(j)
   assert len(dist)==m-1;D=max(D,max(dist.values()))
 return D
q=F(5,4);k=F(3,4);T=2*q;exact=0;edges=0;zeros=0;normtests=0
def cot(x,y):return (1+x*y)/(x-y)
for m in range(4,129):
 E,A=tile(m);edges+=len(E)
 if m>35:continue
 D=after_delete_diam(A)
 for h in ((1,0),(0,1),(F(3,5),F(4,5)),(-1,0)):
  c=q+k*h[0];b=k*h[1];x=[F(i-m//2) for i in range(m)];g=[c-q+b*X for X in x]
  M=max(map(abs,x));G=k*(1+M);gamma=k/(1+2*(M+1))
  v=[F(((19*i+31)%13)-6,10**9) for i in range(m)]
  h0=sum(a*d for a,d in zip(v,g))/sum(a*a for a in g)
  e=[v[i]-h0*g[i] for i in range(m)]
  assert sum(a*b for a,b in zip(e,g))==0
  y=[c*X-b+err for X,err in zip(x,e)];z=[T*X-Y for X,Y in zip(x,y)]
  assert all(y[i]<y[i+1] and z[i]<z[i+1] for i in range(m-1))
  U=F(0);eps=F(0);zeros+=sum(z0==0 for z0 in g)
  for i,j in E:
   w=x[i]-x[j];C=(y[i]-y[j])/w;B0=C*x[i]-y[i];R=(C-q)**2+B0**2-k*k
   u=g[j]*e[i]-g[i]*e[j]
   assert R==2*u/w+((e[i]-e[j])/w)**2+((x[j]*e[i]-x[i]*e[j])/w)**2
   assert cot(y[i],y[j])+cot(z[i],z[j])-T*cot(x[i],x[j])==T*R/(C*(T-C)*w)
   U=max(U,abs(u));eps=max(eps,abs(R));exact+=1
  E2=sum(u*u for u in e);D0=4*(1+M*M);S=1/gamma+G*D/gamma**2
  assert U<=M*(eps+D0*E2) and E2<=m*S*S*U*U
  normtests+=1
print('bounded-degree tiles',125,'prescribed edges',edges,'rational literal cotangent and tangent identities',exact,'exact tangent zeros',zeros,'orthogonal norm controls',normtests)
subsets=list(map(frozenset,combinations(range(6),2)));types=Counter()
for tri in combinations(subsets,3):
 if set.intersection(*map(set,tri)):continue
 outside=[h for h in subsets if h not in tri and all(h&z for z in tri)]
 assert len(outside)<=2;types[len(outside)]+=1
print('labeled nonstar triples/other common neighbor counts',sorted(types.items()))
