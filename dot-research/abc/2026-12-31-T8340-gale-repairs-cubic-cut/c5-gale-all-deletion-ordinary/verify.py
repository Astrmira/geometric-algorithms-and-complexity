"""Independent exact replay of Gale-dual repair support extrema in real rational norm-lift stocks."""
import sys,itertools,math,json,gzip,base64,hashlib,collections
from pathlib import Path
from fractions import Fraction as F
C=itertools.combinations
def mask(X):return sum(1<<i for i in X)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def rowints(A):
 d=math.lcm(*(F(x).denominator for x in A))
 return tuple(int(d*x)for x in A)
# Fraction-free elimination, independent of any floating discovery.
def det(A):
 X=[list(r)for r in A];n=len(X);sg=1;last=1
 for j in range(n-1):
  ii=next((i for i in range(j,n)if X[i][j]),-1)
  if ii<0:return 0
  if ii!=j:X[j],X[ii]=X[ii],X[j];sg=-sg
  a=X[j][j]
  for i in range(j+1,n):
   b=X[i][j]
   for k in range(j+1,n):
    z=a*X[i][k]-b*X[j][k];q,r=divmod(z,last);assert not r;X[i][k]=q
   X[i][j]=0
  last=a
 return sg*X[n-1][n-1]
def minors(Y,k):
 D={}
 for J in C(range(len(Y)),k):
  s=det([Y[i]for i in J]);assert s;D[J]=s
 return D
def sg(D,J):
 return (D[tuple(sorted(J))]>0)^bool(sum(a>b for i,a in enumerate(J)for b in J[i+1:])%2)
def facets(Y,k,D):
 return {mask(J)for J in C(range(len(Y)),k-1)if len({sg(D,J+(x,))for x in range(len(Y))if x not in J})==1}
def positive_supports(Z,q):
 R=[rowints(z)for z in Z];D=minors(R,q);S=set()
 for J in C(range(len(Z)),q+1):
  z=[(-1)**i*D[J[:i]+J[i+1:]]for i in range(len(J))]
  if min(z)>0 or max(z)<0:S.add(mask(J))
 return S,len(D)
def sphere(p):
 s=1+dot(p,p);return [2*x/s for x in p]+[(s-2)/s]
def bounds(t,k):
 if t==1:assert k==1;return 2,2
 h=t//2
 lo=k*(t-1)+2
 hi=2*math.comb(h+k,k)if t%2 else math.comb(h+k,k)+math.comb(h+k-1,k)
 return lo,hi

def check(B):
 d,n,r,t=B['d'],B['n'],B['r'],B['t'];m=n-2;N=m-r;q=d-1
 V=[list(map(F,p))for p in B['dual_vertices']];I=[list(map(F,p))for p in B['dual_interiors']]
 assert len(V)==N and len(I)==r and t==m-d
 B0=[[F(1),*p]for p in V+I];D=minors([rowints(p)for p in B0],t+1)
 QF=facets([rowints(p)for p in B0[:N]],t+1,D)
 assert QF=={mask(x)for x in B['dual_facets']}
 U=(1<<m)-1;S={U^f for f in QF}
 assert S==set(B['support_masks'])
 radial=list(map(F,B['radial']));P0=[[c*x for x in z]for c,z in zip(radial,B['primitive'])]
 Y=[sphere(p)for p in P0]+[[F(0)]*q+[F(1)],[F(0)]*q+[F(-1)]]
 SD=minors([rowints([1,*y])for y in Y],d+1)
 E=mask((m,m+1));SS=set()
 for J0 in C(range(m),d):
  J=(*J0,m,m+1);co=[(-1)**i*SD[J[:i]+J[i+1:]]for i in range(d+2)];A=mask(x for x,z in zip(J,co)if z>0)
  if A in (E,mask(J0)):SS.add(mask(J0))
 assert SS==S
 R=[]
 # Choose both an extreme actual outsider and, when available, an interior
 # one, as the exact sphere pole. No new arbitrary pole is inserted.
 for pi in [0]+([N]if r else []):
  p=Y[pi];w=[x-int(i==d-1)for i,x in enumerate(p)];den=dot(w,w);assert den
  ids=[i for i in range(n)if i!=pi]
  Y1={i:[a-2*dot(Y[i],w)*b/den for a,b in zip(Y[i],w)]for i in ids}
  assert [a-2*dot(p,w)*b/den for a,b in zip(p,w)]==[F(0)]*q+[F(1)]
  P={i:[x/(1-y[-1])for x in y[:-1]]for i,y in Y1.items()}
  # Every physical affine d-tuple independent. Detect all directed circuits
  # with pair {u,v} on the forbidden inside side by actual rational cofactors,
  # with squared norm signs; avoid any use of expected dual support catalogue.
  AR={i:rowints([1,*P[i]])for i in ids};AD={}
  for J in C(ids,d):
   z=det([AR[i]for i in J]);assert z;AD[J]=z
  L={i:dot(x,x)for i,x in P.items()};Sdirect=set();cnt=0
  for J in C(ids,d+1):
   C0=[(-1)**j*AD[J[:j]+J[j+1:]]*AR[i][0]for j,i in enumerate(J)]
   gap=sum(c*L[i]for c,i in zip(C0,J));assert gap;cnt+=1
   h=mask(i for i,c in zip(J,C0)if c*gap>0)
   assert h.bit_count()>=2
   if h==E:Sdirect.add(mask(J)^h)
  # Independent exact comparison for EVERY deletion subset of physical outsiders.
  A=[i for i in range(m)if i!=pi];M=mask(A);miss=set();facemiss=set()
  # Direct Farkas survival: some obstruction support disjoint from deletion.
  # Enumerate its complete downset as independent Boolean zeta.
  for s in Sdirect:
   z=M^s;j=z
   while True:
    miss.add(j)
    if not j:break
    j=(j-1)&z
  # Enumerate all physical deletions. The independent Gale prediction tests
  # exactly whether this set is contained in one polar dual facet.
  hist=collections.Counter();minrepair=None;minsets=0;minimal=0;checks=0
  for J in range(1<<len(A)):
   z=mask(A[j]for j in range(len(A))if J>>j&1)
   survives=any(z&f==z for f in QF)
   assert survives==(z in miss);checks+=1
   if survives:hist[z.bit_count()]+=1
   else:
    sz=z.bit_count()
    if minrepair is None or sz<minrepair:minrepair=sz;minsets=1
    elif sz==minrepair:minsets+=1
    if all((z^(1<<i))in miss for i in A if z>>i&1):minimal+=1
  fcnt=collections.Counter();link=collections.Counter();allfaces=set()
  for f in QF:
   j=f
   while True:
    allfaces.add(j)
    if not j:break
    j=(j-1)&f
  for f in allfaces:
   fcnt[f.bit_count()]+=1
   if f>>pi&1:link[f.bit_count()-1]+=1
  for k in range(len(A)+1):assert hist[k]==fcnt[k]-link[k-1]
  # If the distinguished pole is interior, it lies in every augmented support;
  # this chart's direct ordinary pair-supports are exactly S minus the pole.
  if pi>=N:assert Sdirect=={s^(1<<pi)for s in S}
  # For a vertex pole, precisely positive supports containing the pole are
  # minimal BPCs in the augmented sphere coordinates with pair uv. Direct
  # obstruction supports agree with the complements of its antistar facets:
  assert Sdirect=={s^(1<<pi)for s in S if s>>pi&1}
  R.append(dict(d=d,augmented_n=n,r=r,t=t,mode=B['mode'],pole=pi,pole_kind=('vertex'if pi<N else'interior'),affine_det=len(AD),direct_circuits=cnt,directed_supports=len(Sdirect),deletions=checks,missing_hist=dict(sorted(hist.items())),minimum_repair=minrepair,min_repair_sets=minsets,minimal_repairs=minimal))
 return R
def main():
 if len(sys.argv)>1 and sys.argv[1]=='--raw':
  groups=[base64.b64decode(x)for x in sys.argv[2:]]
 else:
  P=Path(sys.argv[1]);M=json.loads(P.read_text());groups=[]
  for G in M['groups']:
   b=base64.b64decode(''.join((P.parent/f).read_text().strip()for f in G['files']),validate=True)
   x=gzip.decompress(b);assert len(x)==G['bytes']and hashlib.sha256(x).hexdigest()==G['sha256'];groups.append(b)
 R=[]
 for g in groups:
  for B in json.loads(gzip.decompress(g)):
   xs=check(B);R.extend(xs)
   for x in xs:print('MATCH',x,flush=True)
 raw=json.dumps(R,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),flush=True);print('RAW',raw,end='',flush=True)
 if len(sys.argv)>1 and sys.argv[1]!='--raw':assert len(raw)==M['replay_bytes']and hashlib.sha256(raw.encode()).hexdigest()==M['replay_sha256']
if __name__=='__main__':main()
