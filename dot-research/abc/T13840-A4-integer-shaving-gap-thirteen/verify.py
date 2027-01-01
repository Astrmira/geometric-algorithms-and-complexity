import json
from itertools import combinations
from fractions import Fraction
from math import gcd
from pathlib import Path
import sys
P=[[99898920,4495094],[86255393,50596513],[40957846,91227490],[3857112,99925586],[-47929336,87765476],[-69676496,71729951],[-93915031,34350646],[-95265712,-30404672],[-83462755,-55081472],[-44419174,-89593175],[-8486825,-99639218],[54624906,-83762280],[77570644,-63109390]]
def cross(a,b,c):
 return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def line(a,b):
 x,y=b[0]-a[0],b[1]-a[1]
 return (-y,x,x*a[1]-y*a[0])
def meet(A,B):
 a,b,c=A;u,v,w=B
 D=a*v-b*u
 assert D
 X=c*v-b*w;Y=a*w-c*u
 if D<0:X,Y,D=-X,-Y,-D
 return X,Y,D
def val(L,Q):
 a,b,c=L;X,Y,D=Q
 return a*X+b*Y-c*D
def cells(P):
 n=len(P)
 assert all(cross(P[i],P[j],P[k])>0 for i,j,k in combinations(range(n),3))
 caps=[(line(P[(j-1)%n],P[(j+L)%n]),L,j) for L in range(1,n-2) for j in range(n)]
 hull=[line(P[i],P[(i+1)%n]) for i in range(n)]
 lines=[q for q,_,_ in caps]+hull
 K=len(caps);masks={};verts=0;sectors=0
 for i,j,k,l in combinations(range(n),4):
  Q=meet(line(P[i],P[k]),line(P[j],P[l]));V=[val(L,Q) for L in lines];verts+=1
  if min(V[:n])<0 or min(V[K:])<0:continue
  zeros=[r for r,u in enumerate(V) if u==0]
  for t in zeros:
   # ray direction perpendicular to the line's normal, with a secondary normal to enter adjacent sectors.
   a,b,_=lines[t];dx,dy=b,-a
   for s in (-1,1):
    for side in (-1,1):
     MM=1+max(abs(lines[r][0]*a+lines[r][1]*b) for r in zeros)
     vx,vy=s*MM*dx+side*a,s*MM*dy+side*b
     drift=[aa*vx+bb*vy for aa,bb,_ in lines]
     signs=[d if v==0 else v for d,v in zip(drift,V)]
     if any(x==0 for x in signs) or min(signs[:n])<0 or min(signs[K:])<0:continue
     factor=1+max(abs(d) for d in drift)
     X,Y,D=Q;U=X*factor+vx,Y*factor+vy,D*factor
     S=[val(L,U) for L in lines]
     assert all(x!=0 for x in S) and all(x>0 for x in S[K:])
     assert [x<0 for x in S]==[x<0 for x in signs]
     mask=sum(1<<r for r,x in enumerate(S[:K]) if x<0)
     masks[mask]=U;sectors+=1
 return caps,hull,sorted(masks),verts,sectors

crossing_points=set()
for i,j,k,l in combinations(range(len(P)),4):
 q=meet(line(P[i],P[k]),line(P[j],P[l]))
 g=gcd(gcd(abs(q[0]),abs(q[1])),q[2])
 p=tuple(x//g for x in q)
 assert p not in crossing_points
 crossing_points.add(p)
assert len(crossing_points)==715
caps,hull,cols,verts,sectors=cells(P)
n=len(P);M=n-4;N=len(cols);K=len(caps)
rows=[];rhs=[];done=set()
for i,(_,L,j) in enumerate(caps):
 r=sum(1<<c for c,mask in enumerate(cols) if (mask>>i)&1)
 b=L-1
 if r==0:assert b==0;continue
 if r==(1<<N)-1:assert b==M;continue
 if (r,b) not in done:done.add((r,b));rows.append(r);rhs.append(b)
rr=len(rows)
inc=[tuple(i for i,r in enumerate(rows) if (r>>j)&1) for j in range(N)]
def exact(order):
 seen=set();stats={'nodes':0,'memo':0,'zero':0,'dead':0}
 def search(d,mask,remaining):
  stats['nodes']+=1
  if remaining==0:return not any(d)
  if any(x<0 or x>remaining for x in d):stats['dead']+=1;return False
  for b,r in zip(d,rows):
   if b==0:mask&=~r
   elif b==remaining:mask&=r
  if not mask:stats['zero']+=1;return False
  key=(remaining,d,mask)
  if key in seen:stats['memo']+=1;return False
  best=None;score=None
  for i,(b,r) in enumerate(zip(d,rows)):
   if b==0 or b==remaining:continue
   p=mask&r
   if not p or not(mask&~r):stats['dead']+=1;seen.add(key);return False
   count=p.bit_count()
   v=(count*min(b,remaining-b),count,i) if order==0 else (count,b,-i)
   if score is None or v<score:score=v;best=(i,p)
  if best is None:return True # all remaining cells have the same required incidence, repeat any one
  i,p=best;m=mask
  while p:
   bit=p&-p if order==0 else 1<<(p.bit_length()-1)
   p-=bit;j=bit.bit_length()-1
   nd=list(d)
   for t in inc[j]:nd[t]-=1
   if search(tuple(nd),m,remaining-1):return True
   m&=~bit # later first-witness alternatives cannot contain a cell tried earlier for this row
  seen.add(key)
  return False
 assert not search(tuple(rhs),(1<<N)-1,M)
 stats['cache']=len(seen)
 return stats
out={'stock':n,'all_crossings':verts,'sector_visits':sectors,'cells':N,'nontrivial_rows':rr,'M':M,'dfs':[exact(0),exact(1)]}
D=json.loads((Path(__file__).with_name("certificate.json")).read_text())
assert list(map(tuple,D["points"]))==list(map(tuple,P))
cert=[(tuple(Q),Fraction(w)) for Q,w in D["cert"]]
assert len(cert)==52 and all(w>0 for Q,w in cert) and sum(w for Q,w in cert)==M
all_signs=0
for Q,w in cert:
 assert Q[2]>0 and all(val(L,Q)>0 for L in hull)
 assert all(val(L,Q)!=0 for L,_,_ in caps)
 all_signs+=len(hull)+len(caps)
for L,b,j in caps:
 assert sum(w for Q,w in cert if val(L,Q)<0)==b-1
out["distinct_crossings"]=len(crossing_points)
out["fractional_support"]=len(cert)
out["fractional_sign_checks"]=all_signs
out["max_denominator"]=max(w.denominator for Q,w in cert)
print(json.dumps(out,sort_keys=True))
