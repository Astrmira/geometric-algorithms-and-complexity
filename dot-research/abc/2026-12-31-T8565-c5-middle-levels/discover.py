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

import numpy as np,random
def main():
 den=10**8;rng=random.Random(5003);out=[]
 for k in (3,4,5):
  d=2*k-2;v=d+1;n=2*v;U=(1<<n)-1
  u=np.ones(v)/np.sqrt(v);e=np.zeros(v);e[-1]=1;w=u-e;H=np.eye(v)-2*np.outer(w,w)/sum(w*w);V=(H[:d,:]*np.sqrt(v/d)).T
  Y=np.concatenate([V,-V],axis=0);P0=Y[:,:-1]/(1-Y[:,-1:])
  base=[[round(float(x)*den)for x in p]for p in P0]
  stars=[]
  for I in C(range(v),k-1):
   I=set(I);J=set(range(v))-I
   stars.append((mask(j+v for j in J),mask(I)));stars.append((mask(J),mask(j+v for j in I)))
  expected={mask((*I,*(j+v for j in J)))for I in C(range(v),k-1)for J in C([j for j in range(v)if j not in I],k-1)}
  for trial in itertools.count(1):
   P=[[x+rng.randint(-150,150)for x in p]for p in base]
   A=[[den,*p]for p in P];Y=[[den*den,*[den*x for x in p],dot(p,p)]for p in P]
   if any(not det(J)for J in C(A,d)):continue
   D={}
   for J in C(range(n),d+1):
    z=det([Y[i]for i in J])
    if not z:break
    D[J]=z
   if len(D)!=math.comb(n,d+1):continue
   def sg(J):return (D[tuple(sorted(J))]>0)^bool(sum(a>b for i,a in enumerate(J)for b in J[i+1:])%2)
   ok=True
   for s,r in stars:
    W=s|r;JJ=[i for i in range(n)if W>>i&1];ds=sg(JJ)
    for x in range(n):
     if W>>x&1:continue
     for j,i in enumerate(JJ):
      J=JJ.copy();J[j]=x
      if (sg(J)==ds)!=bool(s>>i&1):ok=False;break
     if not ok:break
    if not ok:break
   if not ok:continue
   for f in expected:
    J=[i for i in range(n)if f>>i&1]
    if len({sg((*J,x))for x in range(n)if not(f>>x&1)})!=1:ok=False;break
   if ok:break
  out.append(dict(k=k,d=d,n=n,den=den,P=P,trials=trial))
  print('BANK',k,d,n,'trials',trial,'stars',len(stars),'facets',len(expected),'det',len(D),'maxp',max(abs(a)for p in P for a in p),flush=True)
 raw=json.dumps(out,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),flush=True);print('RAW',raw,end='',flush=True)
if __name__=='__main__':main()
