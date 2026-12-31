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
 old=json.loads(sys.argv[1]);center=json.loads(sys.argv[2]);stars=[(mask(s),mask(r))for s,r in json.loads(sys.argv[3])];den=100000
 def normrow(p):
  return [den*den,*[den*x for x in p],dot(p,p)]
 def affine(p):return [den,*p]
 rows=[normrow(x)for x in old];R=normrow(center)
 checks=[]
 for s,r in stars:
  w=s|r;J=[i for i in range(8)if w>>i&1];A=[rows[i]for i in J];d=det(A);assert d
  for j,i in enumerate(J):
   B=A.copy();B[j]=R;z=det(B);assert z and (z*d>0)==bool(s>>i&1);checks.append([w,i,z,d])
 rng=random.Random(8308166)
 P=old.copy()
 for i in range(8):
  for trials in itertools.count(1):
   p=[x+rng.randint(-1200,1200)for x in center];row=normrow(p)
   if all(det([affine(x)for x in S]+[affine(p)])for S in C(P,3)) and all(det([normrow(x)for x in S]+[row])for S in C(P,4)):
    ok=True
    for s,r in stars:
     J=[j for j in range(8)if (s|r)>>j&1];A=[rows[j]for j in J];d=det(A)
     for j,k in enumerate(J):
      B=A.copy();B[j]=row;z=det(B)
      if not z or (z*d>0)!=bool(s>>k&1):ok=False;break
     if not ok:break
    if ok:P.append(p);print('ADD',len(P),p,trials,flush=True);break
 obj=dict(den=den,P=P,old_n=8,center=center,stars=[list(x)for x in stars],center_sign_cert=checks)
 raw=json.dumps(obj,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),flush=True);print('RAW',raw,end='')
if __name__=='__main__':main()
