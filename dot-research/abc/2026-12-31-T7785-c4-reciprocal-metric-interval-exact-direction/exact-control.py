from runpy import run_path
from pathlib import Path
globals().update({k:v for k,v in run_path(str(Path(__file__).with_name("exact-direction-oracle.py"))).items() if not k.startswith("__")})
import json,sys
from fractions import Fraction as F
r=F(13,4);l=F(32403,10000);u=F(33167,10000);t=(r+1/r)/2;h=(r-1/r)/2
def instance(b,eps):
 return [[(z-eps,z+eps) for z in (m,t*m+b,t*m-b)] for m in [F(0),F(1)]]
def octbank(r,s):
 if s is None:a,c,b=1/r,r,F(0)
 else:
  a=(r*r+s*s)/(r*(1+s*s));c=(1+r*r*s*s)/(r*(1+s*s));b=(r*r-1)*s/(r*(1+s*s))
 return [[(z,z) for z in (m,c*m+b,a*m-b)] for m in map(F,[-3,-1,0,1,2,5])]
count=0
for rr in [F(1),F(3,2),F(13,4),F(4)]:
 for j in [None,F(0),F(1),F(-1),F(1,9),F(-2,3),F(71,3),F(-9,8)]:
  ans=fixed(rr,rows(octbank(rr,j)));assert ans is not None
  if j is None:assert ans==('infinity',)
  count+=1
# A pure calibration-fiber algebraic equality with cos(theta)=1/2 forces a quadratic root.
target=(2*t+h)/2;ans=fixed(r,[(1,0,0,0,-target),(-1,0,0,0,target)]);assert ans and ans[0]=='quadratic'
store=json.load(open(sys.argv[1]))
for K,delta in enumerate([F(-1,500),F(1,100)]):
 eps=F(1,100000);bank=instance(h+delta,eps);rr=rows(bank);assert not fixed(r,rr)
 bcert=store[K];out=replay(rr,l,u,bcert)
 assert out==([(69,14),(4,2)] if K==0 else [(1,0),(9,7)])
 own=t+(1+(h+delta)**2)/t;assert l+1/l<own<u+1/u
 if delta<0:
  p=(1+(h+delta)/h)/2;assert 0<p<1 and p*h+(1-p)*(-h)==h+delta
 print('true full trace',delta,out)
print(count,'positive rational and pole direction instances; isolated nonsquare angular equality returned',ans)
