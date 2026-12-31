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
 d=4;v=5;n=10;den=100000000;weights=[7,2,2,2,2];W=sum(weights)
 # Unit regular tetra directions around the negative pole, with z coordinate -7/8:
 S=[[0,0,0,1]]+[[math.sqrt(5)*a/8,math.sqrt(5)*b/8,math.sqrt(5)*c/8,-7/8]for a,b,c in [(1,1,1),(1,-1,-1),(-1,1,-1),(-1,-1,1)]]
 S+= [[-x for x in z]for z in S[:]]
 # Choose chart pole at original first axis, so no pole coincides with a label.
 Y=[[z[1],z[2],z[3],z[0]]for z in S];base=[[round(den*x/(1-y[-1]))for x in y[:-1]]for y in Y]
 major=[]
 for u in range(1,1<<v):
  J=[i for i in range(v)if u>>i&1];s=2*sum(weights[i]for i in J)-W
  if s>0 and s<2*min(weights[i]for i in J):major.append(u)
 stars=[]
 for u in major:
  J=[i for i in range(v)if u>>i&1];I=[i for i in range(v)if not(u>>i&1)]
  stars.extend([(mask(J),mask(i+v for i in I)),(mask(i+v for i in J),mask(I))])
 expected=set()
 for j in range(v):
  I=[i for i in range(v)if i!=j]
  for z in range(1<<len(I)):
   s=sum(weights[i]*(1 if z>>h&1 else-1)for h,i in enumerate(I))
   if abs(s)<weights[j]:expected.add(mask(i if z>>h&1 else i+v for h,i in enumerate(I)))
 rng=random.Random(721852)
 for trial in itertools.count(1):
  P=[[x+rng.randint(-80,80)for x in p]for p in base];A=[[den,*p]for p in P];Y=[[den*den,*[den*x for x in p],dot(p,p)]for p in P]
  if any(not det(J)for J in C(A,4)):continue
  D={}
  for J in C(range(n),5):
   z=det([Y[i]for i in J])
   if not z:break
   D[J]=z
  if len(D)!=math.comb(n,5):continue
  def sg(J):return (D[tuple(sorted(J))]>0)^bool(sum(a>b for i,a in enumerate(J)for b in J[i+1:])%2)
  ok=True
  for s,r in stars:
   JJ=[i for i in range(n)if (s|r)>>i&1];base_s=sg(JJ)
   for x in range(n):
    if (s|r)>>x&1:continue
    for j,i in enumerate(JJ):
     j0=JJ.copy();j0[j]=x
     if (sg(j0)==base_s)!=bool(s>>i&1):ok=False;break
    if not ok:break
   if not ok:break
  if not ok:continue
  if facets(Y,5,D)!=expected:continue
  break
 obj=dict(weights=weights,den=den,P=P,major=major,stars=stars,facets=sorted(expected),trial=trial)
 raw=json.dumps(obj,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),flush=True);print('RAW',raw,end='')
if __name__=='__main__':main()
