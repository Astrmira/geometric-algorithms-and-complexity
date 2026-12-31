"""Exact fixed-trace decision and general compact reciprocal-box exclusion. Python stdlib."""
from fractions import Fraction as F
from math import comb
def rows(bank):
 # bank[e][f]=(lower_slope or None, upper_slope or None); ordinary slopes.
 R=[]
 for ff in bank:
  for f,g in [(0,1),(1,0),(0,2),(2,0),(1,2),(2,1)]:
   l=ff[f][0];u=ff[g][1]
   if l is None or u is None:continue
   l,u=F(l),F(u)
   R.append({(0,1):(0,l,1,0,-u),(1,0):(0,-u,-1,0,l),(0,2):(l,0,-1,0,-u),(2,0):(-u,0,1,0,l),(1,2):(l,-u,0,-1,0),(2,1):(-u,l,0,1,0)}[f,g])
 return R
def poly(v):
 # Coefficients ascending powers of r and angular parameter t.
 a,c,b,d,k=map(F,v)
 return [[-d if j==1 else F(0) for j in range(3)],[c,-b,a],[k,0,k],[a,b,c],[0,d,0]]
def fixed(r,rr):
 r=F(r);assert r>=1;qs=[]
 for v in rr:
  t=poly(v);qs.append(tuple(sum(t[i][j]*r**i for i in range(5)) for j in range(3)))
 if all(a<=0 for c,b,a in qs):return ('infinity',)
 def sign(a,b,D):
  if D==0 or b==0:return (a>0)-(a<0)
  if a==0:return (b>0)-(b<0)
  if (a>0)==(b>0):return 1 if a>0 else -1
  z=a*a-b*b*D;return ((z>0)-(z<0))*(1 if a>0 else -1)
 def good(t,w,D):
  return all(sign(a*(t*t+w*w*D)+b*t+c,w*(2*a*t+b),D)<=0 for c,b,a in qs)
 for c,b,a in qs:
  if a:
   D=b*b-4*a*c
   if D>=0:
    for e in (-1,1):
     t=-b/(2*a);w=F(e)/(2*a)
     if good(t,w,D):return ('quadratic',str(t),str(w),str(D))
  elif b and good(-c/b,0,0):return ('rational',str(-c/b))
 return None
def bern(rr,r1,r2,reverse):
 tab=poly(rr);a,b=F(r1),F(-1);h,k=F(r2)-a,F(2)
 if reverse:tab=[v[::-1] for v in tab]
 pow2=[[sum(tab[i][j]*comb(i,u)*a**(i-u)*h**u*comb(j,v)*b**(j-v)*k**v for i in range(u,5) for j in range(v,3)) for v in range(3)] for u in range(5)]
 return [[sum(pow2[u][v]*F(comb(i,u),comb(4,u))*F(comb(j,v),comb(2,v)) for u in range(i+1) for v in range(j+1)) for j in range(3)] for i in range(5)]
def split1(l):
 layers=[list(l)];x=list(l)
 while len(x)>1:
  x=[(a+b)/2 for a,b in zip(x,x[1:])];layers.append(x)
 return [x[0] for x in layers],[x[-1] for x in layers[::-1]]
def halves(T,axis):
 if axis==1:
  u=[split1(t) for t in T];return [x[0] for x in u],[x[1] for x in u]
 l,r=halves(list(zip(*T)),1);return list(zip(*l)),list(zip(*r))
def generate(rr,lo,hi,depth=40):
 def rec(B,d):
  for i,t in enumerate(B):
   if min(x for v in t for x in v)>0:return i
  if d>=depth:return None
  P=[halves(t,d%2) for t in B]
  l=rec([x[0] for x in P],d+1)
  if l is None:return None
  r=rec([x[1] for x in P],d+1)
  return None if r is None else [l,r]
 return [rec([bern(v,lo,hi,k) for v in rr],0) for k in (False,True)]
def replay(rr,lo,hi,cert):
 # Independent simple verifier: evaluate the cited row directly on each dyadic
 # leaf rectangle using Bernstein conversion rebuilt from its local endpoints.
 # Does not trust generator estimates or de Casteljau subdivision.
 def minbound(v,l,h,u,w,k):
  Q=poly(v)
  if k:Q=[x[::-1] for x in Q]
  def scale(deg,lo,up,idx,mon):
   return sum(F(comb(idx,p),comb(deg,p))*comb(mon,p)*lo**(mon-p)*(up-lo)**p for p in range(min(idx,mon)+1))
  sx=[[scale(4,l,h,i,n) for n in range(5)] for i in range(5)]
  sy=[[scale(2,u,w,j,n) for n in range(3)] for j in range(3)]
  return min(sum(Q[i][j]*sx[a][i]*sy[b][j] for i in range(5) for j in range(3)) for a in range(5) for b in range(3))
 def rec(node,l,h,u,w,k,d):
  if type(node)==int:
   assert 0<=node<len(rr) and minbound(rr[node],l,h,u,w,k)>0
   return 1,d
  assert type(node)==list and len(node)==2
  if d%2:
   mid=(u+w)/2;x=rec(node[0],l,h,u,mid,k,d+1);y=rec(node[1],l,h,mid,w,k,d+1)
  else:
   mid=(l+h)/2;x=rec(node[0],l,mid,u,w,k,d+1);y=rec(node[1],mid,h,u,w,k,d+1)
  return x[0]+y[0],max(x[1],y[1])
 assert type(cert)==list and len(cert)==2 and 1<=lo<=hi
 return [rec(v,F(lo),F(hi),F(-1),F(1),k,0) for k,v in enumerate(cert)]
