import sys,json,math,itertools,random,hashlib
from pathlib import Path
C=itertools.combinations
sys.path.insert(0,sys.argv[1]);from core import det,dot
def test(P,d):
 n=len(P);A=[[1,*p,dot(p,p)]for p in P];J=list(C(range(n),d+1));I={L:i for i,L in enumerate(J)};ds=[det([A[i]for i in L])for L in J]
 if not all(ds):return None
 # u=0, v=1; each circuit has 2+d sign partition with u,v same side iff conformal pair.
 R=set(range(2,n));supports=[]
 for W in C(range(2,n),d):
  L=(0,1)+W;co=[(-1)**i*ds[I[L[:i]+L[i+1:]]]for i in range(d+2)];assert all(co)
  if (co[0]>0)==(co[1]>0) and all((x>0)!=(co[0]>0)for x in co[2:]):
   supports.append(W);R.intersection_update(W)
 return R,supports,len(J)
def gen(d,n,seed):
 rng=random.Random(seed);q=d-1;scale=10**9
 # Orthogonal chart directions in last d−1 coordinates, rotate the north pole
 # away from any basis direction using a rational 3-4-5 rotation for q>=2.
 basis=[[int(i==j)for j in range(q)]for i in range(q)]
 if q>=2:
  basis[0]=[0.0]*q;basis[0][0]=.6;basis[0][-1]=.8
  basis[-1]=[0.0]*q;basis[-1][0]=-.8;basis[-1][-1]=.6
 # d=2 case directly use points on both sides of line uv on S1.
 for attempt in range(1000):
  P=[[scale]+[0]*(q-1),[-scale]+[0]*(q-1)]
  v0=basis[:]
  for j in range(n-2-q):
   a=[-.3-rng.random()for i in range(q)];u=[sum(a[k]*basis[k][i]for k in range(q))for i in range(q)];r=math.sqrt(sum(x*x for x in u));v0=v0+[list(x/r for x in u)]
  for u in v0:
   if q==1:
    # chart not exactly at north pole; small first-coordinate angle keeps projection sign.
    h=.12*(1+0.1*rng.random())*(1 if rng.random()<.5 else -1);v=[h,math.copysign(math.sqrt(1-h*h),u[0])]
   else:
    h=(rng.random()-.5)*.02;w=[x+(rng.random()-.5)*.003 for x in u];r=math.sqrt(sum(x*x for x in w));v=[h]+[x*math.sqrt(1-h*h)/r for x in w]
   den=1-v[-1];assert den>0
   p=[int(round(scale*x/den))for x in v[:-1]]
   # perturb in chart rational integer grid to avoid projection/sphere degeneracies.
   p=[x+rng.randrange(-30,31)for x in p];P.append(p)
  if len(set(map(tuple,P)))!=n:continue
  z=test(P,d)
  if z is None:continue
  R,S,nb=z;expected=set(range(2,2+q if n>d+2 else n))
  if R==expected and S:
   return dict(d=d,n=n,P=P,repair=sorted(R),supports=[list(x)for x in S],checked_bases=nb,attempt=attempt+1)
 raise AssertionError((d,n))
R=[]
for d in range(2,7):
 for n in [d+2,d+3,d+6]:
  z=gen(d,n,813+d*100+n);R.append(z);print('PASS',d,n,len(z['repair']),len(z['supports']),z['attempt'],flush=True)
raw=json.dumps(R,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),flush=True);print('RAW',raw,end='')
