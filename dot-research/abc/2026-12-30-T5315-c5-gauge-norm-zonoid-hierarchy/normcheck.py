import json,os,itertools
from fractions import Fraction as F
from ballutil import dot,det
from starutil import star
assert __debug__
D=os.path.dirname(os.path.abspath(__file__))
def load(f):return json.load(open(os.path.join(D,f)))
def mask(I):return sum(1<<i for i in I)
def check_circuit(V,a):
 J=[i for i,x in enumerate(a)if x];assert len(J)==5
 assert all(sum(x*v[k]for x,v in zip(a,V))==0 for k in range(4))
 assert all(det([V[i]for i in J if i!=j])!=0 for j in J)
def dual(Z,mode,C):
 V=Z['U'];T=Z['requests'];z=[0]*16;nn=0;W=0;typ={}
 for q in C:
  w=q['weight'];assert isinstance(w,int)and w>0;W+=w
  if q['type']=='positive':
   R=[0]*16;R[q['label']]=1;assert q['strict'];nn+=1
  elif q['type']=='request':
   R=q['row'];t=q['request'];assert t in T and q['strict'];check_circuit(V,R)
   assert all(x<=0 if t>>i&1 else x>=0 for i,x in enumerate(R));nn+=1
  elif q['type']=='gauge':
   a=q['source'];i=q['label'];check_circuit(V,a);assert a[i]
   e=1 if a[i]>0 else -1
   assert all(e*x<=0 for j,x in enumerate(a)if i!=j)
   assert not q['strict'];R=[-e*x for x in a]
  elif q['type']=='norm':
   a=q['source'];i=q['label'];check_circuit(V,a);assert a[i]
   assert mode=='N' and not q['strict'];R=list(map(abs,a));R[i]=-R[i]
  else:raise AssertionError
  typ[q['type']]=typ.get(q['type'],0)+1
  z=[a+w*b for a,b in zip(z,R)]
 assert not any(z)and nn>0
 return dict(mode=mode,requests=T,dualRows=len(C),strictRows=nn,weightedSumAllZero=True,rowTypes=typ,positiveWeightSum=str(W))
if __name__=='__main__':
 L=load('norm-duals.json');out=[]
 for o in L:
  f={'pair-result.json':'pair.json','min-repaired-strict-small.json':'input.json'}[o['file']]
  z=load(f);q=dual(z,o['mode'],o['dual']);out.append(q);print(json.dumps(q),flush=True)
 z=load('radial-gap.json');V=z['U'];T=z['requests'];B=z['blocks'];s=list(map(F,z['s']))
 assert all(all(sum(V[i][j]for i in J)==0 for j in range(4))for J in B)
 assert all(bool(det([V[i]for i in J]))==(mask(J)not in [mask(K)for K in B])for J in itertools.combinations(range(16),4))
 cnt=0
 for t in T:
  a=list(map(F,z['normals'][str(t)]))
  for i,v in enumerate(V):assert (dot(a,v)-s[i])*(1 if t>>i&1 else -1)>0;cnt+=1
 assert all(x>0 for x in s)
 q=dual(z,'A',z['gaugeDual']);q['positiveRadialStrictScores']=cnt
 X=[]
 for t in T:
  a,b,c=[i for i in range(16)if t>>i&1];o=star(z,a,b);assert o and o['allowed']==14;X.append(o)
 q['trueOrdinaryStarControls']=X;out.append(q);print(json.dumps(q),flush=True)
 print(json.dumps(dict(MATCH=True,exactConeDuals=len(out),positiveDualRows=sum(q['dualRows']for q in out),additionalOrdinaryPowers=sum(o['powers']for o in X))),flush=True)
