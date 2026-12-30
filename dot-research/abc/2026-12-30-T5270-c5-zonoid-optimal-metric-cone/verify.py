import json,itertools,math,os
from fractions import Fraction as F
from ballutil import det,dot,sqsign
assert __debug__
D=os.path.dirname(os.path.abspath(__file__))
def load(f):return json.load(open(os.path.join(D,f)))
def mask(J):return sum(1<<i for i in J)
def rank(A):
 X=[[F(x)for x in r]for r in A];n=len(X[0]);j0=0
 for k in range(n):
  j=next((j for j in range(j0,len(X))if X[j][k]),None)
  if j is None:continue
  X[j0],X[j]=X[j],X[j0];d=X[j0][k];X[j0]=[x/d for x in X[j0]]
  for j in range(j0+1,len(X)):
   d=X[j][k]
   if d:X[j]=[x-d*y for x,y in zip(X[j],X[j0])]
  j0+=1
  if j0==len(X):break
 return j0
def null3(V):
 return [(-1)**k*det([[x[j]for j in range(4)if j!=k]for x in V])for k in range(4)]
def bank(z):
 V=z['U'];B=z['blocks'];assert sorted(i for J in B for i in J)==list(range(16))
 assert all(all(sum(V[i][j]for i in J)==0 for j in range(4))for J in B)
 G0=[mask(J)for J in B if len(J)<5];n=0
 for J in itertools.combinations(range(16),4):
  assert bool(det([V[i]for i in J]))==(not any(mask(J)&g==g for g in G0));n+=1
 A=[];rays=set()
 for J in itertools.combinations(range(16),3):
  u=null3([V[i]for i in J]);d=math.gcd(*u)
  if not d:continue
  u=[x//d for x in u];assert all(dot(u,V[i])==0 for i in J)
  if next(x for x in u if x)<0:u=[-x for x in u]
  rays.add(tuple(u));g=[abs(dot(u,v))for v in V];d=math.gcd(*g);assert d>0
  A.append(tuple(x//d for x in g))
 G=sorted(set(A));assert len(G)==len(rays)
 prof=tuple(map(len,B));num={(4,4,4,4):548,(3,4,4,5):527,(3,3,5,5):506,(2,4,5,5):452}[prof]
 assert len(G)==num and rank(G)==(15 if 2 in prof else 16)
 return G,A
def negative(z,G,A):
 U=z['U'];R=z['requests'];s=list(map(F,z['s']))
 assert len(s)==16 and all(x>0 for x in s)
 count=0;margin=None
 for t in R+[1<<i for i in range(16)]:
  a=list(map(F,z['normals'][str(t)]))
  for i,v in enumerate(U):
   q=(dot(a,v)-s[i])*(1 if t>>i&1 else -1);assert q>0
   margin=q if margin is None else min(margin,q);count+=1
   if z.get('symmetricNorm') and t.bit_count()==1:
    q=dot(a,v)+s[i];assert q>0;count+=1; margin=min(margin,q)
 c=[0]*16;D0=0
 for q in z['dual']:
  w=q['weight'];l=q['row'];t=q['request'];assert w>0 and t in R
  assert sum(bool(x)for x in l)==5 and any(x<0 for x in l)and any(x>0 for x in l)
  assert all(x<=0 if t>>i&1 else x>=0 for i,x in enumerate(l))
  assert all(sum(l[i]*U[i][k]for i in range(16))==0 for k in range(4))
  assert dot(l,s)>0
  c=[a+w*b for a,b in zip(c,l)];D0+=w
 vals=[dot(c,g)for g in G];allvals=[dot(c,g)for g in A]
 assert all(x<0 for x in vals) and dot(c,s)>0
 print(json.dumps(dict(MATCH=True,convexRadialRequests=len(R),strictScores=count,minScore=str(margin),dualRows=len(z['dual']),generators=len(G),generatorChecks=len(A),uniqueZero=vals.count(0),supportZero=allvals.count(0),maximumGeneratorDot=str(max(vals)),minimumGeneratorDot=str(min(vals)),symmetricNorm=z.get("symmetricNorm",False),positiveRadialDual=str(dot(c,s)),dualWeightSum=str(D0))),flush=True)
def positive(z,O,G):
 U=z['U'];T=O['requests'];theta=list(map(F,O['theta']));assert len(theta)==len(G)and all(x>0 for x in theta)
 s=[sum(a*g[i]for a,g in zip(theta,G))for i in range(16)];assert all(x>0 for x in s)
 for t,a in zip(T,O['zonoidNormals']):
  a=list(map(F,a));assert all((dot(a,v)-s[i])*(1 if t>>i&1 else -1)>0 for i,v in enumerate(U))
 # A positive zonoid support vector need not be the reciprocal vector of any one SPD metric.
 L=[[u[i]*u[j]*(1 if i==j else 2)for i in range(4)for j in range(i,4)]for u in U]
 r0=rank(L);r1=rank([v+[x*x]for v,x in zip(L,s)]);assert r0==10 and r1==11
 n=0
 for t,a in zip(T,O['identityNormals']):
  a=list(map(F,a));assert a[3]<1
  C=[x/(1-a[3])for x in a[:3]];r2=(dot(a,a)-1)/(1-a[3])**2;assert r2>0
  for i,v in enumerate(U):
   q=dot(v,v);assert q>0 and not(v[3]>0 and v[3]**2==q)
   sig=sqsign(dot(a,v),-1,q);assert sig==(1 if t>>i&1 else -1)
   P=[v[j]+C[j]*v[3]for j in range(3)]
   f=dot(P,P)+dot(C,C)*q-r2*(q+v[3]**2);g=-2*dot(P,C)+2*r2*v[3]
   assert sqsign(f,g,q)==-sig;n+=1
 print(json.dumps(dict(MATCH=True,trueBallRequests=len(T),ordinaryPowerChecks=n,explicitPositiveZonoidWeights=len(theta),zonoidStrictScores=len(T)*16,quadraticRank=r0,augmentedQuadraticRank=r1)),flush=True)
if __name__=='__main__':
 z=load('input.json');G,A=bank(z);negative(z,G,A);positive(z,load('positive.json'),G)
 z=load('symmetric.json');G,A=bank(z);negative(z,G,A)
 R=[]
 for z0 in load('profiles.json'):
  G0,A0=bank(z0);q=dict(profile=list(map(len,z0['blocks'])),independentTripleSupports=len(A0),generators=len(G0),coneLinearRank=rank(G0))
  print(json.dumps(q),flush=True);R.append(q)
 print(json.dumps(dict(MATCH=True,profileControls=len(R),rank4Checks=6*math.comb(16,4),allProfileGeneratorSupports=sum(q['independentTripleSupports']for q in R))),flush=True)
