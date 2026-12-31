from fractions import Fraction as F
from itertools import combinations as C
from pathlib import Path
from core import catalogue,row,dot,kernel,mask
import math,json,sys
D=Path(__file__).parent
P=[[F(x)for x in z.split()]for z in (D/'alternative16.txt').read_text().splitlines()[1:]]
def prep(i):
 Q=P[:i]+P[i+1:];n=len(Q);scale=max(abs(x)for p in Q for x in p);Q=[[x/scale for x in p]for p in Q]
 T,_,_=catalogue(Q);F4=[J for J in C(range(n),4)if all(mask(K)not in T for K in C(J,3))]
 pairs={tuple(J):j for j,J in enumerate(C(range(n),2))};W={};by=[set()for j in pairs]
 Y=[row([*p,F(1),dot(p,p)])for p in Q]+[[0,0,0,0,1]]
 for I in C(range(n+1),4):
  w=kernel([Y[j]for j in I]);h=[dot(w,y)for y in Y]
  for s in(-1,1):
   if s*h[-1]>0:continue
   a=[j for j in range(n)if s*h[j]>0];z=[j for j in range(n)if not h[j]]
   if len(a)>2:continue
   v=[s*x for x in w];g=math.gcd(*v);v=tuple(x//g for x in v)
   if v not in W:W[v]=len(W)
   for J in C(z,2-len(a)):by[pairs[tuple(sorted(a+list(J)))]].add(W[v])
 caps=[None]*len(W)
 for v,k in W.items():caps[k]=v
 req=[sorted(set().union(*(by[pairs[J]]for J in C(F,2))))for F in F4]
 # omit unused caps, including caps of pairs that never occur in a relevant safe quadruple
 keep=sorted(set().union(*map(set,req)));index={j:i for i,j in enumerate(keep)}
 caps=[caps[j]for j in keep];req=[[index[j]for j in X]for X in req]
 bounded=[j for j,L in enumerate(req)if all(caps[k][-1]<0 for k in L)]
 print(i,'F4',len(F4),'caps',len(caps),'pairs',sum(bool(x)for x in by),'bounded',len(bounded),'smallest',min(map(len,req)), 'planes',sum(v[-1]==0 for v in caps),flush=True)
 bounds=[]
 for j in bounded:
  L=req[j];hi=F(0)
  for k in L:
   *a,b,c=caps[k];center=[F(x,-2*c)for x in a];r2=dot(center,center)+F(b,-c)
   assert r2>=0
   # simple rational upper radius: use integer ceil sqrt(r^2) or 1 when below 1
   r=math.isqrt(r2.numerator//r2.denominator)+1
   hi=max(hi,max(abs(x)for x in center)+r)
  bounds.append((hi,j))
 if bounds:
  R,j=min(bounds);print('bound',float(R),F4[j],R,flush=True)
 else:R=None;j=None
 (D/f'bank{i}.json').write_text(json.dumps(dict(deleted=i,scale=str(scale),P=[[str(x)for x in p]for p in Q],F4=F4,caps=caps,req=req,bounded=bounded,R=None if R is None else str(R),bounded_row=j),indent=2))
if __name__=='__main__':
 for i in (13,15):prep(i)
