from fractions import Fraction as F
import itertools,json
from core import dot,row,mask,kernel
from actual import grid
C=itertools.combinations

def weak(P):
 n=len(P);Y=[row([*p,F(1),dot(p,p)])for p in P]+[[0,0,0,0,1]];W=set();rays=0;minq={};source={}
 for I in C(range(n+1),4):
  w=kernel([Y[i]for i in I]);
  if not any(w):continue
  h=[dot(w,p)for p in Y];a=mask(i for i,x in enumerate(h)if x>0);b=mask(i for i,x in enumerate(h)if x<0);rays+=1
  for a,b,sg in ((a,b,1),(b,a,-1)):
   if a>>n or a.bit_count()>3:continue
   Z=[i for i in range(n)if not((a|b)>>i&1)]
   for J in C(Z,3-a.bit_count()):
    t=a|mask(J);W.add(t);minq[t]=min(minq.get(t,0),sg*w[-1]);source.setdefault(t,I)
 S=[I for I in C(range(n),5)if all(mask(J)not in W for J in C(I,3))]
 return W,S,rays,minq
if __name__=='__main__':
 for k,x,y in [(1,[-3,-1,1,3],[-3,-1,1,3]),(1,[-4,-2,1,3],[-3,-1,2,4]),(2,[-3,-1,1,4],[-2,0,1,5]),(3,[-3,-1,1,3],[-2,-1,1,2])]:
  P=grid(x,y,k);W,S,rays,m=weak(P);print(k,len(W),'weak safe',len(S),S[:5],rays,flush=True)
