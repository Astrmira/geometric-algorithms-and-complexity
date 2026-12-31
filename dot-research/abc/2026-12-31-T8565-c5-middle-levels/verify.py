"""Independent exact integer sign elimination (positive row scaling and GCD).
Checks all physical determinants, facets, circuits, minimal noncaps, maximal
cores, and precise middle-level graph. No floating arithmetic."""
import sys,json,math,itertools,collections,hashlib
from pathlib import Path
C=itertools.combinations
def mask(a):return sum(1<<i for i in a)
def bits(x,n):return tuple(i for i in range(n)if x>>i&1)
def sign_det(A):
 X=[list(r)for r in A];n=len(X);ans=1
 for j in range(n):
  t=next((i for i in range(j,n)if X[i][j]),-1)
  if t<0:return 0
  if t!=j:X[t],X[j]=X[j],X[t];ans=-ans
  p=X[j][j];ans*=1 if p>0 else-1
  for i in range(j+1,n):
   q=X[i][j]
   if not q:continue
   g=math.gcd(p,q);a=abs(p)//g;b=(q//g)*(1 if p>0 else-1)
   # Row i multiplied by positive a then subtract b times row j.
   z=[a*X[i][h]-b*X[j][h]for h in range(j+1,n)];g=math.gcd(*z)
   if not g:return 0
   X[i][j]=0
   for h,x in enumerate(z,j+1):X[i][h]=x//g
 return ans
def check(X):
 k,d,n,q=X['k'],X['d'],X['n'],X['den'];P=X['P'];v=d+1;assert d==2*k-2 and n==2*v
 A=[[q,*p]for p in P];Y=[[q*q,*[q*x for x in p],sum(x*x for x in p)]for p in P]
 AD={J:sign_det([A[i]for i in J])for J in C(range(n),d)};D={J:sign_det([Y[i]for i in J])for J in C(range(n),d+1)}
 assert all(AD.values())and all(D.values())
 def sg(J):
  return D[tuple(sorted(J))]*(-1 if sum(i>j for a,i in enumerate(J)for j in J[a+1:])%2 else 1)
 expected={mask((*I,*(j+v for j in J)))for I in C(range(v),k-1)for J in C([j for j in range(v)if j not in I],k-1)}
 F={mask(J)for J in C(range(n),d)if len({sg((*J,x))for x in range(n)if x not in J})==1}
 assert F==expected and len(F)==k*math.comb(v,k-1)
 M={}
 for I in C(range(v),k-1):
  I=set(I);J=set(range(v))-I
  M[mask(i+v for i in J)]=mask(I);M[mask(J)]=mask(i+v for i in I)
 assert len(M)==2*math.comb(v,k-1)
 cert=0;stars=collections.defaultdict(list)
 for s,r in M.items():
  w=s|r;J=list(bits(w,n));base=sg(J)
  for x in range(n):
   if w>>x&1:continue
   for j,i in enumerate(J):
    JJ=J.copy();JJ[j]=x;assert (sg(JJ)==base)==bool(s>>i&1);cert+=1
  fs={w^1<<i for i in bits(s,n)};assert fs<=F
  assert {f for f in F if f&r==r}==fs
  for f in fs:stars[f].append(s)
 assert set(stars)==F and all(len(z)==2 for z in stars.values())
 # Actual complete signed Radon catalogue, independent of star sign rules.
 R={};pairs=set()
 for J in C(range(n),d+2):
  co=[(-1)**i*D[J[:i]+J[i+1:]]for i in range(d+2)];a=mask(x for x,z in zip(J,co)if z>0);b=mask(J)^a
  assert min(a.bit_count(),b.bit_count())>=2
  R.setdefault(a,set()).add(b);R.setdefault(b,set()).add(a)
  if a in M and b in M:pairs.add(tuple(sorted((a,b))))
 # All minimal missing caps are exactly inclusion-minimal Radon sides.
 actual={};mins={}
 for s,S in R.items():
  t=(s-1)&s;mi=True
  while t:
   if t in R:mi=False;break
   t=(t-1)&s
  if not mi:continue
  r=(1<<n)-1
  for z in S:r&=z
  kk=s.bit_count();rr=r.bit_count();assert rr<=d-kk+1
  mins[s]=(rr,len(S))
  if rr==d-kk+1:actual[s]=r
 assert actual==M
 for s,r in M.items():
  w=s|r;assert R[s]=={r|1<<x for x in range(n)if not(w>>x&1)}
 # Entire overlap graph equals middle levels: one side labels S all B,
 # other S all A; core index sets must be disjoint to share a facet.
 G={s:set()for s in M}
 for a,b in pairs:G[a].add(b);G[b].add(a)
 for s,r in M.items():
  # direct expected adjacency via opposite core containment (which is
  # precisely incidence of a (k-1)-set in a complementary k-set index set).
  exp={t for t,z in M.items()if s&t==0 and r&t==r and z&s==z}
  assert G[s]==exp and len(G[s])==k and {i for f in F if s in stars[f]for i in stars[f]if i!=s}==exp
 # Middle-level graph is connected and girth exactly six.
 start=next(iter(G));seen={start};todo=[start]
 while todo:
  a=todo.pop()
  for b in G[a]-seen:seen.add(b);todo.append(b)
 assert seen==set(G)
 girth=0
 for a,b in sorted(pairs):
  Q=collections.deque([a]);dist={a:0}
  while Q:
   z=Q.popleft()
   for y in G[z]:
    if (z,y)in ((a,b),(b,a))or y in dist:continue
    dist[y]=dist[z]+1;Q.append(y)
  if b in dist:
   g=dist[b]+1;assert g>=6;girth=g if not girth else min(girth,g)
 assert girth==6 and len(pairs)==len(F)
 return dict(k=k,d=d,n=n,affine_det=len(AD),normlift_det=len(D),facets=len(F),max_stars=len(M),all_minimal_noncaps=len(mins),overlap_edges=len(pairs),overlap_degree=k,overlap_girth=girth,star_exterior_signs=cert,actual_Radon_sets=math.comb(n,d+2),capacity_tight=True)
def main():
 if sys.argv[1]=='--raw':raw0=sys.argv[2].encode()
 else:
  P=Path(sys.argv[1]);M=json.loads(P.read_text());raw0=(P.parent/M['raw_file']).read_bytes();assert len(raw0)==M['raw_bytes']and hashlib.sha256(raw0).hexdigest()==M['raw_sha256']
 R=[]
 for x in json.loads(raw0):
  q=check(x);R.append(q);print('MATCH',q,flush=True)
 raw=json.dumps(R,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),flush=True);print('RAW',raw,end='')
 if sys.argv[1]!='--raw':assert len(raw)==M['replay_bytes']and hashlib.sha256(raw.encode()).hexdigest()==M['replay_sha256']
if __name__=='__main__':main()
