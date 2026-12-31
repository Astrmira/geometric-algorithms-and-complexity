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
 n=10;d=4;v=5;P=X['P'];q=X['den'];w=X['weights'];U=(1<<n)-1
 A=[[q,*p]for p in P];Y=[[q*q,*[q*x for x in p],sum(x*x for x in p)]for p in P]
 AD={J:sign_det([A[i]for i in J])for J in C(range(n),4)};D={J:sign_det([Y[i]for i in J])for J in C(range(n),5)};assert all(AD.values())and all(D.values())
 def sg(J):return D[tuple(sorted(J))]*(-1 if sum(i>j for a,i in enumerate(J)for j in J[a+1:])%2 else 1)
 F={mask(J)for J in C(range(n),4)if len({sg((*J,x))for x in range(n)if x not in J})==1}
 W=sum(w);major=[]
 for z in range(1,1<<v):
  s=2*sum(w[i]for i in bits(z,v))-W
  if s>0 and s<2*min(w[i]for i in bits(z,v)):major.append(z)
 assert major==X['major']
 expected=set()
 for j in range(v):
  I=[i for i in range(v)if i!=j]
  for z in range(1<<len(I)):
   s=sum(w[i]*(1 if z>>h&1 else-1)for h,i in enumerate(I))
   if abs(s)<w[j]:expected.add(mask(i if z>>h&1 else i+v for h,i in enumerate(I)))
 assert F==expected==set(X['facets'])
 M={}
 for z in major:
  J=bits(z,v);I=bits(((1<<v)-1)^z,v)
  M[mask(J)]=mask(i+v for i in I);M[mask(i+v for i in J)]=mask(I)
 assert M==dict(X['stars'])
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
 R={};pairs=set()
 for J in C(range(n),6):
  co=[(-1)**i*D[J[:i]+J[i+1:]]for i in range(6)];a=mask(x for x,z in zip(J,co)if z>0);b=mask(J)^a
  assert min(a.bit_count(),b.bit_count())>=2
  R.setdefault(a,set()).add(b);R.setdefault(b,set()).add(a)
  if a in M and b in M:pairs.add(tuple(sorted((a,b))))
 actual={};mins={}
 for s,S in R.items():
  t=(s-1)&s;mi=True
  while t:
   if t in R:mi=False;break
   t=(t-1)&s
  if not mi:continue
  r=U
  for z in S:r&=z
  kk=s.bit_count();rr=r.bit_count();assert rr<=5-kk;mins[s]=(rr,len(S))
  if rr==5-kk:actual[s]=r
 assert all(actual[s]==r for s,r in M.items())
 for s,r in M.items():assert R[s]=={r|1<<x for x in range(n)if not((s|r)>>x&1)}
 G={s:set()for s in M}
 for a,b in pairs:G[a].add(b);G[b].add(a)
 for s,r in M.items():
  exp={t for t,z in M.items()if s&t==0 and r&t==r and z&s==z};assert G[s]==exp
  assert len(exp)==(1 if s.bit_count()==2 else 4)
 return dict(facets=len(F),known_star_facets=len(stars),designated_stars=len(M),all_max_stars=len(actual),all_minimal_noncaps=len(mins),all_max_list=sorted(actual.items()),designated_edges=sorted(sorted(e)for e in pairs),designated_degree_counts=dict(collections.Counter(map(len,G.values()))),star_exterior_signs=cert,affine_det=len(AD),lift_det=len(D))
def main():
 if sys.argv[1]=='--data':raw0=sys.argv[2].encode()
 else:
  P=Path(sys.argv[1]);M=json.loads(P.read_text());raw0=(P.parent/M['raw_file']).read_bytes();assert len(raw0)==M['raw_bytes']and hashlib.sha256(raw0).hexdigest()==M['raw_sha256']
 R=check(json.loads(raw0));raw=json.dumps(R,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest());print('RAW',raw,end='')
 if sys.argv[1]!='--data':assert len(raw)==M['replay_bytes']and hashlib.sha256(raw.encode()).hexdigest()==M['replay_sha256']
if __name__=='__main__':main()
