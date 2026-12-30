import json,itertools,os,math
from fractions import Fraction as F
assert __debug__
D=os.path.dirname(os.path.abspath(__file__))
def load(n):return json.load(open(os.path.join(D,n)))
def det(A):
 n=len(A);v=0
 for p in itertools.permutations(range(n)):
  t=(-1)**sum(p[i]>p[j] for i in range(n) for j in range(i+1,n))
  for i,j in enumerate(p):t*=A[i][j]
  v+=t
 return v
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def mask(J):return sum(1<<i for i in J)
def verify_data(z):
 U=z['U'];T=z['T'];B=z['blocks']
 assert len(U)==16 and all(len(v)==4 and any(v) for v in U) and len(T)==3 and all(t.bit_count()==3 for t in T)
 assert sorted(i for K in B for i in K)==list(range(16))
 assert all(all(sum(U[i][j] for i in K)==0 for j in range(4)) for K in B)
 BM=[mask(K)for K in B if len(K)<5]
 assert all(not any(t&g==g for g in BM) for t in T)
 n=0
 for J in itertools.combinations(range(16),4):
  f=mask(J);a=det([U[i]for i in J])
  assert bool(a)==(not any(f&g==g for g in BM));n+=1
 # Each dual row is a strict score difference for two requests. Check eligibility and exact cancellation.
 Z=[[0]*4 for t in T];total=0
 for q,w in z['dual']:
  i,a,b=q
  assert 0<=i<16 and 0<=a<len(T) and 0<=b<len(T) and a!=b
  assert T[a]>>i&1 and not(T[b]>>i&1) and isinstance(w,int) and w>0
  for j in range(4):Z[a][j]+=w*U[i][j];Z[b][j]-=w*U[i][j]
  total+=w
 assert not any(x for row in Z for x in row)
 return n,total
def verify_sphere(z,S):
 U=z['U'];T=z['T'];cp=0;minrel=None
 for q in S:
  A=q['matrix'];assert det(A)
  N=[[F(y)for y in row]for row in q['normals']]
  assert len(N)==2
  for k,a in zip(q['pair'],N):
   t=T[k]
   for i,v in enumerate(U):
    r=[sum(v[j]*A[j][h]for j in range(4)) for h in range(4)]
    s2=dot(r,r);assert s2>0
    x=dot(a,v)
    if t>>i&1:assert x>0 and x*x>s2
    else:assert x<=0 or x*x<s2
    cp+=1
 return cp
z=load('input.json');n,total=verify_data(z);U=z['U'];T=z['T'];pairs=load('convex.json');seen=set();score=0;minscore=None
for q in pairs:
 J=q['pair'];assert tuple(J) in list(itertools.combinations(T,2)) and tuple(J) not in seen;seen.add(tuple(J))
 s=list(map(F,q['s']));assert len(s)==16 and all(x>0 for x in s)
 P=[[F(y)/s[i] for y in v]for i,v in enumerate(U)]
 masks=J+[1<<i for i in range(16)];normals=[[F(y)for y in v]for v in q['normals']]
 assert len(normals)==len(masks)==18
 for t,a in zip(masks,normals):
  for i,v in enumerate(P):
   h=dot(a,v)-1;x=h if t>>i&1 else -h
   assert x>0
   minscore=x if minscore is None else min(minscore,x);score+=1
assert len(seen)==3
cp=verify_sphere(z,load('sphere.json'))
print(json.dumps(dict(MATCH=True,rank4Checks=n,dualRows=len(z['dual']),positiveWeightSum=total,convexPairs=len(seen),convexStrictScores=score,minimumConvexScore=str(minscore),spherePairs=cp//32,sphereStrictScores=cp)))
z2=load('sphere-family.json');n2,total2=verify_data(z2);cp2=verify_sphere(z2,z2['pairs'])
assert len(z2['pairs'])==3 and sorted(tuple(q['pair'])for q in z2['pairs'])==list(itertools.combinations(range(3),2))
print(json.dumps(dict(MATCH=True,trueSpherePairwiseStock=True,rank4Checks=n2,dualRows=len(z2['dual']),positiveWeightSum=total2,spherePairs=cp2//32,sphereStrictScores=cp2)))
