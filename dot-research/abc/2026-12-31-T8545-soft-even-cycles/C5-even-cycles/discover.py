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
def main():
 den=10000000;rng=random.Random(1716076);R=[]
 def row(p):return [den*den,*[den*x for x in p],dot(p,p)]
 def ar(p):return [den,*p]
 for m in range(3,11):
  base=[[0,0,1],[0,0,-1]]
  for f,z in [(0,-.2),(.5,.2)]:
   for i in range(m):
    t=2*math.pi*(i+f)/m;base.append([.4*math.cos(t),.4*math.sin(t),z])
  n0=len(base);n=max(n0,16);stars=[]
  for i in range(m):
   a=2+i;aa=2+(i+1)%m;b=2+m+i;bb=2+m+(i+1)%m
   stars.append((mask((0,a,aa)),mask((1,b))));stars.append((mask((1,b,bb)),mask((0,aa))))
  for trial in itertools.count(1):
   P=[[round(den*x)+rng.randint(-80,80)for x in z]for z in base]
   P.extend([[rng.randint(-10000,10000)for _ in range(3)]for i in range(n-n0)])
   A=[ar(x)for x in P];Y=[row(x)for x in P]
   if any(not det(J)for J in C(A,4))or any(not det(J)for J in C(Y,5)):continue
   cert=[];ok=True;ch=row([0,0,0])
   for s,r in stars:
    w=s|r;J=[i for i in range(n)if w>>i&1];W=[Y[i]for i in J];d=det(W);assert d
    for j,k in enumerate(J):
     B=W.copy();B[j]=ch;z=det(B)
     if not z or (z*d>0)!=bool(s>>k&1):ok=False;break
     cert.append([w,k,z,d])
    if not ok:break
    for x in range(n):
     if w>>x&1:continue
     for j,k in enumerate(J):
      B=W.copy();B[j]=Y[x];z=det(B)
      if not z or (z*d>0)!=bool(s>>k&1):ok=False;break
     if not ok:break
    if not ok:break
   if ok:break
  R.append(dict(m=m,base_n=n0,n=n,den=den,P=P,stars=stars,center=[0,0,0],center_cert=cert,trials=trial))
  print('BANK',m,n0,n,'trials',trial,'strict_star_signs',2*m*(n-5)*5,'center',len(cert),flush=True)
 raw=json.dumps(R,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),flush=True)
 g=base64.b64encode(gzip.compress(raw.encode(),mtime=0)).decode();print('GZSIZE',len(g),'PARTS',(len(g)+44999)//45000,flush=True)
 for rr in sys.stdin:
  if rr.strip()=='END':break
  j=int(rr.split()[1]);print('GZCHUNK',j,g[45000*j:45000*(j+1)],flush=True)
if __name__=='__main__':main()
