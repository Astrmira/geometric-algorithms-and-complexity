from pathlib import Path
from functools import cmp_to_key
from itertools import combinations
import hashlib,json,tempfile,sys
from geometry import cross,orient,verify,types
from build import build,MASKS,T
P=Path(__file__).resolve().parent
def sha(f):
 H=hashlib.sha256()
 with Path(f).open('rb')as r:
  while True:
   b=r.read(1<<20)
   if not b:break
   H.update(b)
 return H.hexdigest()
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def htype(H,p):
 D=sub(H[3],p);A=[]
 for i,h in enumerate(H):
  z=sub(h,p)
  if i==3:A.append((i,1,(-D[0],-D[1])));continue
  x=cross(D,z);assert x
  A.append((i,0 if x>0 else 1,z if x>0 else(-z[0],-z[1])))
 def cmp(a,b):
  if a[0]==b[0]:return 0
  q=cross(a[2],b[2]);assert q
  return -1 if q>0 else 1
 A.sort(key=cmp_to_key(cmp));assert A[-1][0]==3
 h=[None]*6
 for j,(i,e,z)in enumerate(A):h[i]=2*j+e
 return [x[2]for x in T].index(tuple(h))
def actual():
 R=json.loads((P/'fixed26.json').read_text());X=[tuple(int(v,16)for v in a)for a in R['physical_points_hex']];H=X[:6];Q=X[6:];D=sub(H[0],H[3])
 assert Q==sorted(Q,key=lambda p:cross(p,D))
 assert verify(X,False)=={'points':32,'triples':4960,'convexity':6,'inner_pairs':325}
 mask=[]
 for i,j in combinations(range(26),2):
  S=[k for k,h in enumerate(H)if orient(Q[i],Q[j],h)<0];assert S==list(range(S[0],S[-1]+1))
  mask.append([i,j,MASKS.index((S[0]-1,S[-1]))])
 assert R['mask']==mask and R['types']==[htype(H,p)for p in Q]
 assert R['sign']==[[i,j,k,orient(Q[i],Q[j],Q[k])]for i,j,k in combinations(range(26),3)]
 return R
def clauses(f):
 L=json.loads((P/'fixed26.model.json').read_text())['model'];D={abs(x):x>0 for x in L};n=0
 with f.open()as F:
  for z in F:
   if z.startswith('p'):
    a,b,num,N=z.split();assert int(num)==18784 and int(N)==1048566;continue
   x=list(map(int,z.split()));assert x[-1]==0 and any(D[abs(y)]==(y>0)for y in x[:-1]);n+=1
 assert n==1048566
if __name__=='__main__':
 M=json.loads((P/'manifest.json').read_text())
 for f,v in M['files'].items():assert (P/f).stat().st_size==v['bytes']and sha(P/f)==v['sha256']
 actual()
 if '--existing' in sys.argv:
  a=P/'fixed26.cnf';b=P/'free27.cnf';assert sha(a)==M['fixed26_cnf_sha256']and sha(b)==M['free27_cnf_sha256'];clauses(a)
 else:
  with tempfile.TemporaryDirectory()as d:
   a=Path(d)/'fixed26.cnf';b=Path(d)/'free27.cnf'
   build(26,a,str(P/'fixed26.json'));assert sha(a)==M['fixed26_cnf_sha256'];clauses(a)
   build(27,b);assert sha(b)==M['free27_cnf_sha256']
 print('MATCH actual32 point control, 1048566 complete SAT clauses, deterministic n27 necessary formula SHA, no n27 result asserted',flush=True)
