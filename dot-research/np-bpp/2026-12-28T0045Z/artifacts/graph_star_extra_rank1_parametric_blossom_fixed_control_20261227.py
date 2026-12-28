from fractions import Fraction as F
from itertools import product
import json
# 0 root,1 u,2 v,3 w; two ordinary arcs 1->3->2; token vertices4,5; 3 absorbers.
K=2**40
edges=[];caps=[]
def add(u,v,c):
 edges.append((u,v));caps.append(c);return len(edges)-1
token=[(add(4,1,3),add(4,3,3)),(add(5,3,3),add(5,2,3))]
absorb={}
N=6
for i in (1,2,3):
 a,b=N,N+1;N+=2
 absorb[i]=(add(i,a,1),add(i,b,1),add(a,b,1))
def degrees(q):
 h=[0,q,-q,0]
 b=[0,2*K+1,-2*K-1,0]
 inc=[0,0,3,3]
 return [0]+[b[i]-2*h[i]+2+inc[i] for i in (1,2,3)]+[3,3]+[1]*6
def endpoint(q,f):
 x=[F(0)]*len(edges)
 for a,b in token:x[a]=f;x[b]=3-f
 for a,b,c in absorb.values():x[a]=x[b]=1;x[c]=0
 return x
xs=[endpoint(K-1,3),endpoint(K,1)]
xs.append([(F(a)+F(b))/2 for a,b in zip(*xs)])
params=[F(K-1),F(K),F(2*K-1,2)]
p0=[int(a)%2 for a in degrees(0)]
assert sum(p0)%2==0
def blossoms(x,b):
 count=0;minimum=None
 for mask in range(1<<N):
  cross=[j for j,(u,v) in enumerate(edges) if ((mask>>u)^(mask>>v))&1]
  parity=sum(p0[i] for i in range(N) if mask>>i&1)%2
  cost=F(0);deltas=[]
  for j in cross:
   a,c=x[j],caps[j]-x[j]
   if c<a:cost+=c;parity^=caps[j]%2
   else:cost+=a
   if caps[j]%2:deltas.append(abs(a-c))
  if parity==0:
   if not deltas:continue
   cost+=min(deltas)
  assert cost>=1
  count+=1
  minimum=cost if minimum is None else min(minimum,cost)
 return count,str(minimum)
result=[]
for q,x in zip(params,xs):
 b=degrees(q)
 for i in range(N):assert sum(x[j] for j,e in enumerate(edges) if i in e)==b[i]
 assert all(0<=v<=c for v,c in zip(x,caps))
 count,mn=blossoms(x,b)
 result.append(dict(q=str(q),integer_parameter=q.denominator==1,matching=[str(v) for v in x],degree_vector=[str(v) for v in b],checked_cut_choices=count,min_blossom_cut_value=mn))
print(json.dumps(dict(K=K,vertices=N,edges=edges,caps=caps,interval=[str(K-1),str(K)],results=result),indent=2))
