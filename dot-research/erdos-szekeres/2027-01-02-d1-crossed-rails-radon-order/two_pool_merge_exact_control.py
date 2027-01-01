#!/usr/bin/env python3
"""Independent shuffle enumeration versus implication closure for two chain orders."""
import itertools,random,collections,json
R=random.Random(202701012326)
N=F=Q=0
def shuffles(a,b):
 for s0 in itertools.combinations(range(a+b),a):
  s=set(s0);i=j=0;posS=[];posV=[]
  for t in range(a+b):
   if t in s:posS.append(t)
   else:posV.append(t)
  yield sum(1<<(i*b+j) for i in range(a) for j in range(b) if posS[i]<posV[j])
def imp_model(a,b,forbidden,units):
 n=2*a*b;G=[[] for _ in range(n)];H=[[] for _ in range(n)]
 def add(i,j):G[i].append(j);H[j].append(i)
 for i in range(a):
  for j in range(b):
   k=i*b+j;add(2*k+1,2*k)
   if forbidden>>k&1:add(2*k,2*k+1)
 for i in range(a-1):
  for j in range(b):
   for d in range(2):add(2*((i+1)*b+j)+d,2*(i*b+j)+d)
 for i in range(a):
  for j in range(b-1):
   for d in range(2):add(2*(i*b+j)+d,2*(i*b+j+1)+d)
 def reach(A,Q):
  Q=list(Q);V=set(Q)
  for i in Q:
   for j in A[i]:
    if j not in V:V.add(j);Q.append(j)
  return V
 T=reach(G,[i for i,s in units if s]);F=reach(H,[i for i,s in units if not s])
 if T&F:return False,set()
 return True,{k for k in range(a*b) if 2*k not in F and 2*k+1 not in T and 2*k+1 not in reach(G,[2*k])}
for a in range(1,5):
 for b in range(1,5):
  L=list(shuffles(a,b));P=a*b
  for t in range(1000):
   f=R.randrange(1<<P);units=[(R.randrange(2*P),R.randrange(2)) for _ in range(R.randrange(0,6))]
   A,B=imp_model(a,b,f,units);actual=set();ok=False
   for x,y in itertools.product(L,repeat=2):
    if y&~x or (x^y)&f:continue
    if any(((y if i%2 else x)>>(i//2)&1)!=s for i,s in units):continue
    ok=True
    actual.update(k for k in range(P) if (x>>k&1) and not(y>>k&1))
   assert ok==A and actual==B
   N+=1;F+=ok;Q+=P
print(json.dumps(dict(constraint_tests=N,feasible=F,per_pair_C_queries=Q),indent=2))
