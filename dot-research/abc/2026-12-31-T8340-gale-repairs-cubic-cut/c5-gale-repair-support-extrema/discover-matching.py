import sys,itertools,collections,json,gzip,base64,hashlib,math
from fractions import Fraction as F
C=itertools.combinations
def mask(a):return sum(1<<i for i in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def clear(row):
 L=math.lcm(*(F(x).denominator for x in row));return [int(F(x)*L)for x in row]
def det(A):
 M=[list(x)for x in A];n=len(M);s=1;d=1
 if n==0:return 1
 for k in range(n-1):
  piv=next((i for i in range(k,n)if M[i][k]),None)
  if piv is None:return 0
  if piv!=k:M[k],M[piv]=M[piv],M[k];s=-s
  p=M[k][k]
  for i in range(k+1,n):
   c=M[i][k]
   for j in range(k+1,n):
    val=p*M[i][j]-c*M[k][j];q,rem=divmod(val,d);assert rem==0;M[i][j]=q
   M[i][k]=0
  d=p
 return s*M[-1][-1]
def get_budget(P):
 n=len(P);rows=[clear([1,*p,dot(p,p)])for p in P];D={J:det([rows[i]for i in J])for J in C(range(n),5)};assert all(D.values())
 def sign(J):return (D[tuple(sorted(J))]>0)^bool(sum(J[a]>J[b]for a in range(5)for b in range(a+1,5))%2)
 facets={mask(J)for J in C(range(n),4)if len({sign(J+(k,))for k in range(n)if k not in J})==1}
 E={mask(t)for J in facets for t in C([i for i in range(n)if J>>i&1],2)}
 T={mask(t)for J in facets for t in C([i for i in range(n)if J>>i&1],3)}
 missing=set();R={};cc=collections.Counter();bad=set();Jpart=[];c33=0
 for J in C(range(n),6):
  co=[(-1)**i*D[J[:i]+J[i+1:]]for i in range(6)];A=mask(k for k,z in zip(J,co)if z>0);B=mask(J)^A
  assert min(A.bit_count(),B.bit_count())>=2
  if A.bit_count()==3:c33+=1
  for p,q in ((A,B),(B,A)):
   if p.bit_count()==2:missing.add(p);cc[p]+=1;R[p]=R.get(p,q)&q
   if p.bit_count()<=3:
    for zz in C([i for i in range(n)if i not in J],3-p.bit_count()):bad.add(p|mask(zz))
  Jpart.append((mask(J),A,B))
 allE={mask(e)for e in C(range(n),2)};assert E==allE-missing
 allT={mask(t)for t in C(range(n),3)};caps=allT-bad
 assert T<=caps
 missing_triangles={t for t in bad if all(mask(e)in E for e in C([i for i in range(n)if t>>i&1],2))}
 return rows,D,facets,E,T,missing,R,cc,bad,Jpart,c33,missing_triangles
def make(B):
 p=[list(map(F,x))for x in B['P']];_,_,fac,E,T,missing,R,cc,bad,Jpart,c33,BT=get_budget(p)
 import networkx as nx
 G=nx.Graph();G.add_nodes_from(sorted(BT));G.add_edges_from((a,b)for a,b in C(sorted(BT),2)if not(a&b))
 M=sorted(tuple(sorted(e))for e in nx.algorithms.matching.max_weight_matching(G,maxcardinality=True));nu=len(M)
 if nu==len(BT)//2:A=[]
 else:
  D=set()
  for v in G:
   Q=G.copy();Q.remove_node(v)
   if len(nx.algorithms.matching.max_weight_matching(Q,maxcardinality=True))==nu:D.add(v)
  A=sorted({w for v in D for w in G[v]}-D)
 H=G.copy();H.remove_nodes_from(A);odd=sum(len(x)%2 for x in nx.connected_components(H));assert (len(BT)-odd+len(A))//2==nu
 return dict(r=B['r'],mode=B['mode'],matching=[list(x)for x in M],barrier=A,vertices=len(BT),odd=odd,c33=c33)
raw=gzip.decompress(base64.b64decode(sys.argv[1]));L=json.loads(raw);sys.path.insert(0,'/tmp/b5-nx-Bj7lxk');O=[]
for B in L:
 r=make(B);print('BUDGET',r['r'],r['mode'],r['vertices'],len(r['matching']),r['c33'],flush=True);O.append(r)
s=json.dumps(O,sort_keys=True,separators=(',',':'))+'\n';print('RAW',s,end='')
