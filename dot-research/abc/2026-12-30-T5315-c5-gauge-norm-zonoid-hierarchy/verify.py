import json,itertools,math,os
from fractions import Fraction as F
from ballutil import det,dot
from starutil import star
assert __debug__
D=os.path.dirname(os.path.abspath(__file__))
def load(n):return json.load(open(os.path.join(D,n)))
def mask(J):return sum(1<<i for i in J)
def bank(z):
 V=z['U'];B=z['blocks'];assert sorted(i for K in B for i in K)==list(range(16))
 assert all(all(sum(V[i][j]for i in K)==0 for j in range(4))for K in B)
 for J in itertools.combinations(range(16),4):assert bool(det([V[i]for i in J]))==(mask(J)not in [mask(K)for K in B])
 G=[]
 for K in itertools.combinations(range(16),3):
  a=[(-1)**j*det([[V[i][h]for h in range(4)if h!=j]for i in K])for j in range(4)]
  assert any(a)
  g=[abs(dot(a,v))for v in V];d=math.gcd(*g);assert d>0;G.append(tuple(x//d for x in g))
 assert len(G)==560 and len(set(G))==548
 return sorted(set(G)),G
def negative(z,G,A):
 U=z['U'];T=z['requests'];s=list(map(F,z['s']));assert all(x>0 for x in s);n=0
 for t in T+[1<<i for i in range(16)]:
  a=list(map(F,z['normals'][str(t)]))
  for i,v in enumerate(U):
   assert (dot(a,v)-s[i])*(1 if t>>i&1 else -1)>0;n+=1
   if z.get('symmetricNorm')and t.bit_count()==1:assert dot(a,v)+s[i]>0;n+=1
 c=[0]*16
 for a in z['dual']:
  r=a['row'];w=a['weight'];t=a['request'];assert w>0 and t in T
  assert sum(bool(x)for x in r)==5 and all(x<=0 if t>>i&1 else x>=0 for i,x in enumerate(r))
  assert all(sum(x*v[k]for x,v in zip(r,U))==0 for k in range(4))
  assert dot(r,s)>0;c=[x+w*y for x,y in zip(c,r)]
 val=[dot(c,g)for g in G];assert all(x<=0 for x in val) and dot(c,s)>0
 return dict(requests=T,radialStrictScores=n,dualRows=len(z['dual']),generatorChecks=len(A),zeroDistinctGenerators=val.count(0),maximumGeneratorDot=str(max(val)),symmetricNorm=z.get('symmetricNorm',False))
def deletions(z,Y,G):
 T=z['requests'];assert sorted(tuple(y['requests'])for y in Y)==sorted(itertools.combinations(T,len(T)-1))
 n=0;chg=0
 for y in Y:
  w=[F(1,sum(g))for g in G]
  for i,x in y['changes']:w[i]=F(x);chg+=1
  assert all(x>0 for x in w);s=[sum(x*g[i]for x,g in zip(w,G))for i in range(16)]
  assert all(x>0 for x in s)
  for t,a in zip(y['requests'],y['normals']):
   a=list(map(F,a))
   for i,v in enumerate(z['U']):assert (dot(a,v)-s[i])*(1 if t>>i&1 else -1)>0;n+=1
 return dict(immediateDeletionFamilies=len(Y),strictZonoidScores=n,changedPositiveWeights=chg)
if __name__=='__main__':
 for f in ['input','symmetric']:
  z=load(f+'.json');G,A=bank(z);q=negative(z,G,A);q.update(deletions(z,load(f+'-deletions.json'),G));print(json.dumps(q),flush=True)
 z=load('pair.json');G,A=bank(z);q=negative(z,G,A)
 assert len(z['requests'])==2 and (z['requests'][0]&z['requests'][1]).bit_count()==1
 # Each singleton request separately has a real Euclidean sphere/ordinary ball stock.
 # Reconstruct its entire allowed pair star via the previously established metric compression construction.
 X=[]
 for t in z['requests']:
  a,b,c=[i for i in range(16)if t>>i&1];o=star(z,a,b)
  assert o and o['allowed']==14;X.append(o)
 q['actualSingleRequestStarControls']=X;print(json.dumps(q),flush=True)
 print(json.dumps(dict(MATCH=True,negativeStocks=3,rank4Checks=3*math.comb(16,4),negativeGeneratorSupportChecks=3*math.comb(16,3),actualOrdinaryPowerControls=sum(o['powers']for o in X),immediateDeletionFamilies=8)),flush=True)
