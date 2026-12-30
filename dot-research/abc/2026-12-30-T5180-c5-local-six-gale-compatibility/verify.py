import json,itertools,os,math,functools
from fractions import Fraction as F
from ballutil import dot,det,pole_and_balls
assert __debug__
D=os.path.dirname(os.path.abspath(__file__))
def mask(J):return sum(1<<i for i in J)
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def sgn(x):return (x>0)-(x<0)
def sector_cmp(a,b):
 q=lambda x:0 if x[1]>0 or(x[1]==0 and x[0]>0)else 1
 if q(a)!=q(b):return -1 if q(a)<q(b)else 1
 return -sgn(cross(a,b))
def six(z,J):
 V=[z['U'][i]for i in J]
 p=list(map(F,z['hemisphere']));assert all(dot(p,v)>0 for v in V)
 r=[]
 for i in range(6):
  K=[j for j in range(6)if j!=i];a=[0]*6
  for h,j in enumerate(K):a[j]=(-1)**h*det([V[k]for k in K if k!=j])
  assert all(a[j]for j in K)and a[i]==0 and all(sum(a[j]*V[j][k]for j in range(6))==0 for k in range(4))
  r.append(tuple(a))
 assert all(cross(a[:2],b[:2])for a,b in itertools.combinations(r,2))
 W=[v for a in r for v in [(a[1],-a[0]),(-a[1],a[0])]]
 W.sort(key=functools.cmp_to_key(sector_cmp));Y=[(a[0]+b[0],a[1]+b[1])for a,b in zip(W,W[1:]+W[:1])]
 assert all(all(dot(a[:2],y)for a in r)for y in Y)
 T=[mask(K)for K in itertools.combinations(range(6),3)];requirements={};B={}
 for t in T:
  R=[]
  for a in r:
   for s in (1,-1):
    b=tuple(s*x for x in a)
    if all(x<=0 if t>>i&1 else x>=0 for i,x in enumerate(b)):R.append(b)
  requirements[t]=R;B[t]=mask(j for j,y in enumerate(Y)if all(dot(a[:2],y)>0 for a in R))
  assert B[t]
 # Independent exact pair check: no two oppositely oriented rows on same line.
 for t,u in itertools.combinations(T,2):
  conflict=any(cross(a[:2],b[:2])==0 and dot(a[:2],b[:2])<0 for a in requirements[t]for b in requirements[u])
  assert bool(B[t]&B[u])!=conflict
 fam=0;dual=0
 observed=[mask(j for j,i in enumerate(J)if t>>i&1)for t in z['T']]
 found=False
 for ts in itertools.combinations(T,3):
  a,b,c=ts
  if not(B[a]&B[b] and B[a]&B[c] and B[b]&B[c]):continue
  if B[a]&B[b]&B[c]:continue
  fam+=1;assert (a|b|c)==63 and (a&b&c)==0 and all((s&t).bit_count()==1 for s,t in itertools.combinations(ts,2))
  yes=0
  for A,B0,C in itertools.product(*(requirements[t]for t in ts)):
   w=[cross(B0[:2],C[:2]),cross(C[:2],A[:2]),cross(A[:2],B0[:2])]
   if not(all(x>0 for x in w)or all(x<0 for x in w)):continue
   assert all(sum(w0*v[j]for w0,v in zip(w,[A,B0,C]))==0 for j in range(6));yes+=1
  assert yes;dual+=yes
  if set(ts)==set(observed):found=True
 assert found
 return dict(unionLabels=J,hemisphere=True,sectors=len(Y),pairTests=math.comb(len(T),2),tripleTests=math.comb(len(T),3),minimalThreeObstructions=fam,positiveCircuitTriples=dual)
def check(z):
 V=z['U'];T=z['T'];assert len(T)==3
 B=z['blocks'];assert sorted(i for K in B for i in K)==list(range(16))
 G=[mask(K)for K in B if len(K)<5]
 assert all(all(sum(V[i][j]for i in K)==0 for j in range(4))for K in B)
 for J in itertools.combinations(range(16),4):assert bool(det([V[i]for i in J]))==(not any(mask(J)&g==g for g in G))
 Z=[[0]*4 for _ in T]
 for (i,a,b),w in z['dual']:
  assert w>0 and a!=b and T[a]>>i&1 and not(T[b]>>i&1)
  for k,x in enumerate(V[i]):Z[a][k]+=w*x;Z[b][k]-=w*x
 assert not any(x for a in Z for x in a)
 J=[i for i in range(16)if (T[0]|T[1]|T[2])>>i&1]
 assert all((a&b).bit_count()>=1 for a,b in itertools.combinations(T,2))
 out=dict(rank4Checks=math.comb(16,4),dualRows=len(z['dual']),union=len(J),common=(T[0]&T[1]&T[2]).bit_count())
 if len(J)==6:out['local']=six(z,J)
 if 'pairs'in z:
  R=[pole_and_balls(z,o)for o in z['pairs']]
  assert sorted(tuple(o['pair'])for o in R)==list(itertools.combinations(range(3),2))
  out['ordinaryPowerChecks']=sum(o['strictPowerChecks']for o in R);out['ballControls']=R
 return out
if __name__=='__main__':
 z=json.load(open(os.path.join(D,'input.json')));out=[check(o)for o in z]
 for o in out:print(json.dumps(o),flush=True)
 assert [o['union']for o in out]==[6,6,7] and [o['common']for o in out]==[0,0,1]
 print(json.dumps(dict(MATCH=True,stocks=len(out),rank4Checks=sum(o['rank4Checks']for o in out),dualRows=sum(o['dualRows']for o in out),localPairTests=sum(o.get('local',{}).get('pairTests',0)for o in out),localTripleTests=sum(o.get('local',{}).get('tripleTests',0)for o in out),ordinaryPowerChecks=sum(o.get('ordinaryPowerChecks',0)for o in out))),flush=True)
