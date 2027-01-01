#!/usr/bin/env python3
"""Exact off-pole ordinary sphere controls in the real R4 Veronese chart."""
from fractions import Fraction as Q
from itertools import combinations
import random,json
def dot(u,v):return sum(a*b for a,b in zip(u,v))
def norm(u):return dot(u,u)
def sub(u,v):return tuple(a-b for a,b in zip(u,v))
def cross(a,b):
 return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def normlift(u):
 x,y,z=u;D=x*x+y*y
 return [Q(D),Q(x*x-y*y,2),Q(x*y),Q(x*z),Q(y*z),Q(D,4)+z*z]
def physical(u,h):
 w=normlift(u);p=[Q(h),Q(0),Q(0),Q(0)]
 new0=w[-1]-2*dot(p,w[1:5])+norm(p)*w[0]
 assert new0>0
 X=tuple((x-w[0]*y)/new0 for x,y in zip(w[1:5],p))
 assert norm(X)==w[0]/new0
 return X,new0
def test(U,h):
 X,W=zip(*(physical(u,h) for u in U));pos=neg=zero=checks=0;minmar=None
 # New infinity corresponds to old finite p=(h,0,0,0), pullback M_inf.
 # F0^-1(1,h,0,0,0,h²).
 inf=(Q(1,2)+h,Q(1,2)-h,h*h-Q(1,4))
 assert inf[0]*inf[1]+inf[0]*inf[2]+inf[1]*inf[2]==0
 for i,j in combinations(range(len(U)),2):
  n=cross(U[i],U[j]);assert n!=(0,0,0);a,b,c=n
  a0=Q(a*a+b*b,2)-Q(c*c,4)
  zz=[Q(a*a-b*b),Q(2*a*b),Q(2*a*c),Q(2*b*c)]
  a5=Q(c*c)
  # New norm-lift covector under inversion centered at h.
  anew0=a5
  mid=zz.copy();mid[0]+=2*a5*h
  anew5=a0+zz[0]*h+a5*h*h
  assert anew5==sum(s*t*t for s,t in zip(inf,n))
  val=[]
  for u,x,w in zip(U,X,W):
   power0=anew0+dot(mid,x)+anew5*norm(x)
   assert power0==Q(dot(n,u)**2)/w
   val.append(power0)
  assert all(v==0 if k in (i,j) else v>0 for k,v in enumerate(val))
  if anew5>0:
   pos+=1
   center=tuple(-s/(2*anew5) for s in mid)
   R2=norm(center)-anew0/anew5;assert R2>0
   pp=[norm(sub(x,center))-R2 for x in X]
   assert pp==[v/anew5 for v in val]
   mar=min(v for k,v in enumerate(pp) if k not in (i,j))/2
   assert mar>0 and all(v-mar<0 if k in (i,j) else v-mar>0 for k,v in enumerate(pp))
   minmar=mar if minmar is None else min(minmar,mar)
   checks+=len(U)
  elif anew5<0:neg+=1
  else:zero+=1
  checks+=len(U)
 return {'pole_h':str(h),'pullback_infinity_diag':list(map(str,inf)),'n':len(U),'positive':pos,'negative':neg,'zero':zero,'exact_power_checks':checks,'min_strict_inflation':str(minmar)}
def main():
 R=random.Random(251980);U=[]
 for k in range(30):
  for i in range(100000):
   u=tuple(R.randint(-50,50) for _ in range(3))
   if not all(u) or any(cross(u,v)==(0,0,0) for v in U):continue
   if any(dot(cross(a,b),u)==0 for a,b in combinations(U,2)):continue
   U.append(u);break
  else:raise RuntimeError("generic stock failure")
 print('STOCK '+json.dumps(U,separators=(',',':')))
 for h in [Q(0),Q(1,6),Q(1,3),Q(1,2)]:
  print('CHECK '+json.dumps(test(U,h),separators=(',',':')))
 print('PASS')
if __name__=='__main__':main()
