
import math,itertools,random,json,base64,gzip,hashlib,time
from fractions import Fraction as F
from functools import cmp_to_key
C=itertools.combinations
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
def introw(r):
 d=math.lcm(*(F(x).denominator for x in r))
 return tuple(int(d*x)for x in r)
def actual(Y,d):
 V=tuple(range(len(Y)));D={J:det([Y[i]for i in J])for J in C(V,d+1)}
 assert all(D.values());assert all(r[0]>0 and sum(x*x for x in r[1:])==r[0]*r[0]for r in Y)
 def sg(J):return (D[tuple(sorted(J))]>0)^(sum(a>b for i,a in enumerate(J)for b in J[i+1:])&1)
 Q={J for J in C(V,d)if len({sg(J+(x,))for x in V if x not in J})==1}
 return Q,D
def join_expected(d,m):
 S=tuple(range(d-1));L=tuple(range(d-1,d-1+m))
 return {tuple(sorted((*a,*b)))for a in C(S,d-2)for b in [tuple(sorted((L[i],L[(i+1)%m])))for i in range(m)]}
def discover():
 rng=random.Random(63193);R=[];den=10**6
 for d,m in ((3,3),(3,4),(3,6),(5,3),(5,4),(5,6),(6,3),(6,5),(7,3),(7,5),(8,3),(8,7)):
  k=d-1;sc=math.sqrt(k/(k-1));Y0=[]
  for i in range(k):
   z=[sc*(1 if i<=j else -(j+1)if i==j+1 else 0)/math.sqrt((j+1)*(j+2))for j in range(k-1)]
   Y0.append(z+[0,0])
  for i in range(m):Y0.append([0]*(d-2)+[math.cos(.129+2*math.pi*i/m),math.sin(.129+2*math.pi*i/m)])
  exp=join_expected(d,m)
  for trial in range(1000):
   Y=[]
   for y in Y0:
    x=[round(den*v/(1-y[-1]))+rng.randrange(-6,7)for v in y[:-1]];ss=sum(t*t for t in x);Y.append((den*den+ss,*[2*den*t for t in x],ss-den*den))
   if any(det([Y[i]for i in J])==0 for J in C(range(len(Y)),d+1)):continue
   Q,D=actual(Y,d)
   if Q==exp:R.append(dict(d=d,m=m,Y=Y,trial=trial+1));break
  else:raise AssertionError((d,m))
 return R
def solve(A,b):
 X=[list(r)+[q]for r,q in zip(A,b)];n=len(X)
 for i in range(n):
  j=next((j for j in range(i,n)if X[j][i]),-1)
  if j<0:return None
  X[j],X[i]=X[i],X[j];v=X[i][i];X[i]=[x/v for x in X[i]]
  for j in range(n):
   if i==j:continue
   v=X[j][i]
   if v:X[j]=[a-v*b for a,b in zip(X[j],X[i])]
 return [r[-1]for r in X]
def project(Y,S,d):
 P=[[F(x,r[0])for x in r[1:]]for r in Y];a=S[0]
 M=[[P[b][k]-P[a][k]for b in S[1:]]for k in range(d)]
 for ids in C(range(d),d-2):
  A=[M[k]for k in ids]
  if solve(A,[F(0)]*(d-2))is not None:break
 else:raise AssertionError
 Z={}
 for x in range(len(Y)):
  if x in S:continue
  w=[p-q for p,q in zip(P[x],P[a])];alpha=solve(A,[w[k]for k in ids]);assert alpha is not None
  Z[x]=introw([w[k]-sum(a*b for a,b in zip(M[k],alpha))for k in range(d)if k not in ids])
 return Z
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def cyclic(Z):
 def half(a):return int(a[1]<0 or a[1]==0 and a[0]<0)
 def cmp(x,y):
  a,b=Z[x],Z[y]
  if half(a)!=half(b):return -1 if half(a)<half(b) else 1
  z=cross(a,b);assert z;return -1 if z>0 else 1
 return sorted(Z,key=cmp_to_key(cmp))
def canon(z):
 i=z.index(min(z));v=tuple(z[i:]+z[:i]);return min(v,v[:1]+v[:0:-1])
def chart(Y,d):
 for t in range(100):
  p=[11+6*j+t*(j+1)for j in range(d-1)];ss=sum(x*x for x in p);pole=(1+ss,*[2*x for x in p],ss-1)
  if all(det([Y[j]for j in J]+[pole])for J in C(range(len(Y)),d)):break
 else:raise AssertionError
 p=[F(x,pole[0])for x in pole[1:]];v=[x-int(i==d-1)for i,x in enumerate(p)];ss=sum(x*x for x in v);A=[];L=[]
 for row in Y:
  y=list(map(F,row[1:]));k=2*sum(x*t for x,t in zip(y,v))/ss;z=[x-k*t for x,t in zip(y,v)];w=F(row[0]);b=w-z[-1];assert b>0
  q=[x/b for x in z[:-1]];r=sum(t*t for t in q);assert r==(w+z[-1])/b
  A.append(introw([1,*q]));L.append(introw([1,*q,r]))
 assert all(det([A[j]for j in J])for J in C(range(len(Y)),d))
 signs=set()
 for J in C(range(len(Y)),d+1):
  a=det([Y[i]for i in J]);b=det([L[i]for i in J]);assert a and b;signs.add((a>0)==(b>0))
 assert len(signs)==1
 return math.comb(len(Y),d),math.comb(len(Y),d+1)
def check(X):
 d=X['d'];m=X['m'];Y=X['Y'];Q,D=actual(Y,d);assert Q==join_expected(d,m)
 S=tuple(range(d-1));L=tuple(range(d-1,d-1+m));Z=project(Y,S,d);assert canon(cyclic(Z))==canon(list(L))
 pos=set()
 for a,b,c in C(L,3):
  p,q,r=cross(Z[b],Z[c]),-cross(Z[a],Z[c]),cross(Z[a],Z[b])
  assert p and q and r
  if min(p,q,r)>0 or max(p,q,r)<0:pos.add((a,b,c))
 assert pos;R=set.intersection(*(set(x)for x in pos))
 cz=[]
 for i,v in enumerate(L):
  p,q=L[i-1],L[(i+1)%m]
  assert {f for f in Q if v in f}=={tuple(sorted((*e,v,x)))for e in C(S,d-2)for x in (p,q)}
  J=tuple(sorted((*S,v,p,q)));z=[(-1)**i*D[J[:i]+J[i+1:]]for i in range(len(J))];A={x for x,y in zip(J,z)if y>0};B=set(J)-A
  if set(S) in (A,B):
   assert v in R;plus=[x for x in L if x!=v and cross(Z[v],Z[x])>0];minus=[x for x in L if x!=v and cross(Z[v],Z[x])<0]
   assert pos=={tuple(sorted((v,a,b)))for a in plus for b in minus}
   cz.append(33)
  else:assert {p,q} in (A,B)and v not in R;cz.append(24)
 a,b=chart(Y,d)
 return dict(d=d,m=m,n=len(Y),sphere_det=len(D),facets=len(Q),chart_affine=a,chart_lift=b,quotient_pairs=math.comb(m,2),supports=len(pos),repair_core=sorted(R),degree_page_types=cz)
from pathlib import Path
import sys
p=Path(sys.argv[1] if len(sys.argv)>1 else 'manifest.json');M=json.loads(p.read_text());root=p.parent
raw=gzip.decompress(base64.b64decode((root/M['raw_file']).read_text().strip()));assert len(raw)==M['raw_bytes'] and hashlib.sha256(raw).hexdigest()==M['raw_sha256']
t0=time.time();R=json.loads(raw);Y=[check(x)for x in R]
for x,y in zip(R,Y):print('CASE',x['d'],x['m'],x['trial'],y['degree_page_types'],y['supports'],flush=True)
A=(json.dumps(R,sort_keys=True,separators=(',',':'))+'\n').encode();B=(json.dumps(Y,sort_keys=True,separators=(',',':'))+'\n').encode()
print("TOTAL",len(R),sum(x['sphere_det']for x in Y),sum(x['chart_affine']for x in Y),sum(x['chart_lift']for x in Y),sum(x['facets']for x in Y),sum(x['quotient_pairs']for x in Y),sum(len(x['degree_page_types'])for x in Y),sum(x['degree_page_types'].count(33)for x in Y),sum(x['degree_page_types'].count(24)for x in Y),round(time.time()-t0,3),flush=True)
assert B==gzip.decompress(base64.b64decode((root/M['replay_file']).read_text().strip())) and len(B)==M['replay_bytes'] and hashlib.sha256(B).hexdigest()==M['replay_sha256']
print('VERIFIED',len(Y),hashlib.sha256(B).hexdigest(),flush=True)
