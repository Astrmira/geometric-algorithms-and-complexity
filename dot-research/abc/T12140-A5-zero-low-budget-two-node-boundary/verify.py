from fractions import Fraction as F
import json
checks=0
def eq(a,b):global checks;assert a==b,(a,b);checks+=1
def gt(a,b):global checks;assert a>b,(a,b);checks+=1
def ge(a,b):global checks;assert a>=b,(a,b);checks+=1
stats=dict(receiver_banks=0,cuts=0,scalar_upper=0)
samples=[]
for z in [F(1,3),F(1,2),F(2,3),F(3,4),F(4,5),F(9,10),F(99,100)]:
 xi=2*z/(1+z*z);t=(1-z*z)/(1+z*z);m0=(1-t)/4
 eq(xi*xi+t*t,1);eq(m0*(1+t),xi*xi/4)
 for D in [F(1,100),F(1,1000),F(1,10000),F(1,1000000)]:
  mR=m0+D;mA=1-m0-2*D
  gt(mA,0);eq(mR+mA,1-D)
  z1=D**5;z2=D;Z=z1*z1+z2*z2
  X=2*z1/(1+Z);T=(Z-1)/(1+Z);K=2*z2/(1+Z)
  eq(X*X+T*T+K*K,1);eq(2*D*(1+T)/X,2*D*Z/z1)
  beta=1-xi*X-t*T
  ge(1+t,beta);gt(mR*beta,xi*xi/4)
  srcA=mA*xi/2;srcR=mR*X/2
  sinkA=2*D*mA*(1+t)/xi;sinkR=2*D*mR*(1+T)/X
  capAR=2*mA*mR*beta/xi;capRA=2*mA*mR*beta/X
  gt(capAR,srcA);gt(sinkR,srcA+srcR)
  cs=[srcA+srcR,sinkA+sinkR,srcR+sinkA+capAR,srcA+sinkR+capRA]
  eq(min(cs),srcA+srcR)
  ideal=(1-m0)*xi/2
  eq(srcA+srcR,ideal-D*xi+mR*X/2)
  ge(D*xi,abs(srcA+srcR-ideal))
  stats['receiver_banks']+=1;stats['cuts']+=4
  if D==F(1,1000000):samples.append(dict(z=str(z),limit=str(ideal),gain=str(srcA+srcR)))
 for i in range(101):
  m=F(i,100)
  Fm=(1-m)*min(xi/2,2*m*(1+t)/xi)
  ge((1-m0)*xi/2,Fm)
  stats['scalar_upper']+=1
print(json.dumps(dict(stats=stats,samples=samples,checks=checks),separators=(',',':')))
