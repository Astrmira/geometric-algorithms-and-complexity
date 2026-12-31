"""Recompute every exact rational coordinate-projection margin in a true-stock bundle. Input .b64 stocks, optional --json prints complete tables. Standard library only."""
import base64,lzma,json,sys,math,hashlib,pathlib,itertools
from fractions import Fraction as F
if not __debug__:raise RuntimeError("Do not use -O")
from fractions import Fraction as F
from functools import lru_cache
def at_lohi(x):
 s=sum((-1)**i*x**(2*i+1)/(2*i+1) for i in range(22));return s,s+x**45/45
a,b=at_lohi(F(1,5));c,d=at_lohi(F(1,239));ten=10**18
pl=F(3141592653589793238,ten);ph=pl+F(1,ten)
assert pl<16*a-4*d<16*b-4*c<ph
def floorF(x):return x.numerator//x.denominator
def roundbounds(x,r):
 scale=10**24
 return F(floorF((x-r)*scale),scale),F(-floorF(-(x+r)*scale),scale)
@lru_cache(None)
def cb(t):
 assert 0<t<1
 if t==F(1,2):return F(0),F(0)
 if t>F(1,2):
  l,h=cb(1-t);return -h,-l
 x=(pl+ph)*t/2;dr=(ph-pl)*t/2
 # Taylor's inequality on the exact rational midpoint, and the Lipschitz
 # error dr for replacing the unknown true angle by that midpoint.
 sin0=sum((-1)**j*x**(2*j+1)/math.factorial(2*j+1) for j in range(15))
 cos0=sum((-1)**j*x**(2*j)/math.factorial(2*j) for j in range(15))
 sl,sh=roundbounds(sin0,dr+x**30/math.factorial(30))
 cl,ch=roundbounds(cos0,dr+x**29/math.factorial(29))
 assert sl>0
 values=[v/h for v in (cl,ch) for h in (sl,sh)]
 return min(values),max(values)


def gaps(B):
 d=B['stock'];P=[list(map(F,u)) for u in B['strict_lp_points']];h=list(map(F,d['h']));Y=list(map(F,d['Y']));r,t,rev=d['metric'];r,t=F(r),F(t);D=r*(1+t*t);a=(r*r+t*t)/D;c=(1+r*r*t*t)/D;b=(r*r-1)*t/D
 if rev:a,c=c,a
 J=d['gaps'];X=[sum((v for j,v in zip(J,h) if j<i),F(0)) for i in range(8)]
 out=[]
 for f,e,k,ss in sorted(d['caps']):
  j=28*f+e;u,v=list(itertools.combinations(range(8),2))[e];m0=(Y[v]-Y[u])/(X[v]-X[u]);m=(m0,c*m0+b,a*m0-b)[f];s=F(ss)
  # Deterministic all-rational dyadic bisection; never use a libm estimate in public hashes.
  low,hi=F(0),F(1)
  for it in range(51):
   mid=(low+hi)/2;L,U=cb(mid)
   if m>-L:low=mid
   elif m<-U:hi=mid
   else:break
  assert low<hi
  idx=max(range(len(P)),key=lambda n:P[n][j] if k else -P[n][j]);y=P[idx][j];tail=(y-s if k else s-y);entr=(s-hi if k else low-s)
  assert tail>0 and entr>0
  out.append([f,e,k,idx,str(s),str(y),str(low),str(hi),str(tail),str(entr),str(tail+entr)])
 assert len(out)==162;return out
def rowsum(z):
 return hashlib.sha256((json.dumps(z,separators=(',',':'))+chr(10)).encode()).hexdigest()
def main(B):
 R=gaps(B);print(B['stock']['path'],rowsum(R),min(F(x[10]) for x in R),min(F(x[9]) for x in R),min(F(x[8]) for x in R),len(R),flush=True)
 if '--json' in sys.argv:print(json.dumps(R,separators=(',',':')))
if __name__=='__main__':
 for p in sys.argv[1:]:
  if p!='--json':main(json.loads(lzma.decompress(base64.b64decode(b''.join(pathlib.Path(p).read_bytes().split()),validate=True))))
