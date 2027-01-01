from itertools import combinations
from fractions import Fraction as F
from collections import defaultdict,deque
from random import Random
import json
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def d2(a,b):return dot(sub(a,b),sub(a,b))
def cr(a,b):return a[0]*b[1]-a[1]*b[0]
def ori(a,b,c):return cr(sub(b,a),sub(c,a))
def edge(a,b):return tuple(sorted((a,b)))
def adjacency(n,E):
 L=[[]for _ in range(n)]
 for a,b in E:L[a].append(b);L[b].append(a)
 return L
def nav(P,E):
 n=len(P);L=adjacency(n,E);D=[[d2(a,b)for b in P]for a in P]
 return all(any(D[t][u]<D[t][s]for u in L[s])for s in range(n)for t in range(n)if s!=t)
def path(P,L,s,t):
 V=[s]
 while s!=t:
  s=min((u for u in L[s]if d2(P[u],P[t])<d2(P[s],P[t])),key=lambda u:(d2(P[u],P[t]),u));assert s not in V;V.append(s)
 return V
def parts(n,E):
 p=list(range(n))
 def f(i):
  while p[i]!=i:i=p[i]
  return i
 for a,b in E:
  a,b=f(a),f(b)
  if a!=b:p[a]=b
 return tuple(f(i)for i in range(n))
def beta(n,E):
 return len(E)-n+len(set(parts(n,E)))
def addbasis(v,B):
 x=v
 while x:
  k=x.bit_length()-1
  if k not in B:B[k]=x;return True
  x^=B[k]
 return False
def strong_delaunay(P,e):
 i,j=e;p,q=P[i],P[j];v=sub(q,p);w=(-v[1],v[0]);lo=hi=None
 for k,z in enumerate(P):
  if k in e:continue
  a=dot(sub(z,p),sub(z,q));b=2*dot(w,sub(z,p))
  if b==0:
   if a<=0:return False
  elif b>0:
   z=F(a,b);hi=z if hi is None else min(hi,z)
  else:
   z=F(a,b);lo=z if lo is None else max(lo,z)
 return lo is None or hi is None or lo<hi
def hull(W):
 X=sorted(set(W))
 if len(X)<=1:return X
 def half(X):
  out=[]
  for p in X:
   while len(out)>=2 and ori(out[-2],out[-1],p)<=0:out.pop()
   out.append(p)
  return out
 return half(X)[:-1]+half(X[::-1])[:-1]
def inv(P,s):
 return {j:tuple(F(2*x,d2(P[s],z))for x in sub(z,P[s]))for j,z in enumerate(P)if j!=s}
def ray_rep(w,V):
 for j,z in V.items():
  if cr(w,z)==0 and dot(w,z)>=dot(w,w):return [j]
 for (i,a),(j,b)in combinations(V.items(),2):
  diff=sub(b,a);den=cr(w,diff)
  if den==0:continue
  t=-cr(w,a)/den
  if not 0<=t<=1:continue
  x=tuple(u+t*v for u,v in zip(a,diff))
  if dot(w,x)>=dot(w,w):
   assert cr(w,x)==0
   return [k for k,c in ((i,1-t),(j,t))if k!=-1 and c>0]
 raise AssertionError('no radial face')
def quotient_cycle(e,V,co):
 # Edges retain original identity under contraction, including parallels and loops.
 a,b=e;A,B=co[a],co[b]
 if A==B:return {e}
 L=defaultdict(list)
 for x,y in V:
  g,h=co[x],co[y]
  if g!=h:L[g].append((h,edge(x,y)));L[h].append((g,edge(x,y)))
 prev={A:None};q=deque([A])
 while q and B not in prev:
  u=q.popleft()
  for v,f in L[u]:
   if v not in prev:prev[v]=(u,f);q.append(v)
 assert B in prev
 C={e};s=B
 while s!=A:
  s,f=prev[s];assert f not in C;C.add(f)
 count=defaultdict(int)
 for x,y in C:count[co[x]]+=1;count[co[y]]+=1
 assert all(v==2 for v in count.values())
 return C
stats=defaultdict(int);dimstats=defaultdict(lambda:defaultdict(int));samples=[]
def audit(P,E,tag):
 n=len(P);d=len(P[0]);E=set(E);EE=sorted(E);ei={e:i for i,e in enumerate(EE)}
 assert len(set(P))==n and nav(P,E)
 b=beta(n,E);assert b==len(E)-n+1
 L=adjacency(n,E);D={e:d2(P[e[0]],P[e[1]])for e in E};assert min(D.values())>=1
 js={e:D[e].bit_length()-1 for e in E};bad={}
 for a,c in EE:
  for w in range(n):
   if w not in (a,c) and dot(sub(P[w],P[a]),sub(P[w],P[c]))<=0:
    bad[(a,c)]=w;break
 allj=range(min(js.values())-3,max(js.values())+2);rank_sum=0;bad_count=0;localmax=0
 for j in allj:
  # Integer squared thresholds avoid rounding even below 1.
  low={e for e in E if js[e]<j};hi={e for e in E if js[e]<j+3};co=parts(n,low)
  r=beta(n,hi)-beta(n,low)
  qedges=len(hi)-len(low);crank=qedges-len(set(co))+len(set(parts(n,hi)));assert r==crank and r>=0
  rank_sum+=r
  # Different short components must be separated by >=sqrt(2^j)/2.
  R2=F(2)**j
  for a,c in combinations(range(n),2):
   if co[a]!=co[c]:
    assert 4*d2(P[a],P[c])>=R2
    stats['short_component_pair_checks']+=1
  bucket=[e for e in bad if js[e]==j];basis={};support=0;keep=0
  for e in bucket:
   a,c=e;w=bad[e]
   assert d2(P[w],P[a])+d2(P[w],P[c])<=D[e] and D[e]<2*R2
   Va=path(P,L,w,a);Vc=path(P,L,w,c)
   assert all(d2(P[v],P[a])<=d2(P[w],P[a])for v in Va) and all(d2(P[v],P[c])<=d2(P[w],P[c])for v in Vc)
   V=list(zip(Va,Va[1:]))+list(zip(Vc,Vc[1:]));assert all(edge(x,y)!=e and edge(x,y)in hi for x,y in V)
   reps={}
   for v in Va+Vc:reps.setdefault(co[v],v)
   for x,y in combinations(reps.values(),2):assert 4*d2(P[x],P[y])>=R2
   if d==2:assert len(reps)<=49
   else:assert len(reps)<2*7**d
   C=quotient_cycle(e,V,co);assert e in C<=hi-low and len(C)<=len(reps)
   v=sum(1<<ei[f]for f in C);keep|=1<<ei[e]
   if addbasis(v,basis):support|=v
   assert support&v==v
   localmax=max(localmax,len(C));stats['actual_bad_edges']+=1;stats['actual_path_steps']+=len(V);stats['quotient_cycle_edges']+=len(C);stats['quotient_loops']+=int(len(C)==1);stats['quotient_parallel_2cycles']+=int(len(C)==2)
  assert len(basis)<=r and keep&support==keep
  if d==2:assert support.bit_count()<=49*r and len(bucket)<=49*r
  else:assert len(bucket)<=2*7**d*r
  bad_count+=len(bucket);stats['filtration_windows']+=1;stats['basis_cycles']+=len(basis)
 assert rank_sum==3*b and bad_count==len(bad)
 if d==2:assert len(bad)<=147*b
 dimstats[d]['graphs']+=1;dimstats[d]['labels']+=n;dimstats[d]['beta']+=b;dimstats[d]['bad_edges']+=len(bad)
 dimstats[d]['max_quotient_cycle']=max(dimstats[d]['max_quotient_cycle'],localmax)
 if d==2:
  allE=set(combinations(range(n),2));DE={e for e in allE if strong_delaunay(P,e)}
  assert allE-DE<= {e for e in allE if any(k not in e and dot(sub(P[k],P[e[0]]),sub(P[k],P[e[1]]))<=0 for k in range(n))}
  H=E&DE;num=len(E-DE)
  for s in range(n):
   W=inv(P,s);W[-1]=(F(0),F(0));V={i:w for i,w in W.items()if w in hull(W.values())}
   assert {edge(s,i)for i in V if i!=-1}=={e for e in DE if s in e}
   for e in E-DE:
    if s not in e:continue
    u=e[0]if e[1]==s else e[1];I=ray_rep(W[u],V);assert I and len(I)<=2
    Q=P+[tuple(F(3*x+y,2)for x,y in zip(P[t],P[u]))for t in range(n)]
    for z in Q:
     if d2(P[u],z)<d2(P[s],z):assert any(d2(P[i],z)<d2(P[s],z)for i in I)
    H.update(edge(s,i)for i in I);stats['replacement_endpoint_sets']+=1;stats['replacement_query_tests']+=len(Q)
  assert H<=DE and nav(P,H)and len(H)<=len(E)+3*num and num<=len(bad)
  stats['planar_D_candidate_decisions']+=len(allE);stats['repaired_nav_rows']+=n*(n-1);stats['nonD_original_edges']+=num
 if tag:
  samples.append(dict(tag=tag,n=n,d=d,E=len(E),beta=b,nonGab=len(bad),max_quotient_cycle=localmax))
# Explicit sharp and obstruction controls (both plane and nonplane).
audit([(2,13),(0,11),(6,4),(20,18),(13,2),(12,0)],[(0,1),(2,5),(3,4),(4,5),(0,4),(1,2)],'six-sharp')
audit([(65,-100),(-63,-24),(-65,-50),(-7,-39),(80,20),(29,18)],[(0,3),(1,2),(1,3),(4,5),(2,5),(3,4)],'crossing-two-nonD')
audit([(100,501),(-1,398),(298,96),(902,701),(601,-4),(729,-503),(814,-463),(710,-208),(188,-434),(549,-76)],[(0,1),(2,9),(3,4),(4,9),(5,6),(7,9),(8,9),(0,4),(1,2),(5,9),(6,7)],'ten-discovery')
audit([(x,0)for x in range(12)],[(x,x+1)for x in range(11)],'collinear-tree')
audit([(x,0)for x in range(12)],list(combinations(range(12),2)),'collinear-complete')
audit([(x,y)for x in range(5)for y in range(4)],[(i,j)for i,j in combinations(range(20),2)if abs(i//4-j//4)+abs(i%4-j%4)==1],'integer-grid-local')
rng=Random(61790)
for d in (2,3,4):
 for trial in range(60):
  n=rng.randrange(5,16)
  P=[]
  while len(P)<n:
   # Dense integer tie cases, rare/spread scales, and ordinary stocks.
   if trial%3==0:p=tuple(rng.randrange(-4,5)for _ in range(d))
   elif trial%3==1:
    k=rng.choice([1,4,32,256,2048]);p=tuple(k*rng.randrange(-8,9)for _ in range(d))
   else:p=tuple(rng.randrange(-100,101)for _ in range(d))
   if p not in P:P.append(p)
  E=set(combinations(range(n),2));order=list(E);rng.shuffle(order)
  # Real navigation graph, arbitrary partial deletion or maximal deletion; no optimality assumption.
  for e in order[:(len(order)if trial%2 else len(order)//2)]:
   E.remove(e)
   if not nav(P,E):E.add(e)
  audit(P,E,None)
print(json.dumps(dict(stats=dict(stats),dimensions={str(d):dict(t)for d,t in dimstats.items()},samples=samples),indent=2,sort_keys=True))