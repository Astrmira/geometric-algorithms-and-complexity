"""Independent exact verification of full max-repair overlap C_n in actual
integer 3D norm lifts p(t)=(t,t^2,t^3), n>=7."""
import sys,itertools,math,collections,json,hashlib
from pathlib import Path
C=itertools.combinations
PER={n:[(p,-1 if sum(a>b for i,a in enumerate(p)for b in p[i+1:])%2 else 1)for p in itertools.permutations(range(n))]for n in (4,5)}
def det(A):
 s=0;n=len(A)
 for p,e in PER[n]:
  z=e
  for i,j in enumerate(p):z*=A[i][j]
  s+=z
 return s
def vand(J):
 return math.prod(b-a for a,b in C(J,2))
def mask(S):return sum(1<<i for i in S)
def bits(x,n):return tuple(i for i in range(n)if x>>i&1)
def check(n):
 V=range(n);P=[(t,t*t,t*t*t)for t in range(1,n+1)];A=[[1,*p]for p in P];Y=[[1,*p,sum(x*x for x in p)]for p in P]
 AD={J:det([A[j]for j in J])for J in C(V,4)};LD={J:det([Y[j]for j in J])for J in C(V,5)}
 assert all(v==vand(J)and v>0 for J,v in AD.items())
 for J,d in LD.items():
  ts=[j+1 for j in J];h2=sum(t*t for t in ts)+sum(a*b for a,b in C(ts,2));assert d==vand(ts)*(1+h2)>0
 def ornt(J):return (LD[tuple(sorted(J))]>0)^bool(sum(a>b for i,a in enumerate(J)for b in J[i+1:])%2)
 F={mask(f)for f in C(V,4)if len({ornt((*f,i))for i in V if i not in f})==1}
 E={mask(e)for f in F for e in C(bits(f,n),2)};T={mask(t)for f in F for t in C(bits(f,n),3)}
 assert len(E)==math.comb(n,2) and len(F)==math.comb(n,2)-n
 S={};CT=set()
 for J in C(V,6):
  co=[(-1)**i*LD[J[:i]+J[i+1:]]for i in range(6)];a=mask(x for x,z in zip(J,co)if z>0);b=mask(J)^a
  assert {a,b}=={mask(J[0::2]),mask(J[1::2])}
  S.setdefault(a,set()).add(b);S.setdefault(b,set()).add(a);CT.add(tuple(sorted((a,b))))
 assert set(S)=={mask(t)for t in C(V,3)}-T
 M={};dist=collections.Counter()
 for J in C(V,3):
  a,b,c=J;G=[list(range(a+1,b)),list(range(b+1,c)),list(range(c+1,n))+list(range(a))]
  s=mask(J)
  if min(map(len,G))==0:assert s not in S;continue
  expected={mask(x)for x in itertools.product(*G)};assert S[s]==expected
  R=(1<<n)-1
  for z in S[s]:R&=z
  assert R==mask(x[0]for x in G if len(x)==1)
  r=R.bit_count();dist[r]+=1
  if r==2:M[s]=R
 assert len(M)==n
 assert dist[0]==n*(n-7)*(n-8)//6 and dist[1]==n*(n-7)and dist[2]==n
 stars=[(mask((i,(i+2)%n,(i+4)%n)),mask(((i+1)%n,(i+3)%n)))for i in V];assert dict(stars)==M
 G={s:set()for s in M}
 for a,b in CT:
  if a in M and b in M:G[a].add(b);G[b].add(a)
 for i,(s,r)in enumerate(stars):
  assert G[s]=={stars[(i-1)%n][0],stars[(i+1)%n][0]}
  assert {t^r for t in T if t&r==r}=={1<<i for i in bits(s,n)}
 return dict(n=n,affine_det=len(AD),lift_det=len(LD),radon_33=len(CT),facets=len(F),B=len(S),B_by_r=dict(sorted(dist.items())),overlap_cycle_length=n)
def main():
 R=[]
 for n in range(7,18):
  x=check(n);R.append(x);print('MATCH',x,flush=True)
 raw=json.dumps(R,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),flush=True);print('RAW',raw,end='')
 if len(sys.argv)>1:
  M=json.loads(Path(sys.argv[1]).read_text());assert len(raw)==M['replay_bytes']and hashlib.sha256(raw.encode()).hexdigest()==M['replay_sha256']
if __name__=='__main__':main()
