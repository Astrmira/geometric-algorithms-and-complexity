
import itertools as it,collections as co,json,random
def parts(n):
 P=[]
 if not n:return [()]
 def rec(w,m):
  if len(w)==n:P.append(tuple(tuple(i for i,x in enumerate(w) if x==j) for j in range(m+1)));return
  for j in range(m+2):rec(w+[j],max(m,j))
 rec([0],0);return P
def rank(n,E):
 P=list(range(n))
 def find(a):
  while P[a]!=a:a=P[a]
  return a
 for a,b in E:
  a,b=find(a),find(b)
  if a!=b:P[b]=a
 return n-len({find(a) for a in range(n)})
def weighted_covectors(n,W):
 E=sorted(W);seen=set()
 for k in range(1,n+1):
  for w in it.product(range(k),repeat=n):
   if len(set(w))<k:continue
   seen.add(tuple((w[a]>w[b])-(w[a]<w[b]) for a,b in E))
 Z=co.Counter();M=2*sum(W.values())
 for s in seen:
  S=[e for e,t in zip(E,s) if t==0];q=M//2+sum(W[e] for e in S)-rank(n,S)-1;Z[q]+=1
 return Z
# exact graph-of-spaces incidence for K4 singular link
P=parts(4);maximal=[A for A in P if len(A)==2];junction=[A for A in P if len(A)==3]
def refine(B,A):return all(any(set(b)<=set(a) for a in A) for b in B)
def meet(A,B):return tuple(sorted(tuple(sorted(set(a)&set(b))) for a in A for b in B if set(a)&set(b)))
inc=[(i,j) for i,A in enumerate(maximal) for j,B in enumerate(junction) if refine(B,A)]
assert len(maximal)==7 and len(junction)==6 and len(inc)==18
assert all(sum(i==a for a,b in inc)==3 if sorted(map(len,maximal[i]))==[1,3] else sum(i==a for a,b in inc)==2 for i in range(7))
assert all(sum(j==b for a,b in inc)==3 for j in range(6))
for i,j in it.combinations(range(7),2):
 C=meet(maximal[i],maximal[j]);assert len(C) in (3,4)
 if len(C)==3:assert C in junction and (i,junction.index(C)) in inc and (j,junction.index(C)) in inc
assert rank(13,[(i,7+j) for i,j in inc])==12
b1=len(inc)-13+1
piece=[];Y=co.Counter({1:b1})
for A in maximal:
 W={(a,b):6 for a,b in it.combinations(range(4),2) if any(a in B and b in B for B in A)}
 z=weighted_covectors(4,W);piece.append({"partition":A,"betti":dict(z),"min_degree":min(z),"max_degree":max(z)})
 Y.update(z)
C=weighted_covectors(4,{(0,1):6});assert C=={5:2,10:1}
for j in range(6):
 d=sum(j==b for a,b in inc)
 # inclusion null by connectivity: min link H=μ -> μ−1 connected
 assert all(min(piece[i]['betti'])-1>=max(C) for i,k in inc if k==j)
 Y.update({q+1:(d-1)*m for q,m in C.items()})
assert Y=={1:6,6:24,11:24,16:12,17:24,21:3,22:24,33:4}
L=weighted_covectors(4,{e:6 for e in it.combinations(range(4),2)})
assert min(L)-1>=max(Y)
cofiber=co.Counter(L);cofiber.update({q+1:m for q,m in Y.items()})
# Check balanced weighted covector min/max and Freudenthal inequality independently
rng=random.Random(20270101);cnt=0;cases=[]
for n in range(3,7):
 for r in range(30):
  W={e:rng.randint(2,5) for e in it.combinations(range(n),2) if rng.random()<0.5}
  rk=rank(n,list(W))
  if rk<2:continue
  M=2*sum(W.values());Z=weighted_covectors(n,W)
  assert min(Z)==M//2-1 and max(Z)==M-rk-1 and max(Z)<=2*min(Z)-1
  cnt+=1;cases.append((n,rk,M,min(Z),max(Z),sum(Z.values())))
print(json.dumps({"maximal_partitions":maximal,"junction_partitions":junction,"incidence":inc,"incidence_graph_b1":b1,"piece_links":piece,"singular_link_betti":dict(Y),"singular_link_spheres":sum(Y.values()),"physical_singular_local_betti":{q+28:m for q,m in Y.items()},"ambient_link_betti":dict(L),"ambient_link_spheres":sum(L.values()),"cofiber_betti":dict(cofiber),"cofiber_spheres":sum(cofiber.values()),"weighted_balanced_controls":cnt,"control_records":cases},sort_keys=True))
