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

import random
def wordstats(N,m):
 b=[m>>i&1 for i in range(N)];C0=sum(b);c=C0;depth=min(c,N-c);energy=0;score=0
 for bi in b:
  c1=c+(1 if not bi else -1);energy+=(c+c1-N)**2
  s=c1 if bi else N-c1;score+=s*(s-1)//2;c=c1;depth=min(depth,c,N-c)
 val=math.comb(N,3)-score;assert 24*val==N**3-N-3*energy
 return depth,val,energy
def bank_r1():
 N=13;best={}
 for m in range(1<<N):
  k,c,e=wordstats(N,m)
  if k>=2:best.setdefault(c,(m,k))
 return [(1,c,m,k)for c,(m,k)in sorted(best.items())]
def z_r1(m,N=13):
 Z=[[0,0,1]]
 for i in range(N):
  s=1 if m>>i&1 else-1;x=s;y=s*(2*i-N+1)
  for a in itertools.count(1):
   z=[x,y,-a]
   if all(det([*J,z]) for J in C(Z,2)):
    Z.append(z);break
 return Z
def z_r2(p,N=12):
 Z=[[0,1,0],[0,0,1]]
 for i in range(N):
  x=1 if i<p else-1
  for t in itertools.count(1):
   z=[x,-t,-t*t]
   if all(det([*J,z])for J in C(Z,2)):
    Z.append(z);break
 return Z
def sphrow(z,a):
 q=[a*x for x in z];s=dot(q,q);return (1+s,*[2*x for x in q],s-1)
def main():
 jobs=bank_r1()+[(2,p*(12-p),p,p)for p in range(2,7)]
 out=[];rng=random.Random(1613161312)
 for ii,(r,c,m,k)in enumerate(jobs):
  Z=z_r1(m)if r==1 else z_r2(m);assert len(Z)==14 and all(det(J)for J in C(Z,3))
  S,nD=positive_supports(Z,3);assert len(S)==c
  rep=sorted(set.intersection(*(set(i for i in range(14)if x>>i&1)for x in S)));assert rep==list(range(r))
  for trials in itertools.count(1):
   a=[rng.randint(1,10000)for z in Z];Y=[sphrow(z,t)for z,t in zip(Z,a)]+[(1,0,0,0,1),(1,0,0,0,-1)]
   if all(det(J)for J in C(Y,5)):break
  for pt in itertools.count(1):
   p=[rng.randint(1,300)for x in range(3)];R=sphrow(p,1)
   if all(det([*J,R])for J in C(Y,4)):break
  # Input exact, sphere and augmented-pole GP checked here; verifier reconstructs
  # actual physical norm-lift and tests its own full determinant catalogue.
  out.append(dict(r=r,target=c,parameter=m,depth=k,Z=Z,radial=a,pole_par=p,support_masks=sorted(S),sphere_trials=trials,pole_trials=pt))
  print('BANK',ii,'r',r,'target',c,'param',m,'depth',k,'trials',trials,pt,'maxZ',max(abs(x)for z in Z for x in z),flush=True)
 raw=json.dumps(out,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),flush=True)
 g=base64.b64encode(gzip.compress(raw.encode(),mtime=0)).decode();print('GZSIZE',len(g),'PARTS',(len(g)+44999)//45000,flush=True)
 for rr in sys.stdin:
  if rr.strip()=='END':break
  j=int(rr.split()[1]);print('GZCHUNK',j,g[45000*j:45000*(j+1)],flush=True)
if __name__=='__main__':main()
