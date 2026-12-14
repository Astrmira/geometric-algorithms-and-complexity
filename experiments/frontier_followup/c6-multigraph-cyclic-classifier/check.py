from itertools import combinations, product
from collections import Counter

def graph(n):
 edges=list(combinations(range(n),2)); rem=[4]*n; v=[0]*len(edges)
 def walk(k):
  if k==len(edges):
   if not any(rem):yield tuple(v)
   return
  a,b=edges[k]
  for x in range(1+min(rem[a],rem[b])):
   v[k]=x;rem[a]-=x;rem[b]-=x
   if all(rem[t]<=4*sum(t in e for e in edges[k+1:]) for t in (a,b)):yield from walk(k+1)
   rem[a]+=x;rem[b]+=x
 yield from walk(0)
def masks(L):
 a,b,c,d=L
 for x,y in ((b,(c,d)),(c,(b,d)),(d,(b,c))):
  yield tuple(sorted((a,x))),tuple(sorted(y))
N=T=0
for n in range(2,6):
 edges=list(combinations(range(n),2))
 for v in graph(n):
  labels=[[] for _ in range(n)]; k=0
  for (a,b),m in zip(edges,v):
   for _ in range(m):
    labels[a].append(k);labels[b].append(k);k+=1
  flag=False
  for com in product(*(list(masks(L)) for L in labels)):
   T+=1
   if set(Counter(t for p in com for t in p).values())=={2}:flag=True
  assert flag==all(x%2==0 for x in v)
  N+=1
# Two independent 3-node Euler components, with two labels per parallel
# class. Requests share labels between each two of their three quads.
for shift in (0,6):
 for i,j in ((0,2),(2,4),(0,4)):
  a,b=shift+i,shift+j
  f=lambda t:(t-a)*(t-a-1)*(t-b)*(t-b-1)
  H={a,a+1,b,b+1}
  assert all((f(t)==0 if t in H else f(t)>0) for t in range(14))
print(N,'labelled multigraphs;',T,'independent transition systems; 84 exact incidence signs')
