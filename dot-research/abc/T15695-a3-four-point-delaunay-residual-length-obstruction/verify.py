from fractions import Fraction as F
from itertools import combinations
import json
stats={'distance_comparisons':0,'navigation_rows':0,'empty_circle_tests':0,'plane_checks':0,'rational_scale_controls':0}
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def d2(a,b):return dot(sub(a,b),sub(a,b))
def ori(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def strongD(P,e):
 a,b=e;p,q=P[a],P[b];w=(-q[1]+p[1],q[0]-p[0]);lo=hi=None
 for k,z in enumerate(P):
  if k in e:continue
  A=dot(sub(z,p),sub(z,q));B=2*dot(w,sub(z,p));assert B
  if B>0:hi=A/B if hi is None else min(hi,A/B)
  else:lo=A/B if lo is None else max(lo,A/B)
  stats['empty_circle_tests']+=1
 return lo is None or hi is None or lo<hi
def plane(P,E):
 for (a,b),(c,d)in combinations(E,2):
  if len({a,b,c,d})==4:
   assert not(ori(P[a],P[b],P[c])*ori(P[a],P[b],P[d])<0 and ori(P[c],P[d],P[a])*ori(P[c],P[d],P[b])<0)
   stats['plane_checks']+=1
def audit(e):
 P=[(F(0),F(0)),(e,F(0)),(e/3,e*e/5),(3*e/4,F(-1))]
 E=set(combinations(range(4),2));D={f:d2(P[f[0]],P[f[1]])for f in E}
 assert sorted(D,key=D.get)==[(0,2),(1,2),(0,1),(1,3),(0,3),(2,3)]
 assert all(ori(*z)for z in combinations(P,3));stats['distance_comparisons']+=15
 # Exact reversed y-center interval, literal witnesses.
 lo=-F(1,2)+3*e*e/32;hi=-F(5,9)+e*e/10
 assert lo>hi
 assert D[(2,3)]-D[(0,3)]==e*e/90+e**4/25
 assert D[(0,3)]-D[(1,3)]==e*e/2
 M=set()
 for i in range(4):
  j=min((j for j in range(4)if j!=i),key=lambda j:d2(P[i],P[j]));M.add(tuple(sorted((i,j))))
 assert M=={(0,2),(1,2),(1,3)}
 R={(s,t):{tuple(sorted((s,u)))for u in range(4)if d2(P[u],P[t])<d2(P[s],P[t])}for s in range(4)for t in range(4)if s!=t}
 assert R[(0,3)]=={(0,1),(0,3)} and not R[(0,3)]&M
 U=M|{(0,1)};V=M|{(0,3)}
 assert all(r&U and r&V for r in R.values());stats['navigation_rows']+=2*len(R)
 DE={f for f in E if strongD(P,f)}
 assert (0,1)not in DE and V<=DE
 assert all(dot(sub(P[k],P[0]),sub(P[k],P[3]))>0 for k in(1,2)) # pt Gabriel
 plane(P,U);plane(P,V)
 # ratio squared exact: ((D-W0)/(U-W0))²=1/e²+9/16.
 ratio2=D[(0,3)]/(e*e);assert ratio2==1/(e*e)+F(9,16)
 stats['rational_scale_controls']+=1
 return {'epsilon':str(e),'M':sorted(M),'D_library':sorted(DE),'ratio_squared':str(ratio2),'center_y_lower':str(lo),'center_y_upper':str(hi)}
out=[audit(e)for e in [F(1,11),F(1,20),F(1,100),F(1,300),F(1,1000),F(1,10**5),F(1,10**9),F(1,10**20),F(19,211),F(7,99)]]
print(json.dumps(dict(stats=stats,controls=out),indent=2,sort_keys=True))