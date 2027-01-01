from itertools import combinations
from functools import cmp_to_key
from random import Random
from collections import defaultdict
import json
def ed(a,b):return tuple(sorted((a,b)))
def sub(a,b):return tuple(a[i]-b[i]for i in range(2))
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def d2(a,b):z=sub(a,b);return dot(z,z)
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def ori(a,b,c):return det(sub(b,a),sub(c,a))
def meet(P,e,f):
 if set(e)&set(f):return False
 a,b=[P[i]for i in e];c,d=[P[i]for i in f]
 return ori(a,b,c)*ori(a,b,d)<0 and ori(c,d,a)*ori(c,d,b)<0
def parts(n,G,p):
 A=[{i}for i in range(n)]
 for a,b in G:
  if p in (a,b)or A[a]is A[b]:continue
  z=A[a]|A[b]
  for v in z:A[v]=z
 return [frozenset(z)for z in A]
def nav(P,G):
 n=len(P);D=[[d2(a,b)for b in P]for a in P];N=[[]for _ in P]
 for a,b in G:N[a].append(b);N[b].append(a)
 return all(any(D[u][t]<D[s][t]for u in N[s])for s in range(n)for t in range(n)if s!=t)
def half(v):return 0 if v[1]>0 or v[1]==0 and v[0]>0 else 1
def angles(P,p):
 def cmp(a,b):
  x,y=sub(P[a],P[p]),sub(P[b],P[p]);q=half(x)-half(y)
  if q:return q
  z=det(x,y);assert z
  return -1 if z>0 else 1
 return sorted((i for i in range(len(P))if i!=p),key=cmp_to_key(cmp))
stats=defaultdict(int);details=[]
def audit(P,G,tag=None):
 n=len(P);assert len(set(P))==n and all(ori(*z)for z in combinations(P,3))and nav(P,G)
 for p in range(n):
  C=parts(n,G,p);B=set(C)-{frozenset({p})}
  if len(B)<2:continue
  stats['articulations']+=1;stats['max_branches']=max(stats['max_branches'],len(B));O=angles(P,p)
  for a,b in combinations(O,2):
   if C[a]==C[b]:continue
   x,y=sub(P[a],P[p]),sub(P[b],P[p]);z=dot(x,y)
   assert d2(P[a],P[b])>max(d2(P[a],P[p]),d2(P[b],P[p]))
   assert z<=0 or 4*z*z<dot(x,x)*dot(y,y)
   stats['cross_angle_pairs']+=1
  transitions=sum(C[a]!=C[b]for a,b in zip(O,O[1:]+O[:1]));assert len(B)<=transitions<=5
  stats['max_transitions']=max(stats['max_transitions'],transitions)
  if transitions==5:stats['five_transitions']+=1
  for A in B:
   # cyclic start of each foreign run; choose first representative, arbitrary chosen one works.
   starts=[i for i in range(len(O))if O[i]not in A and O[i-1]in A]
   R={O[i]for i in starts};assert 1<=len(R)<=2
   stats['branch_controls']+=1;stats['representative_rays']+=len(R);stats['full_rays']+=n-1-len(A)
   if len(R)==2:stats['two_run_controls']+=1
   # Verify ALL possible chords of the entire inward G-p component, not just block or G edges.
   for e in combinations(sorted(A),2):
    V={b for b in O if b not in A and meet(P,e,(p,b))}
    W={b for b in R if meet(P,e,(p,b))}
    assert bool(V)==bool(W);stats['chord_visibility_checks']+=1
    if V:
     stats['foreign_spanning_chords']+=1
     # Gate shortening and all real target transfer (independent of branch membership).
     assert d2(P[e[0]],P[p])+d2(P[e[1]],P[p])<d2(P[e[0]],P[e[1]])
     for s,u in (e,e[::-1]):
      for t in range(n):
       if d2(P[u],P[t])<d2(P[s],P[t]):
        assert d2(P[p],P[t])<d2(P[s],P[t]);stats['true_gate_transfer_rows']+=1
   if tag:details.append(dict(tag=tag,p=p,branches=len(B),transitions=transitions,own=sorted(A),order=O,selected=sorted(R)))
 stats['stocks']+=1
P=[(0,0),(100,3),(98,-5),(-99,4),(-102,-2),(2,100),(-3,-100)]
G=set(combinations(range(5),2))|{(0,5),(0,6)}
assert meet(P,(1,3),(0,5)) and not meet(P,(1,3),(0,6))and meet(P,(2,4),(0,6))and not meet(P,(2,4),(0,5))
audit(P,G,'two necessary')
P=[(0,0),(9997,-250),(10001,260),(3329,9437),(2845,9598),(-7952,6087),(-8255,5676),(-8252,-5686),(-7954,-6101),(2859,-9612),(3347,-9457)]
G=set()
for j in range(5):
 a,b=2*j+1,2*j+2;G|={(0,a),(0,b),(a,b)}
audit(P,G,'five branches tight')
rng=Random(773321)
for k in range(600):
 n=5+k%9;m=30 if k%3 else 5000
 P=[(rng.randrange(-m,m+1),rng.randrange(-m,m+1))for _ in range(n)]
 if len(set(P))!=n or any(not ori(*z)for z in combinations(P,3)):continue
 E=list(combinations(range(n),2));G=set(E);M=set()
 for a in range(n):
  d=min(d2(P[a],P[b])for b in range(n)if a!=b)
  M.update(ed(a,b)for b in range(n)if b!=a and d2(P[a],P[b])==d)
 rng.shuffle(E)
 for e in E:
  if e in M:continue
  G.remove(e)
  if not nav(P,G):G.add(e)
 audit(P,G)
print(json.dumps(dict(stats=stats,details=details),indent=2,sort_keys=True))
