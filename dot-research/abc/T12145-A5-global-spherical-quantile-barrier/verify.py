from fractions import Fraction as F
import json
checks=0
def eq(a,b):global checks;assert a==b,(a,b);checks+=1
def ge(a,b):global checks;assert a>=b,(a,b);checks+=1
def gt(a,b):global checks;assert a>b,(a,b);checks+=1
def ceilq(v,Q):return F(-(-v.numerator*Q//v.denominator),Q)
def barrier(G,N=20000,Q=10**12):
 Z=F(0);nodes={}
 for i in range(3*N//4):
  a=F(i,N);b=F(i+1,N);c=F(3,2)-2*b
  dm=F(1,2) if a<=F(1,2)<=b else max(2*a*(1-a),2*b*(1-b))
  ge(c,0);gt(dm,0)
  w=(G+c*Z)/dm;M=F(1) if w<=1 else 2*w/(1+w*w)
  Z1=ceilq(Z+M/N,Q);ge(Z1,Z+M/N);ge(Z1,Z)
  # Endpoint rational check of the exact inverse transform denominator monotonicity.
  ge(dm,2*a*(1-a));ge(dm,2*b*(1-b));ge(F(3,2)-2*a,c)
  Z=Z1
  if (i+1)%(N//4)==0:nodes[str(b)]=str(Z)
 return Z,nodes
out=[]
for G in [F(889,2000),F(44449,100000)]:
 Z,nodes=barrier(G);S=(Z+F(1,4))/2;gt(G,S);out.append(dict(G=str(G),Z=str(Z),source_conditional=str(S),nodes=nodes))
eq(out[0]['Z'],'638777570363/1000000000000')
print(json.dumps(dict(barriers=out,checks=checks),separators=(',',':')))
